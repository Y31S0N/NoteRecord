import { Router } from "express"; // 👈 agregar esto
import multer from "multer";
import { crearAudio, obtenerAudios, obtenerAudio } from "../controllers/audioCtrl.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

// Configuración de multer para guardar los audios
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // carpeta donde se guardarán los audios
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// GET todos los audios
router.get("/", authMiddleware, obtenerAudios);
router.get("/:id", authMiddleware, obtenerAudio);

// POST subir audio (requiere sesión)
router.post("/", authMiddleware, upload.single("audio"), crearAudio);

export default router;