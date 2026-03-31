const { Router } = require("express");
const wishlistRoute = Router();
const { WishlistModel, Coursemodel } = require("../database/db");
const { userauth } = require("../middleware/user");
wishlistRoute.get("/", userauth, async function(req, res) {
    const userId = req.userId;
    try {
        let wishlist = await WishlistModel.findOne({ userId }).populate('courses');
        if (!wishlist) {
            wishlist = await WishlistModel.create({ userId, courses: [] });
        }
        res.json({
            courses: wishlist.courses || []
        });
    } catch (error) {
        console.error("Error fetching wishlist:", error);
        res.status(500).json({
            msg: "Failed to fetch wishlist"
        });
    }
});
wishlistRoute.post("/", userauth, async function(req, res) {
    const userId = req.userId;
    const { courseId } = req.body;
    if (!courseId) {
        return res.status(400).json({
            msg: "courseId is required"
        });
    }
    try {
        const course = await Coursemodel.findById(courseId);
        if (!course) {
            return res.status(404).json({
                msg: "Course not found"
            });
        }  
        let wishlist = await WishlistModel.findOne({ userId });
        
        if (!wishlist) {
            wishlist = new WishlistModel({ userId, courses: [] });
        }  
        if (!wishlist.courses.includes(courseId)) {
            wishlist.courses.push(courseId);
            await wishlist.save();
            res.json({
                msg: "Course added to wishlist",
                courseId: courseId
            });
        } else {
            res.status(409).json({
                msg: "Course already in wishlist"
            });
        }
    } catch (error) {
        console.error("Error adding to wishlist:", error);
        res.status(500).json({
            msg: "Failed to add to wishlist"
        });
    }
});
wishlistRoute.delete("/:courseId", userauth, async function(req, res) {
    const userId = req.userId;
    const { courseId } = req.params;
    try {
        const wishlist = await WishlistModel.findOne({ userId }); 
        if (wishlist) {
            wishlist.courses = wishlist.courses.filter(id => id.toString() !== courseId);
            await wishlist.save();
        }
        res.json({
            msg: "Course removed from wishlist"
        });
    } catch (error) {
        console.error("Error removing from wishlist:", error);
        res.status(500).json({
            msg: "Failed to remove from wishlist"
        });
    }
});
module.exports = {
    wishlistRoute
};
