// Reference: Replit Auth integration blueprint
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Brain, Sparkles, CheckCircle2, Zap, Star } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Sparkles className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Educational Content Generator
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            AI-powered study materials and practice questions for grades 7-10 students across multiple curricula
          </p>
          <Button
            size="lg"
            onClick={() => window.location.href = "/api/login"}
            data-testid="button-login"
            className="min-w-48"
          >
            <Sparkles className="h-5 w-5 mr-2" />
            Get Started
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-12">
          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Comprehensive Study Material</CardTitle>
              <CardDescription>
                Get detailed explanations, key terms, real-world examples, and learning aids tailored to your topic
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-full bg-chart-2/10 flex items-center justify-center mb-4">
                <Brain className="h-6 w-6 text-chart-2" />
              </div>
              <CardTitle>Practice Questions</CardTitle>
              <CardDescription>
                80-150 questions across 6 cognitive levels from basic recall to creative thinking
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-full bg-chart-3/10 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-chart-3" />
              </div>
              <CardTitle>Track Your Progress</CardTitle>
              <CardDescription>
                Save your study modules, track quiz attempts, and monitor improvement over time
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl">Key Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Multiple Curricula</h4>
                  <p className="text-sm text-muted-foreground">CBSE, ICSE, State Board, IGCSE, IB, and US Common Core</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Flexible Generation</h4>
                  <p className="text-sm text-muted-foreground">Choose study material only, practice questions only, or both combined</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Age-Appropriate Content</h4>
                  <p className="text-sm text-muted-foreground">Designed specifically for students aged 11-16 years</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">AI-Powered</h4>
                  <p className="text-sm text-muted-foreground">Leverages advanced AI to create high-quality educational content</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground mb-4">
            Login with Google, GitHub, Apple, or email to get started
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.location.href = "/api/login"}
            data-testid="button-login-footer"
          >
            <Star className="h-5 w-5 mr-2" />
            Create Your First Study Module
          </Button>
        </div>
      </div>
    </div>
  );
}
