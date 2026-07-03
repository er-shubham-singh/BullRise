import mongoose from 'mongoose'
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()

const userSchema = new mongoose.Schema({
    role:{
        type:String,
        enum:["Admin","User"],
        default:"User"
    },
    isAdmin:{
        type:Boolean,
        default:false
    },
    enrolledCourses:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Course"
    }],
    firstName:{
        type:String,
        required:true,
        lowercase:true,
    },
    lastName:{
        type:String,
        required:true,
        lowecase:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    isEmailVerified:{
        type:Boolean,
        default:false
    },
    mobileNo:{
        type:String,
        unique:true,
        sparse:true
    },
    profileImage:{
        type:String,
        default:""
    },
    isMobileNoVerified:{
        type:Boolean,
        default:false
    },
    password:{
        type:String,
        required:[true,'Password is required'  ]
    }
},
{
    timestamps:true
})

userSchema.pre("save",async function(){
    if(!this.isModified("password")){
        return 
    }
    this.password=await bcrypt.hash(this.password,10)
})

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password,this.password)
}   

userSchema.methods.generateAccessToken = async function(){
    return jwt.sign(
        {
            _id:this._id,
            email:this.email,
            firstName:this.firstName,
            lastName:this.lastName,
            isAdmin:this.isAdmin
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}


export const User = mongoose.model("User",userSchema)