import type { AnalysisResult } from './types';

export const mockAnalysisResult: AnalysisResult = {
  exerciseName: "Barbell Deadlift",
  score: 7,
  goodPoints: [
    "Good grip width on the barbell",
    "Feet positioned shoulder-width apart",
    "Core appears engaged throughout the lift"
  ],
  badPoints: [
    "Lower back is slightly rounded - maintain neutral spine",
    "Shoulders are too far forward over the bar",
    "Knees are caving inward slightly"
  ],
  correctionSummary: "Focus on keeping your chest up and driving through your heels. Engage your lats by thinking about bending the bar around your legs. Consider reducing weight to practice proper form."
};
