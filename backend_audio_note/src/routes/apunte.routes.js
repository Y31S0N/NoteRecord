import express from "express";
import {
  crearApunte,
  obtenerApuntes,
  obtenerApuntePorId,
  actualizarApunte,
  eliminarApunte,
} from "../controllers/apunteCtrl.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

// controllers/apunte.controller.js

const router = express.Router();

router.post("/", authMiddleware, crearApunte);

router.get("/audio/:id", authMiddleware, obtenerApuntes);
router.get("/:id", authMiddleware, obtenerApuntePorId);

router.put("/:id", authMiddleware, actualizarApunte);
router.delete("/:id", authMiddleware, eliminarApunte);

export default router;