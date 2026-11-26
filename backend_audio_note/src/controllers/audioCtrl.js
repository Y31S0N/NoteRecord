import { prisma } from "../../lib/prisma.js";
import { parseFile } from 'music-metadata';
import path from 'path';

// CREATE
export const crearAudio = async (req, res) => {
  try {
    const userId = req.user.userId; // usuario de la sesión actual
    const { nombre, lastModifiedDate } = req.body;

    if (!nombre || !req.file) {
      return res.status(400).json({ error: "Nombre y Archivo son obligatorios" });
    }

    const audio_url = `/uploads/${req.file.filename}`;
    const filePath = path.join('uploads', req.file.filename);

    // Obtener duración automáticamente
    let duracion = 0;
    try {
      const metadata = await parseFile(filePath);
      duracion = Math.floor(metadata.format.duration || 0); // en segundos
    } catch (err) {
      console.warn("No se pudo obtener duración del audio:", err);
    }

    const nuevoAudio = await prisma.audio.create({
      data: {
        usuario_id: userId,
        titulo: nombre,
        audio_url,
        duracion,
      },
    });

    res.status(201).json(nuevoAudio);
  } catch (error) {
    console.error("audioCtrl.js: Error al crear audio:", error);
    res.status(500).json({ error: "Error al crear audio" });
  }
};

// GET
export const obtenerAudios = async (req, res) => {
  try {
    const userId = req.user.userId;

    const audios = await prisma.audio.findMany({
      where: {
        usuario_id: userId
      },
      orderBy: {
        creado: "desc"
      }
    });
    res.status(200).json(audios);
  } catch (error) {
    console.error("Error al obtener audios:", error);
    res.status(500).json({ error: "Error al obtener audios" });
  }
};

export const obtenerAudio = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    const audio = await prisma.audio.findFirst({
      where: {
        id,
        usuario_id: userId,
      },
    });

    if (!audio) {
      return res.status(404).json({ error: "Audio no encontrado" });
    }

    res.json(audio);
  } catch (error) {
    console.error("No se pudo obener el audio!", error);
    res.status(500).json({ error: "Error al obtener audio" });
  }
}