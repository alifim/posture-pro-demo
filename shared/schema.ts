import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const pricingInteractions = pgTable("pricing_interactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  name: text("name").notNull(),
  fitnessGoal: text("fitness_goal").notNull(),
  currentExperience: text("current_experience").notNull(),
  proPlanClicked: boolean("pro_plan_clicked").notNull().default(false),
  feedbackReason: text("feedback_reason"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertPricingInteractionSchema = createInsertSchema(pricingInteractions).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertPricingInteraction = z.infer<typeof insertPricingInteractionSchema>;
export type PricingInteraction = typeof pricingInteractions.$inferSelect;
