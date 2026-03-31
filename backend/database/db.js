const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const ObjectId=mongoose.Schema.Types.ObjectId;
const User=new Schema({
    firstname:{
        type:String,
        required:true
    },
    lastname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    }
});
const Admin=new Schema({
    firstname:{
        type:String,
        required:true
    },
    lastname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    }
})
const CourseSchema=new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    imageurl:{
        type:String
    },
    creatorId:{
        type:ObjectId,
        ref: "Admin"
    }
});
const purchaseSchema = new Schema({
    userId:{
        type:ObjectId,
        ref:"User"
    },
    courseId:{
        type:ObjectId,
        ref:"Course"
    }
});
const WishlistSchema = new Schema({
    userId: { 
        type: ObjectId, 
        ref: "User", 
        required: true,
        unique: true 
    },
    courses: [{ 
        type: ObjectId, 
        ref: "Course" 
    }]
});
const Usermodel=mongoose.model("User",User);
const Adminmodel=mongoose.model("Admin",Admin);
const Coursemodel=mongoose.model("Course",CourseSchema);
const purchasemodel=mongoose.model("Purchase",purchaseSchema);
const WishlistModel = mongoose.model("Wishlist", WishlistSchema);
module.exports={
    Usermodel,
    Adminmodel,
    Coursemodel,
    purchasemodel,
    WishlistModel 
};
