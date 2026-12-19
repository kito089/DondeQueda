import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

export function generarAccessToken(usuario: { id: number, correo: string,}){
    return jwt.sign(
        { correo: usuario.correo },
        JWT_SECRET,
        {
            subject: String(usuario.id),
            expiresIn: "10m",
            issuer: "donde-queda",
            audience: "donde-queda-client",
            algorithm: "HS256"
        }
    );
}

export function verificarAccessToken(token: string) { 
    return jwt.verify(token, JWT_SECRET, {
        issuer: "donde-queda",
        audience: "donde-queda-client",
        algorithms: ["HS256"]
    });
}