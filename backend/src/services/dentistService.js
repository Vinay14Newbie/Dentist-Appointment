import Dentist from "../schema/Dentist.js";

export const fetchAllDentistsService = async () => {
  return await Dentist.find().sort({ createdAt: -1 });
};

export const createDentistService = async (dentistData) => {
  // You can add business rules here later
  return await Dentist.create(dentistData);
};
