const {Router}=require("express");
const jwt = require("jsonwebtoken");
const {ADMIN_JWT_PASSWORD}=require("../config");
const {adminauth}=require("../middleware/admin");
const {userValidationSchema}=require("../database/validation");
const adminRoute=Router();
const {Adminmodel,Coursemodel}=require("../database/db");
const bcrypt=require("bcrypt");
adminRoute.post("/signup", async function(req,res){
    const {firstname,lastname,email,password}=req.body;
    if (!email || !password) {
        return res.status(400).json({
            msg: "Email and password required"
        });
    }
    const result=userValidationSchema.safeParse({email,password});
    if(!result.success){
        return res.status(403).json({
            errors:result.error.errors
        });
    }
    const existing = await Adminmodel.findOne({ email });
    if (existing) {
        return res.status(409).json({
            msg: "Admin already exists"
        });
    }
    const hashedpassword=await bcrypt.hash(password,10);
    await Adminmodel.create({
        firstname,
        lastname,
        email,
        password:hashedpassword
    });
    res.json({
        msg:"Admin is signed up"
    });
});
adminRoute.post("/signin",async function(req,res){
    const {email,password}=req.body;
    if (!email || !password) {
        return res.status(400).json({
            msg: "Email and password required"
        });
    }
    const admin=await Adminmodel.findOne({
        email
    });
    if(admin && await bcrypt.compare(password,admin.password)){
        const token=jwt.sign({
            id:admin._id.toString()},
        ADMIN_JWT_PASSWORD,
            { expiresIn: "7d" }
    );
        res.json({
            token:token
        });
    }
    else{
        res.status(403).json({
            msg:"Incorrect credentials"
        });
    }
});
adminRoute.post("/course",adminauth,async function(req,res){
    const adminId=req.adminId;
    const {title,description,price,imageurl}=req.body;
    if (!title || !description || !price) {
        return res.status(400).json({
            msg: "Missing required fields"
        });
    }
    const course=await Coursemodel.create({
        title,
        description,
        price,
        imageurl,
        creatorId:adminId
    });
    res.json({
        msg:"course id created",
        courseId:course._id
    })
});
adminRoute.put("/course",adminauth,async function(req,res){
    const adminId=req.adminId;
    const {title,description,price,imageurl,courseId}=req.body;
    const course=await Coursemodel.findOneAndUpdate({
        _id:courseId,
        creatorId:adminId
    },{
        title:title,
        description:description,
        price:price,
        imageurl:imageurl,
        creatorId:adminId
    });
    if (!course) {
        return res.status(404).json({
            msg: "Course not found or unauthorized"
        });
    }
    res.json({
        msg:"course is updated",
        courseId:course._id
    })
});
adminRoute.get("/course/bulk",adminauth,async function(req,res){
    const adminId=req.adminId;
    const courses=await Coursemodel.find({
        creatorId:adminId
    });
    res.json({
        message: "Course fetched",
        courses
    });
});
module.exports={
    adminRoute
}