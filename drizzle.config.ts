import net from "node:net";
import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Prevent Node.js Happy Eyeballs 250ms timeout on higher-latency networks
if (typeof net.setDefaultAutoSelectFamilyAttemptTimeout === "function") {
  net.setDefaultAutoSelectFamilyAttemptTimeout(5000);
}

// Load .env.local explicitly for Next.js projects
config({ path: ".env.local" });

// Use direct (unpooled) connection for schema pushes and migrations
const migrationUrl =
  process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!migrationUrl) {
  throw new Error(
    "Missing DATABASE_URL_UNPOOLED or DATABASE_URL in .env.local",
  );
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./src/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: migrationUrl,
  },
});
