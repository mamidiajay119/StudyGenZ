import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const studyModules = pgTable("study_modules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  grade: text("grade").notNull(),
  subject: text("subject").notNull(),
  topic: text("topic").notNull(),
  curriculum: text("curriculum"),
  generationType: text("generation_type").notNull(),
  content: jsonb("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertStudyModuleSchema = createInsertSchema(studyModules).omit({
  id: true,
  createdAt: true,
});

export type InsertStudyModule = z.infer<typeof insertStudyModuleSchema>;
export type StudyModule = typeof studyModules.$inferSelect;

// Study Module Generation Request Schema
export const studyModuleRequestSchema = z.object({
  grade: z.string().min(1, "Please select a grade"),
  subject: z.string().min(1, "Please select a subject"),
  topic: z.string().min(1, "Please enter a topic"),
  curriculum: z.string().optional(),
  generationType: z.enum(["study", "practice", "both"]),
});

export type StudyModuleRequest = z.infer<typeof studyModuleRequestSchema>;
