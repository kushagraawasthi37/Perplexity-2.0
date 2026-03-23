import mongoose from "mongoose";

const searchResultSchema = new mongoose.Schema(
  {
    query: {
      type: String,
      required: true,
    },
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
    },
    results: [
      {
        title: String,
        url: String,
        snippet: String,
        domain: String,
      },
    ],
    source: {
      type: String,
      enum: ["web", "news", "academic"],
      default: "web",
    },
  },
  { timestamps: true },
);

export default mongoose.model("SearchResult", searchResultSchema);
