import { Server } from "http";
import app from "./app.js";
import { connectDB, disconnectDB } from "./db/database";

const PORT = process.env.PORT || 3000;

let server: Server | undefined;

async function startServer() {
    try {
        await connectDB();
        server = app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

async function stopServer() {
    console.log('Stopping server...');
    if (server) {
        await new Promise<void>((resolve, reject) => {
            server!.close((err) => {
                if (err) reject(err);
                else resolve();
            });
        });
    }
    await disconnectDB();
    process.exit(0);
}

process.on('SIGINT', stopServer); // ctrl + c
process.on('SIGTERM', stopServer); // kill command

startServer();