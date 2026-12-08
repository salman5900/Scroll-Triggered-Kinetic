import net from "node:net";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Prevent Node.js Happy Eyeballs 250ms timeout on higher-latency networks
if (typeof net.setDefaultAutoSelectFamilyAttemptTimeout === "function") {
  net.setDefaultAutoSelectFamilyAttemptTimeout(5000);
}

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set in environment variables");
}

// Use the pooled DATABASE_URL (-pooler) for serverless application queries
const sql = neon(process.env.DATABASE_URL);

export const db = drizzle({ client: sql, schema });
export * from "./schema";
