import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import { prisma } from "../../lib/prisma.js"; // ajusta si tu ruta es diferente

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleAuth = async (req, res) => {
    try {
        const { token } = req.body;

        if (!token) {
            return res.status(400).json({ error: "Token no proporcionado" });
        }

        // Verificar token con Google
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        const { email, name, picture } = payload;

        // Buscar usuario en DB
        let user = await prisma.usuario.findUnique({
            where: { email },
        });

        // Si no existe, crearlo
        if (!user) {
            console.log(user);

            user = await prisma.usuario.create({
                data: {
                    email,
                    name,
                    image: picture,
                },
            });
        }

        // Crear JWT propio
        const appToken = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({ token: appToken });

    } catch (error) {
        console.error("Error en Google Auth:", error);
        res.status(401).json({ error: "Token inválido" });
    }
};