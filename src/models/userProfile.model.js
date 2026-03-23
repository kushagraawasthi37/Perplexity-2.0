import mongoose from "mongoose";

const userProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fullName: {
      type: String,
    },
    avatar: {
      type: String,
    },
    bio: {
      type: String,
    },
    preferences: {
      theme: {
        type: String,
        enum: ["light", "dark"],
        default: "light",
      },
      notifications: {
        type: Boolean,
        default: true,
      },
      privacy: {
        type: String,
        enum: ["public", "private"],
        default: "private",
      },
    },
    apiUsage: {
      totalQueries: {
        type: Number,
        default: 0,
      },
      totalTokens: {
        type: Number,
        default: 0,
      },
      lastUsed: Date,
    },
  },
  { timestamps: true },
);

export default mongoose.model("UserProfile", userProfileSchema);
