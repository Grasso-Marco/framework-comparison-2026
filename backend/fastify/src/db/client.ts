import { drizzle } from 'drizzle-orm/libsql';

// backend/fastify/src/db -> database/tasks.db at the project root (a file: URL)
const databaseUrl = new URL('../../../../database/tasks.db', import.meta.url).href;

export function createDb() {
  return drizzle({ connection: { url: databaseUrl } });
}

export type Database = ReturnType<typeof createDb>;
