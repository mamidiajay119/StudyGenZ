import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Target, Award, Users } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">About StudyGen</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Empowering students with comprehensive, AI-generated study materials and practice questions
          </p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                StudyGen was created to make quality educational content accessible to all students 
                in grades 7-10. We believe every student deserves comprehensive study materials that 
                help them understand concepts deeply and prepare effectively for exams.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-6 w-6 text-chart-2" />
                What We Offer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Complete study modules with detailed explanations and real-world examples</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>80-150 practice questions covering all difficulty levels</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Curriculum-aligned content for CBSE, ICSE, IGCSE, IB, and US Common Core</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Mnemonics, fun facts, and quick recaps to aid memory retention</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-6 w-6 text-chart-3" />
                Our Approach
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                We use advanced AI technology to generate educational content that follows proven 
                pedagogical principles. Our materials incorporate Bloom's Taxonomy, dual coding theory, 
                and spaced repetition techniques to enhance learning outcomes and exam readiness.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6 text-chart-4" />
                Who We Serve
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                StudyGen is designed for middle and high school students (ages 11-16) studying 
                Science, Mathematics, and Social Studies. Whether you're preparing for exams, 
                reviewing concepts, or exploring new topics, our platform provides the comprehensive 
                resources you need to succeed.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
