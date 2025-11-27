import { GoogleGenAI } from "@google/genai";

// Gemini AI service for PosturePro
// Uses the Gemini 2.5 Flash model for fitness form analysis

export interface AnalysisResult {
  exerciseName: string;
  score: number;
  goodPoints: string[];
  badPoints: string[];
  correctionSummary: string;
}

export async function analyzeWorkoutForm(
  base64Image: string,
  apiKey?: string
): Promise<AnalysisResult> {
  const key = apiKey || process.env.GEMINI_API_KEY;
  
  if (!key) {
    throw new Error("MISSING_API_KEY:Gemini API key is required. Please add your API key in settings.");
  }

  // Create a new client instance for each request to avoid key caching issues
  const ai = new GoogleGenAI({ apiKey: key });

  // Extract base64 data and mime type from data URL
  const base64Match = base64Image.match(/^data:([^;]+);base64,(.+)$/);
  let imageData: string;
  let mimeType: string;

  if (base64Match) {
    mimeType = base64Match[1];
    imageData = base64Match[2];
  } else {
    // Assume raw base64 with jpeg
    mimeType = "image/jpeg";
    imageData = base64Image;
  }

  const prompt = `Analyze this fitness photo. Identify the exercise being performed. Detect any posture mistakes. Provide a score out of 10. List specific actionable corrections.

Important rules:
1. If this is NOT a fitness/workout photo, respond with: {"exerciseName": "Not a workout photo", "score": 0, "goodPoints": [], "badPoints": ["This image does not appear to be a workout or exercise photo"], "correctionSummary": "Please upload a photo of yourself performing an exercise for form analysis."}
2. Be specific and actionable in your feedback
3. Focus on form, posture, and safety

Return ONLY valid JSON in this exact format:
{
  "exerciseName": string,
  "score": number (1-10),
  "goodPoints": string[],
  "badPoints": string[],
  "correctionSummary": string
}`;

  const contents = [
    {
      inlineData: {
        data: imageData,
        mimeType: mimeType,
      },
    },
    prompt,
  ];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            exerciseName: { type: "string" },
            score: { type: "number" },
            goodPoints: { type: "array", items: { type: "string" } },
            badPoints: { type: "array", items: { type: "string" } },
            correctionSummary: { type: "string" },
          },
          required: ["exerciseName", "score", "goodPoints", "badPoints", "correctionSummary"],
        },
      },
    });

    // Properly extract text from Gemini response
    let rawText: string | undefined;
    
    // Try the simple .text property first
    if (response.text) {
      rawText = response.text;
    } 
    // Fall back to extracting from candidates
    else if (response.candidates && response.candidates[0]?.content?.parts) {
      const parts = response.candidates[0].content.parts;
      for (const part of parts) {
        if (part.text) {
          rawText = part.text;
          break;
        }
      }
    }

    if (!rawText) {
      console.error("Gemini response structure:", JSON.stringify(response, null, 2));
      throw new Error("Unable to get response from AI. Please try again.");
    }

    let result: AnalysisResult;
    try {
      result = JSON.parse(rawText);
    } catch (parseError) {
      console.error("Failed to parse JSON:", rawText);
      throw new Error("Invalid response format from AI. Please try again.");
    }
    
    // Validate required fields exist
    if (!result.exerciseName || result.score === undefined || 
        !Array.isArray(result.goodPoints) || !Array.isArray(result.badPoints) || 
        !result.correctionSummary) {
      // Return a fallback for incomplete responses
      return {
        exerciseName: result.exerciseName || "Unknown Exercise",
        score: Math.max(0, Math.min(10, Math.round(result.score || 5))),
        goodPoints: result.goodPoints || [],
        badPoints: result.badPoints || ["Unable to fully analyze the image"],
        correctionSummary: result.correctionSummary || "Please try uploading a clearer image of your workout form."
      };
    }
    
    // Validate score is within range
    result.score = Math.max(0, Math.min(10, Math.round(result.score)));
    
    return result;
  } catch (error) {
    console.error("Gemini API error:", error);
    
    if (error instanceof Error) {
      const errorMessage = error.message.toLowerCase();
      
      // Check for API key errors
      if (errorMessage.includes("api_key_invalid") || 
          errorMessage.includes("invalid api key") ||
          errorMessage.includes("401") ||
          errorMessage.includes("unauthorized")) {
        throw new Error("INVALID_API_KEY:Invalid API key. Please check your Gemini API key and try again.");
      }
      
      // Check for quota errors
      if (errorMessage.includes("quota_exceeded") || 
          errorMessage.includes("429") ||
          errorMessage.includes("rate limit")) {
        throw new Error("QUOTA_EXCEEDED:API quota exceeded. Please try again later or use a different API key.");
      }
      
      // Check for content safety errors
      if (errorMessage.includes("safety") || errorMessage.includes("blocked")) {
        throw new Error("CONTENT_BLOCKED:The image was blocked by content safety filters. Please upload a different image.");
      }
      
      // Re-throw our custom errors
      if (error.message.startsWith("INVALID_API_KEY:") || 
          error.message.startsWith("QUOTA_EXCEEDED:") ||
          error.message.startsWith("CONTENT_BLOCKED:") ||
          error.message.includes("Unable to get response") ||
          error.message.includes("Invalid response format")) {
        throw error;
      }
    }
    
    throw new Error("SERVER_ERROR:Failed to analyze image. Please try again.");
  }
}
