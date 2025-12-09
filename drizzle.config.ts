// drizzle.config.ts
import { defineConfig } from "drizzle-kit"
import "dotenv/config"

import env from "./lib/env"

export default defineConfig({
    out: "./lib/db/migrations",
    schema: "./lib/db/schema/index.ts",
    dialect: "sqlite",
    driver: "d1-http",
    casing: "snake_case",
    dbCredentials: {
        accountId: env.CLOUDFLARE_ACCOUNT_ID! as string,
        databaseId: env.CLOUDFLARE_DATABASE_ID! as string,
        token: env.CLOUDFLARE_D1_TOKEN! as string,
    },
})
