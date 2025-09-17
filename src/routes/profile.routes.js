import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import {
  getPublicProfile,
  getPrivateProfile,
  updateProfile,
  deleteProfile,
} from "../controllers/profile.controller.js";

const router = Router();

// Ver perfiles
router.get("/public", getPublicProfile);
router.get("/private", authMiddleware, getPrivateProfile);


router.patch("/private", authMiddleware, updateProfile);

// Eliminar mo pergil
router.delete("/private", authMiddleware, deleteProfile);

export default router;
