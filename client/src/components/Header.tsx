import { LogOut, User } from "lucide-react";
import { ThemeSwitcher } from "./ui/theme-switcher";
import { Button } from "./ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "next-themes";
import logoLight from "@assets/studygenz-logo-white_1762880515991.png";
import logoDark from "@assets/studygenz-logo-black_1762880515990.png";

export function Header() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const { theme } = useTheme();

  const handleLogout = async () => {
    try {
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
    window.location.href = "/api/login";
  };

  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" data-testid="link-home">
            <div className="hover-elevate rounded-md px-3 py-2 -ml-3 cursor-pointer">
              <img 
                src={theme === 'dark' ? logoDark : logoLight}
                alt="StudyGenZ" 
                className="h-8 w-auto"
                data-testid="img-logo"
              />
            </div>
          </Link>

          <div className="flex items-center gap-3">
            {!isLoading && (
              <>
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
                      <span className="text-sm font-medium hidden sm:inline" data-testid="text-username">
                        {user.firstName || user.email}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleLogout}
                      data-testid="button-header-logout"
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
                      data-testid="button-signin"
                    >
                      <User className="h-4 w-4" />
                      Sign In
                    </Button>
                    <Button
                      variant="default"
                      size="sm"
                      onClick={handleLogin}
                      data-testid="button-register"
                    >
                      Register
                    </Button>
                  </div>
                )}
              </>
            )}
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}
