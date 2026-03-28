import mongoose, { Schema, Document } from "mongoose";

export interface ISubmission extends Document {
  name: string;
  age: number;
  contact: string;
  symptoms: string;
  urgency: "low" | "medium" | "high" | "emergency";
  ai_summary: string;
  created_at: Date;
}

const SubmissionSchema = new Schema<ISubmission>({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
    maxlength: [100, "Name cannot exceed 100 characters"],
  },
  age: {
    type: Number,
    required: [true, "Age is required"],
    min: [1, "Age must be at least 1"],
    max: [120, "Age must be at most 120"],
  },
  contact: {
    type: String,
    required: [true, "Contact is required"],
    trim: true,
    maxlength: [200, "Contact info cannot exceed 200 characters"],
  },
  symptoms: {
    type: String,
    required: [true, "Symptoms are required"],
    trim: true,
    maxlength: [2000, "Symptoms cannot exceed 2000 characters"],
  },
  urgency: {
    type: String,
    required: [true, "Urgency level is required"],
    enum: ["low", "medium", "high", "emergency"],
  },
  ai_summary: {
    type: String,
    default: "",
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

const Submission =
  mongoose.models.Submission ||
  mongoose.model<ISubmission>("Submission", SubmissionSchema);

export default Submission;
