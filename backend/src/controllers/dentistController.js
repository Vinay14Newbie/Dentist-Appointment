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
    const {
      name,
      photo,
      qualification,
      experience,
      clinicName,
      address,
      location,
    } = req.body;

    // Validation
    if (
      !name ||
      !photo ||
      !qualification ||
      !experience ||
      !clinicName ||
      !address ||
      !location
    ) {
      return res.status(400).json({
        message:
          "All fields are required (name, photo, qualification, experience, clinicName, address, location)",
      });
    }

    if (name.trim().length < 3) {
      return res
        .status(400)
        .json({ message: "Dentist name must be at least 3 characters" });
    }

    if (isNaN(experience) || experience < 0) {
      return res
        .status(400)
        .json({ message: "Experience must be a non-negative number" });
    }

    if (qualification.trim().length < 3) {
      return res
        .status(400)
        .json({ message: "Qualification must be at least 3 characters" });
    }

    const dentist = await dentistService.createDentistService(req.body);
    res.status(201).json(dentist);
  } catch (error) {
    console.error("Add dentist error:", error);
    res.status(400).json({ message: error.message || "Failed to add dentist" });
  }
};
