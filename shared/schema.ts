import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp, integer, boolean, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  grade: varchar("grade"),
  defaultCurriculum: varchar("default_curriculum"),
  profileCompleted: boolean("profile_completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export const studyModules = pgTable("study_modules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }),
  grade: text("grade").notNull(),
  subject: text("subject").notNull(),
  topic: text("topic").notNull(),
  curriculum: text("curriculum"),
  generationType: text("generation_type").notNull(),
  content: jsonb("content").notNull(),
  isSaved: boolean("is_saved").default(false),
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

// Profile Completion Schema
export const profileCompletionSchema = z.object({
  grade: z.string().min(1, "Grade is required"),
  defaultCurriculum: z.string().optional(),
});

export type ProfileCompletion = z.infer<typeof profileCompletionSchema>;

// Question Sets table - Links to study modules for practice questions
export const questionSets = pgTable("question_sets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  moduleId: varchar("module_id").notNull().references(() => studyModules.id, { onDelete: "cascade" }),
  category: text("category").notNull(), // recall, understanding, application, etc.
  totalQuestions: integer("total_questions").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => [
  index("idx_question_sets_module").on(table.moduleId),
]);

export const insertQuestionSetSchema = createInsertSchema(questionSets).omit({
  id: true,
  createdAt: true,
});

export type InsertQuestionSet = z.infer<typeof insertQuestionSetSchema>;
export type QuestionSet = typeof questionSets.$inferSelect;

// Attempts table - Tracks user attempts at question sets
export const attempts = pgTable("attempts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  questionSetId: varchar("question_set_id").notNull().references(() => questionSets.id, { onDelete: "cascade" }),
  attemptNumber: integer("attempt_number").notNull(),
  score: integer("score").notNull(), // Score out of 100
  totalQuestions: integer("total_questions").notNull(),
  correctAnswers: integer("correct_answers").notNull(),
  duration: integer("duration"), // Duration in seconds
  completedAt: timestamp("completed_at").defaultNow().notNull(),
}, (table) => [
  index("idx_attempts_user").on(table.userId),
  index("idx_attempts_question_set").on(table.questionSetId),
  index("idx_attempts_user_question_set").on(table.userId, table.questionSetId),
]);

export const insertAttemptSchema = createInsertSchema(attempts).omit({
  id: true,
  completedAt: true,
});

export type InsertAttempt = z.infer<typeof insertAttemptSchema>;
export type Attempt = typeof attempts.$inferSelect;

// Attempt Responses table - Stores individual question responses
export const attemptResponses = pgTable("attempt_responses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  attemptId: varchar("attempt_id").notNull().references(() => attempts.id, { onDelete: "cascade" }),
  questionIndex: integer("question_index").notNull(), // Index in the question set
  questionText: text("question_text").notNull(),
  userAnswer: text("user_answer"),
  correctAnswer: text("correct_answer"),
  isCorrect: boolean("is_correct").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => [
  index("idx_attempt_responses_attempt").on(table.attemptId),
]);

export const insertAttemptResponseSchema = createInsertSchema(attemptResponses).omit({
  id: true,
  createdAt: true,
});

export type InsertAttemptResponse = z.infer<typeof insertAttemptResponseSchema>;
export type AttemptResponse = typeof attemptResponses.$inferSelect;
