import mongoose from "mongoose";

const conversationSettingsSchema = new mongoose.Schema(
  {
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    model: {
      type: String,
      default: "perplexity",
    },
    temperature: {
      type: Number,
      min: 0,
      max: 2,
      default: 0.7,
    },
    includeSourceCitations: {
      type: Boolean,
      default: true,
    },
    language: {
      type: String,
      default: "en",
    },
    tone: {
      type: String,
      enum: ["professional", "casual", "formal", "friendly"],
      default: "professional",
    },
  },
  { timestamps: true },
);

export default mongoose.model(
  "ConversationSettings",
  conversationSettingsSchema,
);
