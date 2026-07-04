import { LogOut, User } from "lucide-react";
import { ThemeSwitcher } from "./ui/theme-switcher";
import { Button } from "./ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { supabase } from "@/lib/supabaseClient";
import { useToast } from "@/hooks/use-toast";
import logoBlack from "@assets/studygenz-logo-black_1762880515990.png";

export function Header() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      await apiRequest("POST", "/api/auth/logout", {});
      window.location.href = "/";
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Logout Failed",
        description: "Please try again.",
      });
    }
  };

  const handleLogin = () => {
    window.location.href = "/auth";
  };

  const handleRegister = () => {
    window.location.href = "/auth?mode=register";
  };

  return (
    <header className="border-b border-white/10 bg-black sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" data-testid="link-home">
            <div className="hover:opacity-80 transition-opacity rounded-md px-3 py-2 -ml-3 cursor-pointer">
              <img 
                src={logoBlack}
                alt="StudyGenZ" 
                className="h-8 w-auto"
                data-testid="img-logo"
              />
            </div>
          </Link>

          <div className="flex items-center gap-3">
            {isAuthenticated && user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8" data-testid="avatar-user">
                    {user.profileImageUrl && (
                      <AvatarImage src={user.profileImageUrl} alt={user.firstName || "User"} />
                    )}
                    <AvatarFallback>
                      {user.firstName?.[0] || user.email?.[0] || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium text-white hidden sm:inline" data-testid="text-username">
                    {user.firstName || user.email}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-white hover:bg-white/10"
                  data-testid="button-header-logout"
                  disabled={isLoading}
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogin}
                  className="text-white hover:bg-white/10"
                  data-testid="button-signin"
                  disabled={isLoading}
                >
                  <User className="h-4 w-4" />
                  Sign In
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRegister}
                  className="bg-white text-black border-white hover:bg-white/90 hover:text-black"
                  data-testid="button-register"
                  disabled={isLoading}
                >
                  Register
                </Button>
              </div>
            )}
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}
