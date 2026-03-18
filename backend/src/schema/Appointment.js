import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true, minLength: 3 },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    appointmentDate: { type: Date, required: true },

    dentist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Dentist",
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Appointment", appointmentSchema);
