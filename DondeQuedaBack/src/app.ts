import express, { Request, Response, NextFunction} from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
import { HttpError } from "./utils/httpError";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/auth", authRoutes);

app.use((req: Request, res: Response) => {
    res.status(404).json({ message: "Ruta no encontrada" });
});

app.use((
    err: HttpError, 
    req: Request, 
    res: Response, 
    next: NextFunction
) => {

    console.error(err);

    if (err instanceof HttpError) {
        res.status(err.statusCode).json({ message: err.message });
    }

    res.status(500).json({ message: "Error interno del servidor" });
});

export default app;