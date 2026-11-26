// import express, { Request, Response } from "express";
import { PrismaClient } from "@prisma/client/extension";
import express from "express";

const PORT = 3200;

const app = express()

// app.get("/user-data", (req: Request, res: Response) => {
//     const data = {
//         name: "Juan",
//         email: "Juan@gmail.com",
//         password: "pass.123"
//     };
//     res.json(data);
// });

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
})

async function main() {
    console.log("Iniciando servidor...");
    PrismaClient.user.create({
        data: {
            name: ""
        }
    })
}

main();