import * as appointmentService from "../services/appointmentService.js";

export const createAppointment = async (req, res) => {
  try {
    const { patientName, age, gender, appointmentDate, dentist } = req.body;

    // Validation
    if (!patientName || !age || !gender || !appointmentDate || !dentist) {
      return res.status(400).json({
        message:
          "All fields are required (patientName, age, gender, appointmentDate, dentist)",
      });
    }

    if (patientName.trim().length < 3) {
      return res
        .status(400)
        .json({ message: "Patient name must be at least 3 characters" });
    }

    if (age < 1 || age > 120) {
      return res.status(400).json({ message: "Please enter a valid age" });
    }

    if (!["Male", "Female", "Other"].includes(gender)) {
      return res.status(400).json({ message: "Invalid gender" });
    }

    const appointmentObj = new Date(appointmentDate);
    if (appointmentObj < new Date()) {
      return res
        .status(400)
        .json({ message: "Appointment date cannot be in the past" });
    }

    const appointment = await appointmentService.createNewAppointmentService({
      patientName,
      age,
      gender,
      appointmentDate,
      dentist,
    });
    res.status(201).json(appointment);
  } catch (error) {
    console.error("Create appointment error:", error);
    res
      .status(400)
      .json({ message: error.message || "Failed to create appointment" });
  }
};

export const getAppointments = async (req, res) => {
  try {
    const appointments = await appointmentService.fetchAllAppointmentsService();
    res.status(200).json(appointments);
  } catch (error) {
    console.error("Get appointments error:", error);
    res
      .status(500)
      .json({ message: error.message || "Failed to fetch appointments" });
  }
};
