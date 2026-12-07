import { defineConfig } from "drizzle-kit";

// The connection string comes from the environment, never from source control.
// Run with: DATABASE_URL="postgresql://..." npx drizzle-kit push
const url = process.env.DATABASE_URL ?? process.env.NEXT_PUBLIC_DRIZZLE_DB_URL;
if (!url) {
    throw new Error("Set DATABASE_URL before running drizzle-kit");
}

export default defineConfig({
    dialect: "postgresql",
    schema: "./utils/schema.ts",
    out: "./drizzle",
    dbCredentials: { url },
});
