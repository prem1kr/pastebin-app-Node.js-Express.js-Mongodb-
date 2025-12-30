import mongoose from "mongoose";

const pasteSchema = new mongoose.Schema({
  slug: { type: String, unique: true },
  content: { type: String, required: true },
  views: { type: Number, default: 0 },
  maxViews: { type: Number, default: null },
  expireAt: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now }
});

pasteSchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 });

export const Paste = mongoose.model("Paste", pasteSchema);
