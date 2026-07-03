import mongoose from 'mongoose'

const courseSyllabusSchema = new mongoose.Schema({
    courseId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Course",
        required:true
    },
      moduleTitle: String,
    moduleDescription: String,
  chapters: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chapter",
  }],
  order: Number,
},
{
    timestamps:true
})

export const CourseSyllabus = mongoose.model("CourseSyllabus",courseSyllabusSchema)