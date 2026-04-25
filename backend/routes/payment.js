const { Router } = require("express");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const paymentRoute = Router();
const { userauth } = require("../middleware/user");
const { purchasemodel, Coursemodel, Usermodel } = require("../database/db");

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create order endpoint
paymentRoute.post("/create-order", userauth, async (req, res) => {
  try {
    const { amount, courseId } = req.body;
    const userId = req.userId;
    
    // Check if course exists
    const course = await Coursemodel.findById(courseId);
    if (!course) {
      return res.status(404).json({ msg: "Course not found" });
    }
    
    // Check if already purchased
    const existingPurchase = await purchasemodel.findOne({ userId, courseId });
    if (existingPurchase) {
      return res.status(409).json({ msg: "Course already purchased" });
    }
    
    // Get user details
    const user = await Usermodel.findById(userId);
    
    const options = {
      amount: amount * 100, // Razorpay expects amount in paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: {
        courseId: courseId,
        userId: userId,
        courseTitle: course.title,
        userEmail: user?.email || ""
      }
    };
    
    const order = await razorpay.orders.create(options);
    
    res.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ msg: "Failed to create order" });
  }
});

// Verify payment endpoint
paymentRoute.post("/verify-payment", userauth, async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      courseId
    } = req.body;
    const userId = req.userId;
    
    // Verify signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");
    
    const isAuthentic = expectedSignature === razorpay_signature;
    
    if (isAuthentic) {
      // Check if already purchased (double-check)
      const existing = await purchasemodel.findOne({ userId, courseId });
      if (existing) {
        return res.status(409).json({ msg: "Course already purchased" });
      }
      
      // Create purchase record
      const purchase = await purchasemodel.create({
        userId: userId,
        courseId: courseId,
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
        status: "completed"
      });
      
      res.json({
        success: true,
        message: "Payment verified and course purchased",
        purchase
      });
    } else {
      res.status(400).json({
        success: false,
        message: "Invalid payment signature"
      });
    }
  } catch (error) {
    console.error("Verification error:", error);
    res.status(500).json({ msg: "Payment verification failed" });
  }
});

// Webhook for payment events (optional - for real-time updates)
paymentRoute.post("/webhook", async (req, res) => {
  try {
    const signature = req.headers["x-razorpay-signature"];
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    
    // Verify webhook signature
    const body = JSON.stringify(req.body);
    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(body)
      .digest("hex");
    
    if (expectedSignature !== signature) {
      return res.status(400).json({ status: "verification_failed" });
    }
    
    const event = req.body.event;
    
    if (event === "payment.captured") {
      const payment = req.body.payload.payment.entity;
      const orderId = payment.order_id;
      const paymentId = payment.id;
      const notes = payment.notes || {};
      
      // Create purchase record from webhook
      const existing = await purchasemodel.findOne({ 
        orderId: orderId 
      });
      
      if (!existing && notes.courseId && notes.userId) {
        await purchasemodel.create({
          userId: notes.userId,
          courseId: notes.courseId,
          paymentId: paymentId,
          orderId: orderId,
          status: "completed"
        });
      }
    }
    
    res.status(200).json({ status: "success" });
  } catch (error) {
    console.error("Webhook error:", error);
    res.status(500).json({ status: "error" });
  }
});

module.exports = { paymentRoute };