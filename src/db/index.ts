import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import { env } from '@/env';

const connectionString = env.DATABASE_URL;

const client = postgres(connectionString, {
  prepare: false,
  max: 1,
  idle_timeout: 5,
  connect_timeout: 15,
  max_lifetime: 300,
  fetch_types: false,
});
export const db = drizzle(client, { schema });