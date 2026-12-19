import { eq, isNull, and } from 'drizzle-orm';
import { db } from '../db/database'

import { RefreshTokens, NewRefreshToken } from '../db/schema/refresh_tokens';

export const create = async (newRefreshToken: NewRefreshToken) => {
    const result = await db.insert(RefreshTokens).values(newRefreshToken).returning();
    return result[0];
}

export const findByTokenHash = async (tokenHash: string) => {
    const result = await db.select().from(RefreshTokens).where(eq(RefreshTokens.tokenHash, tokenHash)).limit(1);
    return result[0] ?? null;
}

export const rotateRefreshToken = async (idRefreshToken: number, updatedRefreshToken: NewRefreshToken) => {
    return await db.transaction(async (tx) => {
        const oldRefreshToken = await tx.update(RefreshTokens).set({
            revocadoEn: new Date(),
            ultimoUsoEn: new Date(),
        }).where(
            and(eq(RefreshTokens.idRefresh_Token, idRefreshToken), 
            isNull(RefreshTokens.revocadoEn))
        ).returning();

        if (oldRefreshToken.length === 0 || oldRefreshToken[0].revocadoEn === null) {
            return null;
        }

        const newRefreshToken = await tx.insert(RefreshTokens).values(updatedRefreshToken).returning();
        return newRefreshToken[0];
    });
}

export const revokeFamily = async (familiaId: string) => {
    return await db.update(RefreshTokens).set({
        revocadoEn: new Date(),
    }).where(eq(RefreshTokens.familiaId, familiaId)).returning();
}

export const revoke = async (idRefreshToken: number) => {
    return await db.update(RefreshTokens).set({
        revocadoEn: new Date(),
    }).where(eq(RefreshTokens.idRefresh_Token, idRefreshToken)).returning();
}