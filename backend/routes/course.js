const { Router } = require("express");
const courseRoute = Router();
const { Coursemodel, purchasemodel, Usermodel } = require("../database/db");
const { userauth } = require("../middleware/user");
const { sendPurchaseConfirmation } = require("../services/emailService");
courseRoute.get("/preview", async function(req, res){
    const courses = await Coursemodel.find({});
    res.json({
        courses
    });
});
courseRoute.post("/purchase", userauth, async function(req, res){
    const userId = req.userId;
    const courseId = req.body.courseId;
    if (!courseId) {
        return res.status(400).json({
            msg: "courseId is required"
        });
    }
    const course = await Coursemodel.findById(courseId);
    if (!course) {
        return res.status(404).json({
            msg: "Course not found"
        });
    }
    const existing = await purchasemodel.findOne({
        userId,
        courseId
    });
    if (existing) {
        return res.status(409).json({
            msg: "Course already purchased"
        });
    }
    const purchase = await purchasemodel.create({
        userId: userId,
        courseId: courseId
    });
    if (user && user.email) {
        sendPurchaseConfirmation(
            user.email, 
            `${user.firstname} ${user.lastname}`, 
            course.title
        ).catch(console.error);
    }
    res.json({
        message: "You have successfully bought the course",
        purchase
    });
});
module.exports = {
    courseRoute
};