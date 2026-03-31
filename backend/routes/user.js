const { Router } = require("express");
const { USER_JWT_PASSWORD } = require("../config");
const jwt = require("jsonwebtoken");
const { userauth } = require("../middleware/user");
const { userValidationSchema } = require("../database/validation");
const userRoute = Router();
const { Usermodel, purchasemodel, Coursemodel, WishlistModel } = require("../database/db");
const bcrypt = require("bcrypt");
userRoute.post("/signup", async function(req, res) {
    const { firstname, lastname, email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            msg: "Email and password required"
        });
    }
    const result = userValidationSchema.safeParse({ email, password });
    if (!result.success) {
        return res.status(400).json({
            errors: result.error.errors
        });
    }
    const existing = await Usermodel.findOne({ email });
    if (existing) {
        return res.status(409).json({
            msg: "User already exists"
        });
    }
    const hashedpassword = await bcrypt.hash(password, 10);
    const newUser = await Usermodel.create({
        firstname,
        lastname,
        email,
        password: hashedpassword
    });
    await WishlistModel.create({
        userId: newUser._id,
        courses: []
    });
    res.json({
        msg: "User is signed up"
    });
});
userRoute.post("/signin", async function(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            msg: "Email and password required"
        });
    }
    const user = await Usermodel.findOne({ email });
    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({
            id: user._id.toString()
        }, USER_JWT_PASSWORD, { expiresIn: "7d" });
        
        return res.json({
            token: token
        });
    } else {
        return res.status(403).json({
            msg: "Incorrect credentials"
        });
    }
});
userRoute.get("/purchases", userauth, async function(req, res) {
    const userId = req.userId;
    const purchase = await purchasemodel.find({ userId });
    const purchaseCourseid = [];  
    for (let i = 0; i < purchase.length; i++) {
        purchaseCourseid.push(purchase[i].courseId);
    }
    const coursesData = await Coursemodel.find({
        _id: { $in: purchaseCourseid }
    });
    res.json({
        purchase,
        coursesData
    });
});
module.exports = {
    userRoute
};