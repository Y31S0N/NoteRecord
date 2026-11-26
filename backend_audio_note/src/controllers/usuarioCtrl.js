import { prisma } from '../../lib/prisma'


// CREATE
export const crearUsuario = async (req, res) => {
    try {
        const { email } = req.body;

        // 1. Validación básica
        if (!email) {
            return res.status(400).json({ error: "El email es obligatorio" });
        }

        // 2. Validación de formato
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: "Email no válido" });
        }

        // 3. (Opcional) Validar que no exista
        const existe = await prisma.usuario.findUnique({
            where: { email },
        });

        if (existe) {
            return res.status(409).json({ error: "El email ya está registrado" });
        }

        const newUsuario = await prisma.usuario.create({
            data: { email },
        });

        res.status(201).json(newUsuario);
    } catch (error) {
        console.error("Error al crear usuario:", error);
        res.status(500).json({ error: "Error al crear el usuario" });
    }
};


// GET ALL
export const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await prisma.usuario.findMany();
        res.json(usuarios);
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        res.status(500).json({ error: "Error al obtener usuarios" });
    }
};

// GET
export const obtenerUsuarioPorId = async (req, res) => {
    const { id } = req.params;
    try {
        const usuario = await prisma.usuario.findUnique({
            where: { id: Number(id) },
        });
        if (!usuario) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }
        res.json(usuario);
    } catch (error) {
        console.error("Error al obtener usuario:", error);
        res.status(500).json({ error: "Error al obtener usuario" });
    }
};

// UPDATE
export const actualizarUsuario = async (req, res) => {
    const { id } = req.params;
    const { email } = req.body;
    try {
        const usuarioActualizado = await prisma.usuario.update({
            where: { id: Number(id) },
            data: { email },
        });
        res.json(usuarioActualizado);
    } catch (error) {
        console.error("Error al actualizar usuario:", error);
        res.status(500).json({ error: "Error al actualizar usuario" });
    }
};


// DELETE
export const eliminarUsuario = async (req, res) => {
    const { id } = req.params;
    try {
        const usuarioEliminado = await prisma.usuario.delete({
            where: { id: Number(id) },
        });
        res.json({ message: `Usuario con ID ${id} eliminado`, usuario: usuarioEliminado });
    } catch (error) {
        console.error("Error al eliminar usuario:", error);
        res.status(500).json({ error: "Error al eliminar usuario" });
    }
};