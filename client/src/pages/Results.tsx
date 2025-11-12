import { SectionCard } from "@/components/SectionCard";
import { MCQQuestion } from "@/components/MCQQuestion";
import { QuestionCard } from "@/components/QuestionCard";
import { KeyTermsTable } from "@/components/KeyTermsTable";
import {
  BookOpen,
  List,
  Brain,
  CheckCircle2,
  Lightbulb,
  FileText,
  Sparkles,
  Zap,
  Star,
  Download,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useLocation, useRoute } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { MorphingSquare } from "@/components/ui/morphing-square";
import { useState, useEffect } from "react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Results() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/results/:id");
  const { toast } = useToast();
  const [generationData, setGenerationData] = useState<any>(null);
  
  // Check if we're in generation mode
  const isGenerating = params?.id === "generating";
  
  // Initialize moduleId: null if generating, otherwise use the param
  const [moduleId, setModuleId] = useState<string | null>(
    isGenerating ? null : (params?.id || null)
  );

  // Get generation data from sessionStorage on mount
  useEffect(() => {
    if (isGenerating) {
      const data = sessionStorage.getItem('generationData');
      if (data) {
        try {
          setGenerationData(JSON.parse(data));
        } catch (error) {
          console.error("Failed to parse generation data:", error);
          setLocation("/");
        }
      } else {
        // No generation data, redirect home
        setLocation("/");
      }
    }
  }, [isGenerating, setLocation]);

  // Mutation for generating content
  const generateMutation = useMutation({
    mutationFn: async (values: any) => {
      const response = await apiRequest("POST", "/api/generate", values);
      return response.json();
    },
    onSuccess: (data) => {
      // Clear sessionStorage
      sessionStorage.removeItem('generationData');
      // Update the module ID and URL
      setModuleId(data.data.id);
      window.history.replaceState({}, '', `/results/${data.data.id}`);
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: error.message || "Failed to generate content. Please try again.",
      });
      setLocation("/");
    },
  });

  // Trigger generation when we have generation data
  useEffect(() => {
    if (generationData && !generateMutation.isPending && !moduleId && isGenerating) {
      generateMutation.mutate(generationData);
    }
  }, [generationData, moduleId, generateMutation.isPending, isGenerating]);
  
  const { data, isLoading, error} = useQuery<any>({
    queryKey: [`/api/module/${moduleId}`],
    enabled: !!moduleId && moduleId !== "generating",
  });

  // Show loader during generation or initial load
  if (generateMutation.isPending || isLoading || (isGenerating && !moduleId)) {
    const displayData = generationData || {};
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        {generationData && (
          <div className="bg-card border-b sticky top-16 z-40 backdrop-blur-sm bg-card/95">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="text-xs">Grade {displayData.grade}</Badge>
                    <Badge variant="outline" className="text-xs capitalize">{displayData.subject}</Badge>
                    {displayData.curriculum && <Badge variant="outline" className="text-xs uppercase">{displayData.curriculum}</Badge>}
                  </div>
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold">{displayData.topic}</h1>
                </div>
              </div>
            </div>
          </div>
        )}
        <div className="flex items-center justify-center min-h-[calc(100vh-180px)]" data-testid="loading-state">
          <MorphingSquare 
            message="Generating Content …." 
            messagePlacement="bottom"
          />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-8 max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4">Content Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The requested study module could not be found.
          </p>
          <Button onClick={() => setLocation("/")}>Return Home</Button>
        </Card>
      </div>
    );
  }

  const module = data.data;
  const content = module.content;
  const { grade, subject, topic, curriculum, generationType } = module;
  
  const showStudyMaterial = generationType === "study" || generationType === "both";
  const showPracticeQuestions = generationType === "practice" || generationType === "both";

  const getDefaultPracticeTab = () => {
    if (!content.practiceQuestions) return "recall";
    const categories = ["recall", "understanding", "application", "analysis", "evaluation", "creation"];
    for (const category of categories) {
      if (content.practiceQuestions[category] && content.practiceQuestions[category].length > 0) {
        return category;
      }
    }
    return "recall";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 pb-12">
      <div className="bg-card border-b sticky top-16 z-40 backdrop-blur-sm bg-card/95">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="text-xs">Grade {grade}</Badge>
                <Badge variant="outline" className="text-xs capitalize">{subject}</Badge>
                {curriculum && <Badge variant="outline" className="text-xs uppercase">{curriculum}</Badge>}
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold">{topic}</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLocation("/")}
                data-testid="button-new-topic"
              >
                New Topic
              </Button>
              <Button
                variant="default"
                size="sm"
                data-testid="button-export"
                onClick={() => console.log("Export clicked")}
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl mt-8 space-y-8">
        {showStudyMaterial && content.topicOverview && (
          <SectionCard title="Topic Overview" icon={BookOpen} defaultOpen={true}>
            <div className="space-y-4">
              <p className="text-base leading-relaxed">{content.topicOverview}</p>
            </div>
          </SectionCard>
        )}

        {showStudyMaterial && content.studyMaterial && (
          <SectionCard title="Study Material" icon={FileText} defaultOpen={true}>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Main Idea
                </h3>
                <p className="text-base leading-relaxed bg-muted/50 p-4 rounded-md border">
                  {content.studyMaterial.mainIdea}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Detailed Explanation</h3>
                <div className="prose prose-sm dark:prose-invert max-w-none space-y-3">
                  <p className="text-base leading-relaxed">
                    {content.studyMaterial.detailedExplanation}
                  </p>
                </div>
              </div>

              {content.studyMaterial.realWorldExample && (
                <div className="bg-chart-2/10 border border-chart-2/30 p-4 rounded-md">
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2 text-chart-2">
                    <Zap className="h-4 w-4" />
                    Real-World Example
                  </h4>
                  <p className="text-sm leading-relaxed">{content.studyMaterial.realWorldExample}</p>
                </div>
              )}

              {content.studyMaterial.visualDescription && (
                <div className="bg-primary/5 border border-primary/30 p-4 rounded-md">
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2 text-primary">
                    <Star className="h-4 w-4" />
                    Visual Guide
                  </h4>
                  <p className="text-sm leading-relaxed">{content.studyMaterial.visualDescription}</p>
                </div>
              )}
            </div>
          </SectionCard>
        )}

        {showStudyMaterial && content.keyTerms && content.keyTerms.length > 0 && (
          <SectionCard title="Key Terms & Definitions" icon={List} defaultOpen={true}>
            <KeyTermsTable terms={content.keyTerms} />
          </SectionCard>
        )}

        {showStudyMaterial && content.funLearning && (
          <SectionCard title="Fun Learning Aids" icon={Lightbulb} defaultOpen={true}>
            <div className="grid gap-4 sm:grid-cols-3">
              {content.funLearning.mnemonic && (
                <div className="bg-primary/5 border border-primary/30 p-4 rounded-md">
                  <h4 className="font-semibold text-sm mb-2 text-primary">Mnemonic</h4>
                  <p className="text-sm leading-relaxed">{content.funLearning.mnemonic}</p>
                </div>
              )}

              {content.funLearning.funFact && (
                <div className="bg-chart-3/10 border border-chart-3/30 p-4 rounded-md">
                  <h4 className="font-semibold text-sm mb-2 text-chart-3">Fun Fact</h4>
                  <p className="text-sm leading-relaxed">{content.funLearning.funFact}</p>
                </div>
              )}

              {content.funLearning.analogy && (
                <div className="bg-chart-2/10 border border-chart-2/30 p-4 rounded-md">
                  <h4 className="font-semibold text-sm mb-2 text-chart-2">Analogy</h4>
                  <p className="text-sm leading-relaxed">{content.funLearning.analogy}</p>
                </div>
              )}
            </div>
          </SectionCard>
        )}

        {showPracticeQuestions && content.practiceQuestions && (
          <SectionCard title="Practice Questions" icon={Brain} defaultOpen={true}>
            <Tabs defaultValue={getDefaultPracticeTab()} className="w-full">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
                {content.practiceQuestions.recall && content.practiceQuestions.recall.length > 0 && (
                  <TabsTrigger value="recall">Recall</TabsTrigger>
                )}
                {content.practiceQuestions.understanding && content.practiceQuestions.understanding.length > 0 && (
                  <TabsTrigger value="understanding">Understanding</TabsTrigger>
                )}
                {content.practiceQuestions.application && content.practiceQuestions.application.length > 0 && (
                  <TabsTrigger value="application">Application</TabsTrigger>
                )}
                {content.practiceQuestions.analysis && content.practiceQuestions.analysis.length > 0 && (
                  <TabsTrigger value="analysis">Analysis</TabsTrigger>
                )}
                {content.practiceQuestions.evaluation && content.practiceQuestions.evaluation.length > 0 && (
                  <TabsTrigger value="evaluation">Evaluation</TabsTrigger>
                )}
                {content.practiceQuestions.creation && content.practiceQuestions.creation.length > 0 && (
                  <TabsTrigger value="creation">Creation</TabsTrigger>
                )}
              </TabsList>

              {content.practiceQuestions.recall && content.practiceQuestions.recall.length > 0 && (
                <TabsContent value="recall" className="space-y-4 mt-6">
                  {content.practiceQuestions.recall.map((q: any, idx: number) => (
                    q.type === "mcq" ? (
                      <MCQQuestion
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        options={q.options}
                        correctAnswer={q.correctAnswer}
                        explanation={q.explanation || "No explanation provided"}
                      />
                    ) : (
                      <QuestionCard
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        answer={q.answer || "No answer provided"}
                        type={q.type}
                      />
                    )
                  ))}
                </TabsContent>
              )}

              {content.practiceQuestions.understanding && content.practiceQuestions.understanding.length > 0 && (
                <TabsContent value="understanding" className="space-y-4 mt-6">
                  {content.practiceQuestions.understanding.map((q: any, idx: number) => (
                    q.type === "mcq" ? (
                      <MCQQuestion
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        options={q.options}
                        correctAnswer={q.correctAnswer}
                        explanation={q.explanation || "No explanation provided"}
                      />
                    ) : (
                      <QuestionCard
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        answer={q.answer || "No answer provided"}
                        type={q.type}
                      />
                    )
                  ))}
                </TabsContent>
              )}

              {content.practiceQuestions.application && content.practiceQuestions.application.length > 0 && (
                <TabsContent value="application" className="space-y-4 mt-6">
                  {content.practiceQuestions.application.map((q: any, idx: number) => (
                    q.type === "mcq" ? (
                      <MCQQuestion
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        options={q.options}
                        correctAnswer={q.correctAnswer}
                        explanation={q.explanation || "No explanation provided"}
                      />
                    ) : (
                      <QuestionCard
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        answer={q.answer || "No answer provided"}
                        type={q.type}
                      />
                    )
                  ))}
                </TabsContent>
              )}

              {content.practiceQuestions.analysis && content.practiceQuestions.analysis.length > 0 && (
                <TabsContent value="analysis" className="space-y-4 mt-6">
                  {content.practiceQuestions.analysis.map((q: any, idx: number) => (
                    q.type === "mcq" ? (
                      <MCQQuestion
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        options={q.options}
                        correctAnswer={q.correctAnswer}
                        explanation={q.explanation || "No explanation provided"}
                      />
                    ) : (
                      <QuestionCard
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        answer={q.answer || "No answer provided"}
                        type={q.type}
                      />
                    )
                  ))}
                </TabsContent>
              )}

              {content.practiceQuestions.evaluation && content.practiceQuestions.evaluation.length > 0 && (
                <TabsContent value="evaluation" className="space-y-4 mt-6">
                  {content.practiceQuestions.evaluation.map((q: any, idx: number) => (
                    q.type === "mcq" ? (
                      <MCQQuestion
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        options={q.options}
                        correctAnswer={q.correctAnswer}
                        explanation={q.explanation || "No explanation provided"}
                      />
                    ) : (
                      <QuestionCard
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        answer={q.answer || "No answer provided"}
                        type={q.type}
                      />
                    )
                  ))}
                </TabsContent>
              )}

              {content.practiceQuestions.creation && content.practiceQuestions.creation.length > 0 && (
                <TabsContent value="creation" className="space-y-4 mt-6">
                  {content.practiceQuestions.creation.map((q: any, idx: number) => (
                    q.type === "mcq" ? (
                      <MCQQuestion
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        options={q.options}
                        correctAnswer={q.correctAnswer}
                        explanation={q.explanation || "No explanation provided"}
                      />
                    ) : (
                      <QuestionCard
                        key={idx}
                        questionNumber={idx + 1}
                        question={q.question}
                        answer={q.answer || "No answer provided"}
                        type={q.type}
                      />
                    )
                  ))}
                </TabsContent>
              )}
            </Tabs>
          </SectionCard>
        )}

        {content.assessment && content.assessment.length > 0 && (
          <SectionCard title="Assessment Quiz" icon={Target} defaultOpen={true}>
            <div className="mb-4 p-4 bg-primary/5 border border-primary/20 rounded-md">
              <p className="text-sm text-muted-foreground">
                Test your understanding with this {content.assessment.length}-question quiz covering all key concepts. 
                Select an answer and click "Show Answer" to check your response.
              </p>
            </div>
            <div className="space-y-4">
              {content.assessment.map((q: any, idx: number) => (
                <MCQQuestion
                  key={idx}
                  questionNumber={idx + 1}
                  question={q.question}
                  options={q.options}
                  correctAnswer={q.correctAnswer}
                  explanation={q.explanation || "No explanation provided"}
                />
              ))}
            </div>
          </SectionCard>
        )}

        {showStudyMaterial && content.quickRecap && content.quickRecap.length > 0 && (
          <SectionCard title="Quick Recap" icon={CheckCircle2} defaultOpen={true}>
            <div className="grid gap-3 sm:grid-cols-2">
              {content.quickRecap.map((item: string, idx: number) => (
                <Card key={idx} className="p-4">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm leading-relaxed">{item}</p>
                  </div>
                </Card>
              ))}
            </div>
          </SectionCard>
        )}

        {showStudyMaterial && content.learningPath && (
          <SectionCard title="Learning Path" icon={Star} defaultOpen={false}>
            <div className="grid gap-4 sm:grid-cols-3">
              {content.learningPath.prerequisite && (
                <div className="border rounded-md p-4">
                  <h4 className="font-semibold text-sm mb-2">Before this topic</h4>
                  <p className="text-sm text-muted-foreground">{content.learningPath.prerequisite}</p>
                </div>
              )}

              {content.learningPath.connections && (
                <div className="border rounded-md p-4">
                  <h4 className="font-semibold text-sm mb-2">Connections</h4>
                  <p className="text-sm text-muted-foreground">{content.learningPath.connections}</p>
                </div>
              )}

              {content.learningPath.nextTopic && (
                <div className="border rounded-md p-4">
                  <h4 className="font-semibold text-sm mb-2">What's next</h4>
                  <p className="text-sm text-muted-foreground">{content.learningPath.nextTopic}</p>
                </div>
              )}
            </div>
          </SectionCard>
        )}
      </div>
    </div>
  );
}
