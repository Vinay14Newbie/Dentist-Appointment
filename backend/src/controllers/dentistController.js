import * as dentistService from "../services/dentistService.js";

export const getDentists = async (req, res) => {
  try {
    const dentists = await dentistService.fetchAllDentistsService();
    res.status(200).json(dentists);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addDentist = async (req, res) => {
  try {
    const dentist = await dentistService.createDentistService(req.body);
    res.status(201).json(dentist);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
