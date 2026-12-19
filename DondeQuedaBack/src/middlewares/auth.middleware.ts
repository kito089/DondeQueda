import { Request, Response, NextFunction } from 'express';
import { verificarAccessToken } from '../utils/jwt';

export interface AuthRequest extends Request {
    usuario?: {
        id:number;
        correo:string;
    };
}

export const verificarAutenticacion = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith("Bearer ")){
            return res.status(401).json({
                message: "Token requerido"
            })
        }

        const token = authorization.split(" ")[1];
        const payload = verificarAccessToken(token) as {
            sub: string;
            correo: string;
        }

        req.usuario = {
            id: Number(payload.sub),
            correo: payload.correo
        };

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Token inválido o expirado"
        });
    }
}