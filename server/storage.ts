import { 
  users, 
  studyModules, 
  type User, 
  type UpsertUser, 
  type StudyModule, 
  type InsertStudyModule 
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// Reference: Replit Auth integration blueprint
export interface IStorage {
  // User operations for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserProfile(id: string, profile: Partial<User>): Promise<void>;
  
  // Study module operations
  createStudyModule(module: InsertStudyModule): Promise<StudyModule>;
  getStudyModule(id: string): Promise<StudyModule | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserProfile(id: string, profile: Partial<User>): Promise<void> {
    await db
      .update(users)
      .set({
        ...profile,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id));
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
