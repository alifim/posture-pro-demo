import { useState } from "react";
import { Dumbbell, FileText, Star, Send } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ScoreCircle from "./ScoreCircle";
import RecommendationCard from "./RecommendationCard";
import type { AnalysisResult as AnalysisResultType } from "@/lib/types";

interface AnalysisResultProps {
  result: AnalysisResultType;
  imageUrl: string;
}

export default function AnalysisResult({
  result,
  imageUrl,
}: AnalysisResultProps) {
  // State for the rating system
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleRating = (value: number) => {
    setRating(value);
    // Here you would typically send the rating to your backend
    console.log(`User rated the analysis: ${value}/5`);

    // Simulate a brief delay before showing "Thank you"
    setTimeout(() => setIsSubmitted(true), 300);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8" data-testid="analysis-result">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-muted-foreground">
            Your Photo
          </h2>
          <div className="overflow-hidden rounded-lg border border-border bg-card shadow-lg">
            <img
              src={imageUrl}
              alt="Analyzed workout"
              className="h-auto max-h-[600px] w-full object-contain"
              data-testid="img-analysis"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col items-center rounded-lg border border-border bg-card p-8">
            <ScoreCircle score={result.score} />
            <div className="mt-4 flex items-center gap-2">
              <Dumbbell className="h-5 w-5 text-primary" />
              <h3
                className="text-xl font-semibold"
                data-testid="text-exercise-name"
              >
                {result.exerciseName}
              </h3>
            </div>
          </div>

          {result.goodPoints.length > 0 && (
            <div className="space-y-3">
              <h4 className="flex items-center gap-2 font-semibold text-primary">
                What You're Doing Right
              </h4>
              <div className="space-y-2">
                {result.goodPoints.map((point, i) => (
                  <RecommendationCard
                    key={i}
                    text={point}
                    type="good"
                    index={i}
                  />
                ))}
              </div>
            </div>
          )}

          {result.badPoints.length > 0 && (
            <div className="space-y-3">
              <h4 className="flex items-center gap-2 font-semibold text-red-500">
                Areas to Improve
              </h4>
              <div className="space-y-2">
                {result.badPoints.map((point, i) => (
                  <RecommendationCard
                    key={i}
                    text={point}
                    type="bad"
                    index={i}
                  />
                ))}
              </div>
            </div>
          )}

          <Card className="border-primary/20 bg-primary/5">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="h-4 w-4 text-primary" />
                Correction Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p
                className="text-sm leading-relaxed text-muted-foreground"
                data-testid="text-summary"
              >
                {result.correctionSummary}
              </p>
            </CardContent>
          </Card>

          {/* --- NEW RATING SECTION --- */}
          <div className="mt-8 border-t border-border pt-8">
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-base">
                  Was this analysis helpful?
                </CardTitle>
                <CardDescription>
                  Rate the quality of the AI feedback
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center space-y-2 animate-in fade-in duration-300">
                    <div className="rounded-full bg-green-100 p-2 text-green-600 dark:bg-green-900/30">
                      <Send className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-medium text-green-600">
                      Thanks for your feedback!
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="group p-1 transition-transform hover:scale-110 focus:outline-none"
                          onClick={() => handleRating(star)}
                          onMouseEnter={() => setHover(star)}
                          onMouseLeave={() => setHover(0)}
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star
                            className={`h-8 w-8 transition-colors duration-200 ${
                              star <= (hover || rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "fill-transparent text-muted-foreground/30 group-hover:text-yellow-200"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {hover === 0
                        ? "Select a star rating"
                        : hover === 1
                          ? "Not helpful"
                          : hover === 5
                            ? "Very helpful"
                            : `${hover} stars`}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          {/* --- END RATING SECTION --- */}
        </div>
      </div>
    </div>
  );
}
