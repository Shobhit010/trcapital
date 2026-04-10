import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, "Full name is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    lowercase: true,
  },
  linkedin: {
    type: String,
    required: [true, "LinkedIn profile URL is required"],
    trim: true,
  },
  companyName: {
    type: String,
    required: [true, "Company name is required"],
    trim: true,
  },
  sector: {
    type: String,
    required: [true, "Sector is required"],
    trim: true,
  },
  problemGap: {
    type: String,
    required: [true, "Problem/market gap description is required"],
    trim: true,
  },
  solution: {
    type: String,
    required: [true, "Solution description is required"],
    trim: true,
  },
  deckLink: {
    type: String,
    required: [true, "Pitch deck link is required"],
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Contact", contactSchema);
