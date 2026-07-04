import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { studyModuleRequestSchema, profileCompletionSchema } from "@shared/schema";
import OpenAI from "openai";
import { isAuthenticated } from "./supabaseAuth";
import type { Request, Response, NextFunction } from "express";

const openai: OpenAI | null = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

// Middleware to ensure profile is completed before accessing protected routes
async function requireProfileComplete(req: any, res: Response, next: NextFunction) {
  try {
    const userId = req.user.id;
    const user = await storage.getUser(userId);
    
    if (!user || !user.profileCompleted) {
      return res.status(403).json({
        success: false,
        error: "Profile incomplete",
        message: "Please complete your profile before accessing this feature"
      });
    }
    
    next();
  } catch (error) {
    console.error("Error checking profile completion:", error);
    res.status(500).json({
      success: false,
      error: "Failed to verify profile status"
    });
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup Supabase authentication middleware
  app.use("/api", (req, res, next) => isAuthenticated(req, res, next));

  // Auth endpoint to get current user
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      let user = await storage.getUser(userId);

      // Auto-bootstrap user record on first auth
      if (!user) {
        try {
          user = await storage.upsertUser({ id: userId, email: req.user.email });
        } catch (e) {
          console.warn(`[auth/user] Storage bootstrap failed for ${userId}:`, (e as any)?.message);
          // Graceful fallback: return basic user info from auth without storage
          return res.json({
            success: true,
            data: {
              id: userId,
              email: req.user.email,
              name: req.user.email?.split('@')[0] || 'Student',
              firstName: null,
              lastName: null,
              profilePictureUrl: null,
              grade: null,
              defaultCurriculum: null,
              profileCompleted: false,
            }
          });
        }
      }
      
      // Normalize user data for frontend compatibility
      console.info(`[auth/user] Returning user ${user.id}`);
      res.json({
        success: true,
        data: {
          id: user.id,
          email: user.email,
          name: user.firstName && user.lastName 
            ? `${user.firstName} ${user.lastName}`.trim()
            : user.firstName || user.lastName || user.email?.split('@')[0] || 'Student',
          firstName: user.firstName,
          lastName: user.lastName,
          profilePictureUrl: user.profileImageUrl,
          grade: user.grade,
          defaultCurriculum: user.defaultCurriculum,
          profileCompleted: user.profileCompleted || false,
        }
      });
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ 
        success: false,
        message: "Failed to fetch user" 
      });
    }
  });

  // Profile completion endpoint
  app.post('/api/auth/complete-profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      // Validate request body with Zod schema
      const validatedData = profileCompletionSchema.parse(req.body);

      try {
        await storage.updateUserProfile(userId, {
          grade: validatedData.grade,
          defaultCurriculum: validatedData.defaultCurriculum || null,
          profileCompleted: true,
        });
      } catch (e) {
        console.warn(`[auth/complete-profile] Storage update failed for ${userId}:`, (e as any)?.message);
        // Graceful fallback when storage is unavailable
      }

      res.json({ success: true });
    } catch (error: any) {
      console.error("Error completing profile:", error);
      
      // Return validation errors from Zod
      if (error.name === 'ZodError') {
        return res.status(400).json({
          success: false,
          error: "Validation failed",
          details: error.errors
        });
      }
      
      res.status(500).json({ 
        success: false,
        error: "Failed to complete profile" 
      });
    }
  });

  // Logout endpoint
  app.post('/api/auth/logout', isAuthenticated, async (_req: any, res) => {
    // With Supabase, logout is handled client-side by clearing the session.
    // Backend just returns success.
    res.json({ success: true });
  });

  app.get("/api/module/:id", isAuthenticated, requireProfileComplete, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;
      const module = await storage.getStudyModule(id);
      
      if (!module) {
        return res.status(404).json({ 
          success: false, 
          error: "Module not found" 
        });
      }
      
      // Security: Only allow users to access their own modules
      if (module.userId && module.userId !== userId) {
        return res.status(403).json({ 
          success: false, 
          error: "Access denied" 
        });
      }
      
      res.json({
        success: true,
        data: module,
      });
    } catch (error: any) {
      console.error("Fetch error:", error);
      res.status(400).json({ 
        success: false, 
        error: error.message || "Failed to fetch module" 
      });
    }
  });

  app.post("/api/generate", isAuthenticated, requireProfileComplete, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const validatedData = studyModuleRequestSchema.parse(req.body);
      
      const { grade, subject, topic, curriculum, generationType } = validatedData;
      
      const curriculumText = curriculum ? ` following ${curriculum.toUpperCase()} curriculum` : "";
      
      let systemPrompt = "";
      let userPrompt = "";
      
      if (generationType === "study") {
        systemPrompt = `You are an expert educational content creator for students in grades 7-10. Create comprehensive, engaging study materials${curriculumText}.`;
        
        userPrompt = `Create a complete study module for Grade ${grade} ${subject} on the topic "${topic}". 

Generate the following 6 sections in JSON format:

1. topicOverview: A 2-paragraph engaging introduction that explains what the topic is about and why it matters to students.

2. studyMaterial: An object with:
   - mainIdea: A 2-sentence summary of the core concept
   - detailedExplanation: 3-4 paragraphs with in-depth explanation
   - realWorldExample: A relatable example from daily life
   - visualDescription: Text describing a diagram/visual that would help understand the concept

3. keyTerms: An array of 4-6 key terms, each with:
   - term: The technical term
   - definition: Clear, student-friendly definition
   - example: Concrete example

4. funLearning: An object with:
   - mnemonic: A memorable acronym or phrase to remember key points
   - funFact: An interesting, surprising fact related to the topic
   - analogy: A simple analogy comparing the concept to something familiar

5. quickRecap: An array of 5-7 bullet points summarizing key takeaways

6. learningPath: An object with:
   - prerequisite: What students should know before this topic
   - nextTopic: What topic naturally follows this one
   - connections: How this topic connects to other subjects

Return ONLY valid JSON with these exact 6 keys.`;
      } else if (generationType === "practice") {
        systemPrompt = `You are an expert educational content creator for students in grades 7-10. Create comprehensive practice questions with detailed answers${curriculumText}.`;
        
        userPrompt = `Create a comprehensive practice question set for Grade ${grade} ${subject} on the topic "${topic}".

Generate practice questions in JSON format with TWO objects:

1. practiceQuestions: An object with study questions (for reference only, not graded) containing:
   - recall: Array of 15-20 basic recall questions (mix of mcq, short, fill-in-blank)
   - understanding: Array of 15-20 conceptual questions (mix of short and long)
   - application: Array of 15-20 problem-solving questions (mix of short, long, practical)
   - analysis: Array of 10-15 analytical thinking questions (mostly long)
   - evaluation: Array of 10-15 critical evaluation questions (mostly long)
   - creation: Array of 5-10 creative/project-based questions (practical and long)

2. assessment: Array of 15-20 MCQs ONLY covering ALL concepts from the topic (for graded assessment)

Each question MUST have these fields:
   - question: The question text
   - type: "mcq", "short", "long", "fill-in-blank", or "practical"
   - difficulty: "easy", "medium", or "hard"
   - marks: Point value (1-5)
   
   FOR MCQs ONLY (in both practiceQuestions and assessment):
   - options: Array of 4 option strings
   - correctAnswer: The index number (0-3) of the correct option
   - explanation: 2-3 sentences explaining why the answer is correct (use \\n between sentences for readability)
   
   FOR NON-MCQ types (short, long, fill-in-blank, practical):
   - answer: The complete answer as a string with proper formatting:
     * short: 2-3 sentence answer (separate sentences with \\n)
     * long: detailed answer with 3-5 key points, each on a new line (use \\n between points)
     * fill-in-blank: the word/phrase that fills the blank
     * practical: numbered steps (1. Step\\n2. Step\\n3. Step format)

Return ONLY valid JSON with practiceQuestions and assessment objects.`;
      } else {
        systemPrompt = `You are an expert educational content creator for students in grades 7-10. Create comprehensive study materials with extensive practice questions and detailed answers${curriculumText}.`;
        
        userPrompt = `Create a complete learning module for Grade ${grade} ${subject} on the topic "${topic}". 

Generate the following 8 sections in JSON format:

1. topicOverview: A 2-paragraph engaging introduction that explains what the topic is about and why it matters to students.

2. studyMaterial: An object with:
   - mainIdea: A 2-sentence summary of the core concept
   - detailedExplanation: 3-4 paragraphs with in-depth explanation
   - realWorldExample: A relatable example from daily life
   - visualDescription: Text describing a diagram/visual that would help understand the concept

3. keyTerms: An array of 4-6 key terms, each with:
   - term: The technical term
   - definition: Clear, student-friendly definition
   - example: Concrete example

4. funLearning: An object with:
   - mnemonic: A memorable acronym or phrase to remember key points
   - funFact: An interesting, surprising fact related to the topic
   - analogy: A simple analogy comparing the concept to something familiar

5. quickRecap: An array of 5-7 bullet points summarizing key takeaways

6. learningPath: An object with:
   - prerequisite: What students should know before this topic
   - nextTopic: What topic naturally follows this one
   - connections: How this topic connects to other subjects

7. practiceQuestions: An object with study questions (for reference only, not graded) containing:
   - recall: Array of 15-20 basic recall questions (mix of mcq, short, fill-in-blank)
   - understanding: Array of 15-20 conceptual questions (mix of short and long)
   - application: Array of 15-20 problem-solving questions (mix of short, long, practical)
   - analysis: Array of 10-15 analytical thinking questions (mostly long)
   - evaluation: Array of 10-15 critical evaluation questions (mostly long)
   - creation: Array of 5-10 creative/project-based questions (practical and long)

8. assessment: Array of 15-20 MCQs ONLY covering ALL concepts from the topic (for graded assessment)

Each question MUST have these fields:
   - question: The question text
   - type: "mcq", "short", "long", "fill-in-blank", or "practical"
   - difficulty: "easy", "medium", or "hard"
   - marks: Point value (1-5)
   
   FOR MCQs ONLY (in both practiceQuestions and assessment):
   - options: Array of 4 option strings
   - correctAnswer: The index number (0-3) of the correct option
   - explanation: 2-3 sentences explaining why the answer is correct (use \\n between sentences for readability)
   
   FOR NON-MCQ types (short, long, fill-in-blank, practical):
   - answer: The complete answer as a string with proper formatting:
     * short: 2-3 sentence answer (separate sentences with \\n)
     * long: detailed answer with 3-5 key points, each on a new line (use \\n between points)
     * fill-in-blank: the word/phrase that fills the blank
     * practical: numbered steps (1. Step\\n2. Step\\n3. Step format)

Return ONLY valid JSON with these exact 8 keys.`;
      }

      if (!openai) {
        throw new Error("OpenAI API key not configured. Set `OPENAI_API_KEY` to enable generation.");
      }

      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
      });

      const content = completion.choices[0].message.content;
      if (!content) {
        throw new Error("No content generated");
      }

      const generatedContent = JSON.parse(content);
      
      if ((generationType === "practice" || generationType === "both") && !generatedContent.practiceQuestions) {
        throw new Error("Practice questions were not generated properly");
      }
      
      if ((generationType === "study" || generationType === "both") && !generatedContent.topicOverview) {
        throw new Error("Study material was not generated properly");
      }
      
      let filteredContent = generatedContent;
      
      if (generationType === "study") {
        const { practiceQuestions, ...studyContent } = generatedContent;
        filteredContent = studyContent;
      } else if (generationType === "practice") {
        filteredContent = {
          practiceQuestions: generatedContent.practiceQuestions
        };
      }
      
      const savedModule = await storage.createStudyModule({
        userId,
        grade: validatedData.grade,
        subject: validatedData.subject,
        topic: validatedData.topic,
        curriculum: validatedData.curriculum,
        generationType: validatedData.generationType,
        content: filteredContent,
        isSaved: true,
      });
      
      res.json({
        success: true,
        data: savedModule,
      });
      
    } catch (error: any) {
      console.error("Generation error:", error);
      res.status(400).json({ 
        success: false, 
        error: error.message || "Failed to generate content" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
