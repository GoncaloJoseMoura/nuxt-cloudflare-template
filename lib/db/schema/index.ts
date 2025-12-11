import { createId } from "@paralleldrive/cuid2";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { timeColumns } from "./time-helpers";

export const user = sqliteTable("user", {
    id: text()
        .primaryKey()
        .$defaultFn(() => createId())
        .notNull(),
    email: text().notNull(),
    emailVerified: integer("email_verified", { mode: "boolean" })
        .default(false)
        .notNull(),
    role: text({ enum: ["admin", "user"] })
        .default("user")
        .notNull(),
    ...timeColumns,
});

export const session = sqliteTable("session", {
    id: text().primaryKey().notNull(),
    userId: text("user_id").references(() => user.id, { onDelete: "cascade" }),
    expiresAt: integer("expires_at").notNull(),
    ...timeColumns,
});
