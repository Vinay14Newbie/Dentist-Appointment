import express from "express";
import { getDentists, addDentist } from "../controllers/dentistController.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", getDentists);
router.post("/", protect, adminOnly, addDentist);

export default router;
