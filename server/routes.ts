import type { Express } from "express";
import { createServer, type Server } from "http";
import { analyzeWorkoutForm } from "./gemini";
import { z } from "zod";

const analyzeRequestSchema = z.object({
  image: z.string().min(1, "Image is required"),
  apiKey: z.string().optional(),
});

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

      const { image, apiKey } = parsed.data;
      
      // Use provided API key or fall back to environment variable
      const result = await analyzeWorkoutForm(image, apiKey);
      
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

  return httpServer;
}
