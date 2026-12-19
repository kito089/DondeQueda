import {
    pgTable,
    integer,
    varchar
} from 'drizzle-orm/pg-core';

export const usuarios = pgTable('usuarios', {
    idUsuario: integer('idUsuario')
        .generatedAlwaysAsIdentity()
        .primaryKey(),

    nombre: varchar('nombre', {
        length: 100
    }).notNull(),

    correo: varchar('correo', {
        length: 150
    }).notNull().unique(),

    contra: varchar('contra', {
        length: 255
    }).notNull()
});

export type Usuario = typeof usuarios.$inferSelect;
export type NewUsuario = typeof usuarios.$inferInsert;