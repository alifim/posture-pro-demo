export interface AnalysisResult {
  exerciseName: string;
  score: number;
  goodPoints: string[];
  badPoints: string[];
  correctionSummary: string;
}

export interface ApiKeyState {
  key: string;
  isValid: boolean;
}
