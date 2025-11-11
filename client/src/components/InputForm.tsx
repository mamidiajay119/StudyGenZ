import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Sparkles, BookOpen, Brain, BookMarked } from "lucide-react";

const formSchema = z.object({
  grade: z.string().min(1, "Please select a grade"),
  subject: z.string().min(1, "Please select a subject"),
  topic: z.string().min(1, "Please enter a topic"),
  curriculum: z.string().optional(),
  generationType: z.enum(["study", "practice", "both"], {
    required_error: "Please select a generation type",
  }),
});

type FormValues = z.infer<typeof formSchema>;

interface InputFormProps {
  onSubmit: (values: FormValues) => void;
  isLoading?: boolean;
}

export function InputForm({ onSubmit, isLoading = false }: InputFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      grade: "",
      subject: "",
      topic: "",
      curriculum: "",
      generationType: "both",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="grade"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Grade</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-grade">
                      <SelectValue placeholder="Select grade" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="7">Grade 7</SelectItem>
                    <SelectItem value="8">Grade 8</SelectItem>
                    <SelectItem value="9">Grade 9</SelectItem>
                    <SelectItem value="10">Grade 10</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Subject</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-subject">
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="science">Science</SelectItem>
                    <SelectItem value="math">Mathematics</SelectItem>
                    <SelectItem value="social">Social Studies</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="topic"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Topic</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Sound, Quadratic Equations, French Revolution"
                  data-testid="input-topic"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="curriculum"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Curriculum (Optional)</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger data-testid="select-curriculum">
                    <SelectValue placeholder="Select curriculum" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="cbse">CBSE</SelectItem>
                  <SelectItem value="icse">ICSE</SelectItem>
                  <SelectItem value="state">State Board</SelectItem>
                  <SelectItem value="igcse">IGCSE</SelectItem>
                  <SelectItem value="ib">IB</SelectItem>
                  <SelectItem value="us">US Common Core</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="generationType"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>What would you like to generate?</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="grid gap-4 sm:grid-cols-3"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="study" id="study" data-testid="radio-study" />
                    <Label
                      htmlFor="study"
                      className="flex flex-col cursor-pointer flex-1 rounded-md border p-4 hover:bg-accent/50 transition-colors"
                    >
                      <span className="flex items-center gap-2 font-medium mb-1">
                        <BookOpen className="h-4 w-4 text-primary" />
                        Study Material
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Concepts, examples & key terms
                      </span>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="practice" id="practice" data-testid="radio-practice" />
                    <Label
                      htmlFor="practice"
                      className="flex flex-col cursor-pointer flex-1 rounded-md border p-4 hover:bg-accent/50 transition-colors"
                    >
                      <span className="flex items-center gap-2 font-medium mb-1">
                        <Brain className="h-4 w-4 text-chart-2" />
                        Practice Questions
                      </span>
                      <span className="text-xs text-muted-foreground">
                        80-150 questions all levels
                      </span>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="both" id="both" data-testid="radio-both" />
                    <Label
                      htmlFor="both"
                      className="flex flex-col cursor-pointer flex-1 rounded-md border p-4 hover:bg-accent/50 transition-colors"
                    >
                      <span className="flex items-center gap-2 font-medium mb-1">
                        <BookMarked className="h-4 w-4 text-chart-3" />
                        Complete Module
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Study material + questions
                      </span>
                    </Label>
                  </div>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-center">
          <Button
            type="submit"
            className="w-full sm:w-auto min-w-56"
            size="lg"
            disabled={isLoading}
            data-testid="button-generate"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            {isLoading ? "Creating Your Module..." : "Create My Study Module"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
