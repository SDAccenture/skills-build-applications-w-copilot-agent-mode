import mongoose, { Schema, Document } from "mongoose";

export interface IActivity extends Document {
  userId: mongoose.Types.ObjectId;
  activityType: string;
  duration: number; // in minutes
  distance?: number; // in km
  caloriesBurned: number;
  notes?: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

const activitySchema = new Schema<IActivity>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    activityType: {
      type: String,
      required: true,
      enum: ["running", "cycling", "swimming", "gym", "walking", "other"],
    },
    duration: {
      type: Number,
      required: true,
    },
    distance: {
      type: Number,
    },
    caloriesBurned: {
      type: Number,
      required: true,
    },
    notes: {
      type: String,
    },
    date: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

export const Activity = mongoose.model<IActivity>("Activity", activitySchema);
