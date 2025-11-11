import { InputForm } from "@/components/InputForm";
import { useLocation } from "wouter";
import { Sparkles, BookOpen, Target, Award, LogOut } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useEffect } from "react";
import heroImage from '@assets/generated_images/Educational_hero_students_studying_a336b640.png';

export default function Home() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();

  const generateMutation = useMutation({
    mutationFn: async (values: any) => {
      const response = await apiRequest("POST", "/api/generate", values);
      return response.json();
    },
    onSuccess: (data) => {
      setLocation(`/results/${data.data.id}`);
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: error.message || "Failed to generate content. Please try again.",
      });
    },
  });

  const handleSubmit = (values: any) => {
    generateMutation.mutate(values);
  };

  // Check for pending generation data after login
  useEffect(() => {
    if (isAuthenticated && user) {
      const pendingData = localStorage.getItem('pendingGeneration');
      if (pendingData) {
        try {
          const formData = JSON.parse(pendingData);
          // Clear the pending data immediately
          localStorage.removeItem('pendingGeneration');
          // Auto-submit the form
          toast({
            title: "Generating Your Study Module",
            description: "Please wait while we create your personalized content...",
          });
          generateMutation.mutate(formData);
        } catch (error) {
          console.error("Failed to parse pending generation data:", error);
          localStorage.removeItem('pendingGeneration');
        }
      }
    }
  }, [isAuthenticated, user]);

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" data-testid="icon-logo" />
              <span className="font-serif text-xl font-semibold" data-testid="text-app-name">
                StudyGen
              </span>
            </div>
            
            {user && (
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-3">
                  <Avatar className="h-8 w-8" data-testid="avatar-user">
                    <AvatarImage src={user.profilePictureUrl || undefined} alt={user.name || "User"} />
                    <AvatarFallback>{user.name?.charAt(0) || user.email?.charAt(0) || "U"}</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">
                    <div className="font-medium" data-testid="text-user-name">{user.name || "Student"}</div>
                    <div className="text-muted-foreground text-xs" data-testid="text-user-email">{user.email}</div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  data-testid="button-logout"
                  className="gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>
      <div
        className="relative h-[50vh] sm:h-[60vh] bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Generate Complete Study Modules in Seconds
            </h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Comprehensive learning materials and practice questions designed for students in grades 7-10
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl -mt-16 sm:-mt-20 relative z-10">
        <div className="bg-card border rounded-xl shadow-lg p-6 sm:p-8 mb-12">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-2 text-center">
              Start Your Learning Journey
            </h2>
            <p className="text-muted-foreground text-center mb-8">
              Enter your topic details to generate a complete study module with practice questions
            </p>
            <InputForm onSubmit={handleSubmit} isLoading={generateMutation.isPending} />
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-16">
          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-primary/10 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Comprehensive Content</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Detailed explanations, key terms, examples, and visual descriptions for complete understanding
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-chart-2/20 mb-4">
              <Target className="h-6 w-6 text-chart-2" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Multi-Level Practice</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              80-150 questions covering all difficulty levels from recall to creative thinking
            </p>
          </div>

          <div className="text-center p-6 sm:col-span-2 lg:col-span-1">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-chart-3/20 mb-4">
              <Award className="h-6 w-6 text-chart-3" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Exam Ready</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Aligned with CBSE, ICSE, IGCSE, IB, and US Common Core curricula
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
