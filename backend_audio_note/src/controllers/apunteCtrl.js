// import { prisma } from "../../lib/prisma";
import { prisma } from "../../lib/prisma.js";

// CREATE
export const crearApunte = async (req, res) => {
  try {
    const { audio_id, timestamp_seconds, titulo, contenido } = req.body || {};

    // Validaciones mínimas
    if (!audio_id || timestamp_seconds === undefined) {
      return res.status(400).json({
        error: "audio_id y timestamp_seconds son obligatorios",
      });
    }
    
    const newApunte = await prisma.apunte.create({
      data: {
        audio_id,
        timestamp_seconds: parseFloat(timestamp_seconds),
        titulo,
        contenido,
      },
    });

    console.log(newApunte);
    
    res.json(newApunte);
  } catch (error) {
    console.error("Error al crear apunte:", error);
    res.status(500).json({ error: "Error al crear el apunte" });
  }
};


// GET ALL
export const obtenerApuntes = async (req, res) => {
  try {
    const { id } = req.params;

    const apuntes = await prisma.apunte.findMany({
      where: {
        audio_id: id
      },
      orderBy: {
        updated_at: "desc"
      },
    });

    res.json(apuntes);
  } catch (error) {
    console.error("Error al obtener apuntes:", error);
    res.status(500).json({ error: "Error al obtener apuntes" });
  }
};

// GET
export const obtenerApuntePorId = async (req, res) => {
  try {
    const { id } = req.params;

    const apunte = await prisma.apunte.findUnique({
      where: { id: BigInt(id) },
      include: {
        canvas: true, // opcional
      },
    });

    if (!apunte) {
      return res.status(404).json({ error: "Apunte no encontrado" });
    }

    res.json(apunte);
  } catch (error) {
    console.error("Error al obtener apunte:", error);
    res.status(500).json({ error: "Error al obtener apunte" });
  }
};


// UPDATE
export const actualizarApunte = async (req, res) => {
  try {
    const { id } = req.params;
    const { timestamp_seconds, titulo, contenido } = req.body;

    const apunteActualizado = await prisma.apunte.update({
      where: { id: BigInt(id) },
      data: {
        timestamp_seconds,
        titulo,
        contenido,
      },
    });

    res.json(apunteActualizado);
  } catch (error) {
    console.error("Error al actualizar apunte:", error);
    res.status(500).json({ error: "Error al actualizar el apunte" });
  }
};

// DELETE
export const eliminarApunte = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.apunte.delete({
      where: { id: BigInt(id) },
    });

    res.json({ message: "Apunte eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar apunte:", error);
    res.status(500).json({ error: "Error al eliminar el apunte" });
  }
};
