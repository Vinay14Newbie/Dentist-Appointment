import Appointment from "../schema/Appointment.js";

export const createNewAppointmentService = async (appointmentData) => {
  return await Appointment.create(appointmentData);
};

export const fetchAllAppointmentsService = async () => {
  return await Appointment.find().populate("dentist");
};
