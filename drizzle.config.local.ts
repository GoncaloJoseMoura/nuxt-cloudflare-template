// drizzle.config.local.ts
import { defineConfig } from "drizzle-kit"
import "dotenv/config"

export default defineConfig({
    out: "./lib/db/migrations",
    schema: "./lib/db/schema/index.ts",
    dialect: "sqlite",
    casing: "snake_case",
    dbCredentials: {
        url: ".wrangler/state/v3/d1/miniflare-D1DatabaseObject/d0f9261317d94c9ba23848536f0fbdf13fa358b971b31187e1a83d52fd94b72e.sqlite",
    },
})
