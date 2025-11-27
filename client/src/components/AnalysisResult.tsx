import { Dumbbell, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ScoreCircle from './ScoreCircle';
import RecommendationCard from './RecommendationCard';
import type { AnalysisResult as AnalysisResultType } from '@/lib/types';

interface AnalysisResultProps {
  result: AnalysisResultType;
  imageUrl: string;
}

export default function AnalysisResult({ result, imageUrl }: AnalysisResultProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8" data-testid="analysis-result">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-muted-foreground">Your Photo</h2>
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
              <h3 className="text-xl font-semibold" data-testid="text-exercise-name">{result.exerciseName}</h3>
            </div>
          </div>
          
          {result.goodPoints.length > 0 && (
            <div className="space-y-3">
              <h4 className="flex items-center gap-2 font-semibold text-primary">
                What You're Doing Right
              </h4>
              <div className="space-y-2">
                {result.goodPoints.map((point, i) => (
                  <RecommendationCard key={i} text={point} type="good" index={i} />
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
                  <RecommendationCard key={i} text={point} type="bad" index={i} />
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
              <p className="text-sm leading-relaxed text-muted-foreground" data-testid="text-summary">
                {result.correctionSummary}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
