import mongoose from "mongoose";

const softwareSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: String,
  os: [String],
  free: Boolean,
  suitableFor: [String], // новачок, досвідчений, професіонал
  purpose: [String], // офіс, ігри, навчання, розробка, мультимедіа
  description: String
},
  { timestamps: true }
);

export default mongoose.model("Software", softwareSchema);
