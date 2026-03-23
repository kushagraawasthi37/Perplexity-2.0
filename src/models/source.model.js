import mongoose from "mongoose";

const sourceSchema = new mongoose.Schema(
  {
    message: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    snippet: {
      type: String,
    },
    domain: {
      type: String,
    },
    favicon: {
      type: String,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Source", sourceSchema);
