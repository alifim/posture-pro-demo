import type { Express } from "express";
import { createServer, type Server } from "http";
import { analyzeWorkoutForm } from "./gemini";
import { z } from "zod";
import { insertPricingInteractionSchema } from "@shared/schema";

const analyzeRequestSchema = z.object({
  image: z.string().min(1, "Image is required"),
});

const userInfoSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  fitnessGoal: z.string().min(1),
  currentExperience: z.string().min(1),
});

const pricingInteractionSchema = z.object({
  proPlanClicked: z.boolean().optional(),
  feedbackReason: z.string().optional(),
});

// In-memory storage for user interactions
const userInteractions: Array<{
  email: string;
  name: string;
  fitnessGoal: string;
  currentExperience: string;
  proPlanClicked?: boolean;
  feedbackReason?: string;
  timestamp: string;
}> = [];

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // POST /api/analyze - Analyze workout form from image
  app.post("/api/analyze", async (req, res) => {
    try {
      const parsed = analyzeRequestSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ 
          message: parsed.error.errors[0]?.message || "Invalid request",
          code: "VALIDATION_ERROR"
        });
      }

      const { image } = parsed.data;
      
      // Use environment variable API key
      const result = await analyzeWorkoutForm(image);
      
      return res.json(result);
    } catch (error) {
      console.error("Analysis error:", error);
      
      if (error instanceof Error) {
        // Parse error code if present (format: "CODE:message")
        const errorParts = error.message.split(":");
        const hasCode = errorParts.length > 1 && errorParts[0] === errorParts[0].toUpperCase();
        
        if (hasCode) {
          const code = errorParts[0];
          const message = errorParts.slice(1).join(":");
          
          // Map error codes to HTTP status codes
          const statusMap: Record<string, number> = {
            "INVALID_API_KEY": 401,
            "MISSING_API_KEY": 400,
            "QUOTA_EXCEEDED": 429,
            "CONTENT_BLOCKED": 400,
            "VALIDATION_ERROR": 400,
            "SERVER_ERROR": 500,
          };
          
          return res.status(statusMap[code] || 500).json({ 
            message,
            code
          });
        }
        
        // For errors without our custom format, return 500
        return res.status(500).json({ 
          message: error.message,
          code: "SERVER_ERROR"
        });
      }
      
      return res.status(500).json({ 
        message: "Failed to analyze image. Please try again.",
        code: "SERVER_ERROR"
      });
    }
  });

  // POST /api/user-info - Save user information
  app.post("/api/user-info", async (req, res) => {
    try {
      const parsed = userInfoSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ 
          message: parsed.error.errors[0]?.message || "Invalid request",
          code: "VALIDATION_ERROR"
        });
      }

      const { email, name, fitnessGoal, currentExperience } = parsed.data;
      
      // Store in memory
      const interaction = {
        email,
        name,
        fitnessGoal,
        currentExperience,
        timestamp: new Date().toISOString(),
      };
      
      userInteractions.push(interaction);
      console.log("User info saved:", interaction);
      
      return res.json({ success: true });
    } catch (error) {
      console.error("User info error:", error);
      return res.status(500).json({ 
        message: "Failed to save user information",
        code: "SERVER_ERROR"
      });
    }
  });

  // POST /api/pricing-interaction - Log pricing page interactions
  app.post("/api/pricing-interaction", async (req, res) => {
    try {
      const parsed = pricingInteractionSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ 
          message: parsed.error.errors[0]?.message || "Invalid request",
          code: "VALIDATION_ERROR"
        });
      }

      const { proPlanClicked, feedbackReason } = parsed.data;
      
      // Update the latest interaction with pricing action
      if (userInteractions.length > 0) {
        const lastInteraction = userInteractions[userInteractions.length - 1];
        lastInteraction.proPlanClicked = proPlanClicked;
        if (feedbackReason) {
          lastInteraction.feedbackReason = feedbackReason;
        }
      }
      
      console.log("Pricing interaction:", { proPlanClicked, feedbackReason });
      
      return res.json({ success: true });
    } catch (error) {
      console.error("Pricing interaction error:", error);
      return res.status(500).json({ 
        message: "Failed to log interaction",
        code: "SERVER_ERROR"
      });
    }
  });

  // GET /api/export-csv - Export user interactions as CSV
  app.get("/api/export-csv", async (req, res) => {
    try {
      if (userInteractions.length === 0) {
        return res.status(200).json({ message: "No data to export" });
      }

      // Create CSV header
      const headers = ["Email", "Name", "Fitness Goal", "Experience Level", "Pro Plan Clicked", "Feedback Reason", "Timestamp"];
      
      // Create CSV rows
      const rows = userInteractions.map((interaction) => [
        `"${interaction.email.replace(/"/g, '""')}"`,
        `"${interaction.name.replace(/"/g, '""')}"`,
        `"${interaction.fitnessGoal.replace(/"/g, '""')}"`,
        `"${interaction.currentExperience.replace(/"/g, '""')}"`,
        interaction.proPlanClicked !== undefined ? interaction.proPlanClicked : "",
        `"${(interaction.feedbackReason || "").replace(/"/g, '""')}"`,
        interaction.timestamp,
      ]);
      
      // Combine headers and rows
      const csvContent = [
        headers.join(","),
        ...rows.map((row) => row.join(",")),
      ].join("\n");
      
      // Send CSV file
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      res.setHeader("Content-Disposition", "attachment; filename=user-interactions.csv");
      res.send(csvContent);
    } catch (error) {
      console.error("CSV export error:", error);
      return res.status(500).json({ 
        message: "Failed to export CSV",
        code: "SERVER_ERROR"
      });
    }
  });

  return httpServer;
}
