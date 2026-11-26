import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apunteRoutes from "./src/routes/apunte.routes.js"; // tus rutas
import audioRoutes from "./src/routes/audio.routes.js";
import authRoutes from "./src/routes/auth.routes.js";

// Hacer que los archivos subidos sean accesibles
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;

// RUTA GUARDADO DE AUDIOS
app.use("/uploads", express.static("uploads"));

// RUTAS AUTORIZACIÓN
app.use("/api/auth", authRoutes);

// RUTAS APUNTES
app.use("/api/apunte", apunteRoutes);

// RUTAS AUDIO
app.use("/api/audio", audioRoutes);


// Escuchar puerto
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});