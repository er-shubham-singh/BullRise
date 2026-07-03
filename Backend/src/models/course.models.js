import mongoose from 'mongoose'


const courseSchema  = new mongoose.Schema({
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    title:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    discountPrice:{
        type:Number,
        default:0
    },
    syllabus: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "CourseSyllabus",
    }],
    rating:{
        type:Number,
        default:0
    },
    duration:{
        type:String,
        required:true
    },
    language: {
        type: String,
        enum: ["Hindi", "English"],
        default: "English",
        required: true,
    }, 
    tag:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    video:{
        type:String,
        required:true
    },
    level:{
        type:String,
        enum:["Beginner", "Intermediate", "Advanced", "All Levels"],
        default:"Beginner"
    },
    requirements:[{
        type:String
    }],
    whatYouWillLearn:[{
        type:String
    }],
    isPublished:{
        type:Boolean,
        default:false
    }
},
{
    timestamps:true
})

export const Course = mongoose.model("Course",courseSchema)