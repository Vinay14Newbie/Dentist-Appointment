import express from "express";
import {
  registerController,
  loginController,
} from "../controllers/userController.js";

const router = express.Router();

// Register route
router.post("/register", registerController);

// Login route
router.post("/login", loginController);

export default router;
