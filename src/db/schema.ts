import { json, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const artsTable = pgTable("arts_table", {
	uuid: uuid().primaryKey().defaultRandom(),
	title: text().notNull(),
	pixels: json().notNull(),
	publishedAt: timestamp("published_at").notNull().defaultNow(),
});

export type SelectArt = typeof artsTable.$inferSelect;
export type InsertArt = typeof artsTable.$inferInsert;
