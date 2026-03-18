import * as appointmentService from "../services/appointmentService.js";

export const createAppointment = async (req, res) => {
  try {
    const appointment = await appointmentService.createNewAppointmentService(
      req.body,
    );
    res.status(201).json(appointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAppointments = async (req, res) => {
  try {
    const appointments = await appointmentService.fetchAllAppointmentsService();
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
