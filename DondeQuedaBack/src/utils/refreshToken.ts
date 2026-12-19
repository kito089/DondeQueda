import crypto from "crypto";

export function generarRefreshToken(): string {
    return crypto.randomBytes(32).toString("base64url");
}

export function hashRefreshToken(token: string): string {
    return crypto.createHash("sha256").update(token).digest("hex");
}

export function generarFamiliaId(): string {
    return crypto.randomUUID();
}