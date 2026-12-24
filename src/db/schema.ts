import { pgTable, serial, text, timestamp, boolean } from "drizzle-orm/pg-core";

export const docFeedback = pgTable("doc_feedback", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull(),
  helpful: boolean("helpful").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  source: text("source").notNull().default("footer"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type DocFeedback = typeof docFeedback.$inferSelect;
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
