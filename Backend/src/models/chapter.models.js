import mongoose from 'mongoose'

const chapterSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  contentType: {
    type: String,
    enum: ["recorded", "live", "offline"],
    required: true,
  },

  isPreview: {
    type: Boolean,
    default: false,
  },

  order: {
    type: Number,
    default: 1,
  },

  recordedVideo: {
    url: String,
    duration: String,
  },

  liveSession: {
    meetingLink: String,
    startDate: Date,
    endDate: Date,
  },

  offlineContent: {
    notes: String,
    pdfUrl: String,
  },
},
{
    timestamps:true
});

export const Chapter = mongoose.model("Chapter",chapterSchema)