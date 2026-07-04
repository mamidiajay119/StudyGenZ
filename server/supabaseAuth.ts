import type { Request, Response, NextFunction } from "express";
import { getSupabase } from "./supabase";

export async function supabaseAuthMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice("Bearer ".length)
      : null;

    if (!token) {
      console.warn(`[auth] Missing bearer token for ${req.method} ${req.path}`);
      return res.status(401).json({ message: "Unauthorized" });
    }

    const supabase = getSupabase();
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      console.warn(`[auth] Token verification failed for ${req.method} ${req.path}: ${error?.message || 'no user'}`);
      return res.status(401).json({ message: "Unauthorized" });
    }

    (req as any).user = {
      id: data.user.id,
      email: data.user.email,
      metadata: data.user.user_metadata,
    };
    console.info(`[auth] Authenticated user ${data.user.id} for ${req.method} ${req.path}`);
    next();
  } catch (err) {
    console.error(`[auth] Middleware error for ${req.method} ${req.path}:`, err);
    res.status(401).json({ message: "Unauthorized" });
  }
}

export const isAuthenticated = supabaseAuthMiddleware;