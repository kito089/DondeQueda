import {
    pgTable,
    integer,
    varchar,
    uuid,
    timestamp,
} from 'drizzle-orm/pg-core';

import { usuarios } from './usuarios.js';

export const RefreshTokens = pgTable('Refresh_Tokens', {
    idRefresh_Token: integer('idRefresh_Token')
        .generatedAlwaysAsIdentity()
        .primaryKey(),

    Usuarios_idUsuario: integer('Usuarios_idUsuario')
        .notNull()
        .references(() => usuarios.idUsuario, {
            onDelete: 'cascade',
        }),

    tokenHash: varchar('token_hash', { length: 64 })
        .notNull()
        .unique(),

    familiaId: uuid('familia_id').notNull(),

    creadoEn: timestamp('creado_en', {
        withTimezone: true,
    }).defaultNow().notNull(),

    expiraEn: timestamp('expira_en', {
        withTimezone: true,
    }).notNull(),

    revocadoEn: timestamp('revocado_en', {
        withTimezone: true,
    }),

    ultimoUsoEn: timestamp('ultimo_uso_en', {
        withTimezone: true,
    }),
});

export type RefreshToken = typeof RefreshTokens.$inferSelect;
export type NewRefreshToken = typeof RefreshTokens.$inferInsert;