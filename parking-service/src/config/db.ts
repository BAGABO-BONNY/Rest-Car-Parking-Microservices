import { Pool } from "pg";
import { env } from "./env.js";

export const pool = new Pool({
  connectionString: env.databaseUrl,
  max: 10,
  idleTimeoutMillis: 30000,
  ssl: env.nodeEnv === "production" ? { rejectUnauthorized: false } : false,
});
