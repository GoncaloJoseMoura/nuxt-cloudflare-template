import { integer } from "drizzle-orm/sqlite-core";

export const timeColumns = {
    createdAt: integer("created_at")
        .default(Math.floor(Date.now() / 1000))
        .notNull(),
    updatedAt: integer("updated_at")
        .default(Math.floor(Date.now() / 1000))
        .$onUpdate(() => Math.floor(Date.now() / 1000))
        .notNull(),
};
