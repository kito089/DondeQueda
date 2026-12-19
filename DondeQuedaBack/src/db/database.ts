import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema/index';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(
    pool,
    { schema, }
);

export async function connectDB(): Promise<void> {
    try {
        const client = await pool.connect();
        console.log('Connected to the database');
        client.release();
    } catch (error) {
        console.error('Error connecting to the database:', error);
        throw error;
    }
}

export async function disconnectDB(): Promise<void> {
    await pool.end();
    console.log('Disconnected from the database');
}