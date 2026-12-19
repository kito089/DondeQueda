import { eq } from 'drizzle-orm';
import { db } from '../db/database'

import { usuarios, NewUsuario } from '../db/schema/usuarios';

/*export const findAll = async () => { // Para saber como hacerlo en los demas uwu
    return db.select().from(usuarios);
}*/

export const findById = async (idUsuario: number) => {
    const result = await db.select().from(usuarios).where(eq(usuarios.idUsuario, idUsuario)).limit(1);
    return result[0] ?? null;
};

export const findByEmail = async (correo: string) => {
    const result = await db.select().from(usuarios).where(eq(usuarios.correo, correo)).limit(1);
    return result[0] ?? null;
}

export const create = async (newUsuario: NewUsuario) => {
    const result = await db.insert(usuarios).values(newUsuario).returning();
    return result[0] ?? null;
}

export const update = async (idUsuario: number, updatedUsuario: Partial<NewUsuario>) => {
    const result = await db.update(usuarios).set(updatedUsuario).where(eq(usuarios.idUsuario, idUsuario)).returning();
    return result[0] ?? null;
}

export const remove = async (idUsuario: number) => {
    const result = await db.delete(usuarios).where(eq(usuarios.idUsuario, idUsuario)).returning();
    return result[0] ?? null;
}