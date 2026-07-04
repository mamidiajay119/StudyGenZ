import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { FcGoogle } from "react-icons/fc";

export default function Auth() {
  const { toast } = useToast();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [confirmedBanner, setConfirmedBanner] = useState<string | null>(null);
  const [linkErrorMsg, setLinkErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const m = params.get("mode");
    if (m === "register" || m === "login") {
      setMode(m);
    }

    // Show a helpful banner if returning from email confirmation
    const confirmed = params.get("confirmed");
    const type = params.get("type");
    const tokenHash = params.get("token_hash");
    if (confirmed === "1" || (type === "signup" && tokenHash)) {
      setConfirmedBanner("Email confirmed. Please sign in to continue.");
      setMode("login");
    }

    const errorCode = params.get("error_code");
    const errorDescription = params.get("error_description");
    if (errorCode === "otp_expired") {
      setLinkErrorMsg("Confirmation link is invalid or expired. Enter your email below to resend.");
      setMode("login");
    } else if (errorCode) {
      // Surface other auth errors from query params
      setLinkErrorMsg(errorDescription?.replace(/\+/g, " ") || "Authentication error. Please try again.");
      setMode("login");
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!isSupabaseConfigured) {
        toast({
          variant: "destructive",
          title: "Supabase not configured",
          description: "Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local and restart.",
        });
        return;
      }
      // Basic client-side validation to avoid common Supabase errors
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast({ variant: "destructive", title: "Invalid email", description: "Please enter a valid email address." });
        return;
      }
      if (password.length < 6) {
        toast({ variant: "destructive", title: "Weak password", description: "Password must be at least 6 characters." });
        return;
      }
      if (mode === "register") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth?mode=login&confirmed=1`,
          },
        });
        if (error) throw error;
        if (import.meta.env.DEV) {
          console.info(`[auth] signUp requested for ${email}, redirect=${window.location.origin}/auth?mode=login&confirmed=1`);
        }
        toast({ title: "Check your email", description: "Confirm your email to complete sign up." });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        window.location.href = "/";
      }
    } catch (err: any) {
      const code = err?.code || err?.status || err?.name;
      const msg = err?.message || "Try again";
      // Helpful guidance for common scenarios
      if (msg.toLowerCase().includes("already registered")) {
        toast({ title: "Account exists", description: "This email is already registered. Try signing in instead." });
        setMode("login");
      } else if (msg.toLowerCase().includes("invalid api key") || msg.toLowerCase().includes("invalid project url")) {
        toast({ variant: "destructive", title: "Configuration error", description: "Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY values." });
      } else if (msg.toLowerCase().includes("password") && msg.toLowerCase().includes("characters")) {
        toast({ variant: "destructive", title: "Weak password", description: msg });
      } else {
        toast({ variant: "destructive", title: code ? `Auth error (${code})` : "Auth error", description: msg });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendConfirmation = async () => {
    try {
      if (!isSupabaseConfigured) {
        toast({ variant: "destructive", title: "Supabase not configured", description: "Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local and restart." });
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast({ variant: "destructive", title: "Invalid email", description: "Please enter your email address to resend confirmation." });
        return;
      }
      setLoading(true);
      const { error } = await supabase.auth.resend({
        type: "signup",
        email,
        options: { emailRedirectTo: `${window.location.origin}/auth?mode=login&confirmed=1` },
      } as any);
      if (error) throw error;
      if (import.meta.env.DEV) {
        console.info(`[auth] resend confirmation for ${email}, redirect=${window.location.origin}/auth?mode=login&confirmed=1`);
      }
      toast({ title: "Confirmation email resent", description: "Check your inbox for a new link." });
    } catch (err: any) {
      if (import.meta.env.DEV) {
        console.error(`[auth] resend error`, err);
      }
      toast({ variant: "destructive", title: "Resend failed", description: err?.message || "Try again" });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      if (!isSupabaseConfigured) {
        toast({
          variant: "destructive",
          title: "Supabase not configured",
          description: "Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local and restart.",
        });
        setLoading(false);
        return;
      }
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (error) throw error;
      if (import.meta.env.DEV) {
        console.info(`[auth] Initiated Google OAuth to ${window.location.origin}`);
      }
      // Supabase will redirect; no further action needed here
    } catch (err: any) {
      toast({ variant: "destructive", title: "Google sign-in failed", description: err.message || "Try again" });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/20">
      <Card className="w-full max-w-md mx-4">
        <CardHeader>
          <CardTitle>{mode === "login" ? "Sign In" : "Create Account"}</CardTitle>
          <CardDescription>Use your email and password</CardDescription>
        </CardHeader>
        <CardContent>
          {confirmedBanner && (
            <div className="mb-4 rounded border border-green-300 bg-green-50 text-green-800 p-3 text-sm">
              {confirmedBanner}
            </div>
          )}
          {linkErrorMsg && (
            <div className="mb-4 rounded border border-red-300 bg-red-50 text-red-800 p-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span>{linkErrorMsg}</span>
                <Button variant="outline" size="sm" onClick={handleResendConfirmation} disabled={loading || !isSupabaseConfigured}>
                  Resend confirmation
                </Button>
              </div>
            </div>
          )}
          {!isSupabaseConfigured && (
            <div className="mb-4 rounded border border-yellow-300 bg-yellow-50 text-yellow-800 p-3 text-sm">
              Supabase is not configured for this environment. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env.local`, then restart.
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={!isSupabaseConfigured} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={!isSupabaseConfigured} />
            </div>
            <Button type="submit" disabled={loading || !isSupabaseConfigured} className="w-full">
              {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Sign Up"}
            </Button>
            <div className="flex items-center gap-2 my-2">
              <div className="h-px bg-muted flex-1" />
              <span className="text-xs text-muted-foreground">or</span>
              <div className="h-px bg-muted flex-1" />
            </div>
            <Button type="button" variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={loading || !isSupabaseConfigured}>
              <FcGoogle className="h-5 w-5 mr-2" />
              Continue with Google
            </Button>
            <div className="text-sm text-center text-muted-foreground">
              {mode === "login" ? (
                <button type="button" className="underline" onClick={() => setMode("register")}>Need an account? Register</button>
              ) : (
                <button type="button" className="underline" onClick={() => setMode("login")}>Already have an account? Sign in</button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}