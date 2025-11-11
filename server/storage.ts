import { users, studyModules, type User, type InsertUser, type StudyModule, type InsertStudyModule } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createStudyModule(module: InsertStudyModule): Promise<StudyModule>;
  getStudyModule(id: string): Promise<StudyModule | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createStudyModule(insertModule: InsertStudyModule): Promise<StudyModule> {
    const [module] = await db
      .insert(studyModules)
      .values(insertModule)
      .returning();
    return module;
  }

  async getStudyModule(id: string): Promise<StudyModule | undefined> {
    const [module] = await db.select().from(studyModules).where(eq(studyModules.id, id));
    return module || undefined;
  }
}

export const storage = new DatabaseStorage();
