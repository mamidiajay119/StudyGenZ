import {
  users,
  studyModules,
  type User,
  type UpsertUser,
  type StudyModule,
  type InsertStudyModule,
} from "@shared/schema";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";
import { getSupabaseAdmin } from "./supabase";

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

// Database-backed storage (lazy loads DB to avoid crashing without DATABASE_URL)
export class DatabaseStorage implements IStorage {
  private async getDb() {
    const mod = await import("./db");
    return mod.db;
  }

  async getUser(id: string): Promise<User | undefined> {
    const db = await this.getDb();
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const db = await this.getDb();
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
    const db = await this.getDb();
    await db
      .update(users)
      .set({
        ...profile,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id));
  }

  async createStudyModule(insertModule: InsertStudyModule): Promise<StudyModule> {
    const db = await this.getDb();
    const [module] = await db
      .insert(studyModules)
      .values(insertModule)
      .returning();
    return module;
  }

  async getStudyModule(id: string): Promise<StudyModule | undefined> {
    const db = await this.getDb();
    const [module] = await db.select().from(studyModules).where(eq(studyModules.id, id));
    return module || undefined;
  }
}

class SupabaseStorage implements IStorage {
  private sb = getSupabaseAdmin();

  async getUser(id: string): Promise<User | undefined> {
    const { data, error } = await this.sb
      .from("users")
      .select("*")
      .eq("id", id)
      .limit(1)
      .single();
    if (error) return undefined;
    return this.normalizeUser(data);
  }

  async upsertUser(user: UpsertUser): Promise<User> {
    const { data, error } = await this.sb
      .from("users")
      .upsert(this.toDbUser(user), { onConflict: "id" })
      .select("*")
      .single();
    if (error) throw error;
    return this.normalizeUser(data);
  }

  async updateUserProfile(id: string, profile: Partial<User>): Promise<void> {
    const payload: any = {};
    if (profile.email !== undefined) payload.email = profile.email;
    if (profile.firstName !== undefined) payload.first_name = profile.firstName;
    if (profile.lastName !== undefined) payload.last_name = profile.lastName;
    if (profile.profileImageUrl !== undefined) payload.profile_image_url = profile.profileImageUrl;
    if (profile.grade !== undefined) payload.grade = profile.grade as any;
    if (profile.defaultCurriculum !== undefined) payload.default_curriculum = profile.defaultCurriculum as any;
    if (profile.profileCompleted !== undefined) payload.profile_completed = profile.profileCompleted as any;
    payload.updated_at = new Date().toISOString();

    const { error } = await this.sb.from("users").update(payload).eq("id", id);
    if (error) throw error;
  }

  async createStudyModule(insertModule: InsertStudyModule): Promise<StudyModule> {
    const body: any = {
      user_id: (insertModule as any).userId ?? null,
      grade: insertModule.grade,
      subject: insertModule.subject,
      topic: insertModule.topic,
      curriculum: insertModule.curriculum ?? null,
      generation_type: insertModule.generationType,
      content: insertModule.content as any,
      is_saved: (insertModule as any).isSaved ?? false,
    };

    const { data, error } = await this.sb
      .from("study_modules")
      .insert(body)
      .select("*")
      .single();
    if (error) throw error;
    return this.normalizeModule(data);
  }

  async getStudyModule(id: string): Promise<StudyModule | undefined> {
    const { data, error } = await this.sb
      .from("study_modules")
      .select("*")
      .eq("id", id)
      .limit(1)
      .single();
    if (error) return undefined;
    return this.normalizeModule(data);
  }

  private normalizeUser(row: any): User {
    return {
      id: row.id,
      email: row.email ?? null,
      firstName: row.first_name ?? null,
      lastName: row.last_name ?? null,
      profileImageUrl: row.profile_image_url ?? null,
      grade: row.grade ?? null,
      defaultCurriculum: row.default_curriculum ?? null,
      profileCompleted: row.profile_completed ?? false,
      createdAt: row.created_at ? new Date(row.created_at) : new Date(),
      updatedAt: row.updated_at ? new Date(row.updated_at) : new Date(),
    } as User;
  }

  private normalizeModule(row: any): StudyModule {
    return {
      id: row.id,
      userId: row.user_id ?? null,
      grade: row.grade,
      subject: row.subject,
      topic: row.topic,
      curriculum: row.curriculum ?? null,
      generationType: row.generation_type,
      content: row.content,
      isSaved: row.is_saved ?? false,
      createdAt: row.created_at ? new Date(row.created_at) : new Date(),
    } as StudyModule;
  }

  private toDbUser(user: UpsertUser): any {
    return {
      id: user.id,
      email: user.email ?? null,
      first_name: (user as any).firstName ?? null,
      last_name: (user as any).lastName ?? null,
      profile_image_url: (user as any).profileImageUrl ?? null,
      grade: (user as any).grade ?? null,
      default_curriculum: (user as any).defaultCurriculum ?? null,
      profile_completed: (user as any).profileCompleted ?? false,
      updated_at: new Date().toISOString(),
    };
  }
}

// In-memory fallback storage for local development without a database
class MemoryStorage implements IStorage {
  private users = new Map<string, User>();
  private modules = new Map<string, StudyModule>();

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existing = this.users.get(userData.id!);
    const now = new Date();
    const user: User = {
      id: userData.id || randomUUID(),
      email: userData.email ?? null,
      firstName: userData.firstName ?? null,
      lastName: userData.lastName ?? null,
      profileImageUrl: userData.profileImageUrl ?? null,
      grade: (userData as any).grade ?? null,
      defaultCurriculum: (userData as any).defaultCurriculum ?? null,
      profileCompleted: (userData as any).profileCompleted ?? false,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    this.users.set(user.id, user);
    return user;
  }

  async updateUserProfile(id: string, profile: Partial<User>): Promise<void> {
    const existing = this.users.get(id);
    if (!existing) return;
    const updated: User = {
      ...existing,
      ...profile,
      updatedAt: new Date(),
    } as User;
    this.users.set(id, updated);
  }

  async createStudyModule(insertModule: InsertStudyModule): Promise<StudyModule> {
    const id = randomUUID();
    const now = new Date();
    const module: StudyModule = {
      id,
      userId: (insertModule as any).userId ?? null,
      grade: insertModule.grade,
      subject: insertModule.subject,
      topic: insertModule.topic,
      curriculum: insertModule.curriculum ?? null,
      generationType: insertModule.generationType,
      content: insertModule.content as any,
      isSaved: (insertModule as any).isSaved ?? false,
      createdAt: now,
    } as StudyModule;
    this.modules.set(id, module);
    return module;
  }

  async getStudyModule(id: string): Promise<StudyModule | undefined> {
    return this.modules.get(id);
  }
}

export const storage: IStorage = process.env.DATABASE_URL
  ? new DatabaseStorage()
  : process.env.SUPABASE_URL
  ? new SupabaseStorage()
  : new MemoryStorage();
