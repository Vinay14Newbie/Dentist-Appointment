import mongoose from "mongoose";

const dentistSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, minLength: 3 },
    photo: { type: String, required: true },
    qualification: { type: String, required: true },
    experience: { type: Number, required: true },
    clinicName: { type: String, required: true },
    address: { type: String, required: true },
    location: { type: String, required: true },
  },
  { timestamps: true },
);

export default mongoose.model("Dentist", dentistSchema);
