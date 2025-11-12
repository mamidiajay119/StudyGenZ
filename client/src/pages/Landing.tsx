// Reference: Replit Auth integration blueprint
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Brain, Sparkles, CheckCircle2, Zap, Star } from "lucide-react";
import { InputForm } from "@/components/InputForm";
import heroImage from '@assets/generated_images/Educational_hero_students_studying_a336b640.png';

export default function Landing() {
  const handleSubmit = (values: any) => {
    // Save form data to localStorage for post-login generation
    localStorage.setItem('pendingGeneration', JSON.stringify(values));
    // Redirect to login
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 pb-16">
      <div
        className="relative h-[35vh] sm:h-[40vh] bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">
              Generate Complete Study Modules in Seconds
            </h1>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
              Comprehensive learning materials and practice questions designed for students in grades 7-10
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl -mt-12 sm:-mt-16 relative z-10">
        <div className="bg-card border rounded-xl shadow-lg py-4 px-3 sm:py-6 sm:px-4 mb-12">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold mb-2 text-center">
              Start Your Learning Journey
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground text-center mb-6">
              Enter your topic details to generate a complete study module with practice questions
            </p>
            <InputForm onSubmit={handleSubmit} isLoading={false} />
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
              <Brain className="h-6 w-6 text-chart-2" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Multi-Level Practice</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              80-150 questions covering all difficulty levels from recall to creative thinking
            </p>
          </div>

          <div className="text-center p-6 sm:col-span-2 lg:col-span-1">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-chart-3/20 mb-4">
              <Zap className="h-6 w-6 text-chart-3" />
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
