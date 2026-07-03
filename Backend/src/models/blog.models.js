import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  excerpt: {
    type: String,
    default: "",
  },
  metaTitle: {
    type: String,
    default: "",
  },
  metaDescription: {
    type: String,
    default: "",
  },
  metaKeywords: {
    type: String,
    default: "",
  },
  image: {
    type: String,
    default: "",
  },
  authorName: {
    type: String,
    default: "Admin",
  },
  readTime: {
    type: String,
    default: "5 min read",
  },
  type: {
    type: String,
    enum: ["bullrise", "paxtechs"],
    required: true,
  },
  category: {
    type: String,
    default: "Technology",
  },
  status: {
    type: String,
    enum: ["draft", "published"],
    default: "published",
  }
}, {
  timestamps: true
});

export const Blog = mongoose.model("Blog", blogSchema);
