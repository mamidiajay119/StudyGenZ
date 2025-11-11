import { InputForm } from "@/components/InputForm";
import { useLocation } from "wouter";
import { BookOpen, Target, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import heroImage from '@assets/generated_images/Educational_hero_students_studying_a336b640.png';

export default function Home() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth();

  const handleSubmit = (values: any) => {
    // Check if user is authenticated before proceeding
    if (!isAuthenticated) {
      // Save form data to localStorage for after login
      localStorage.setItem('pendingGeneration', JSON.stringify(values));
      toast({
        title: "Authentication Required",
        description: "Please sign in to generate your study module.",
      });
      // Redirect to login
      window.location.href = "/api/login";
      return;
    }

    // User is authenticated - proceed with generation
    sessionStorage.setItem('generationData', JSON.stringify(values));
    setLocation(`/results/generating`);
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
          // Store in sessionStorage and navigate
          toast({
            title: "Generating Your Study Module",
            description: "Please wait while we create your personalized content...",
          });
          sessionStorage.setItem('generationData', JSON.stringify(formData));
          setLocation(`/results/generating`);
        } catch (error) {
          console.error("Failed to parse pending generation data:", error);
          localStorage.removeItem('pendingGeneration');
        }
      }
    }
  }, [isAuthenticated, user]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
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
            <InputForm onSubmit={handleSubmit} isLoading={isLoading} />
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
