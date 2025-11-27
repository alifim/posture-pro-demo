import { CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RecommendationCardProps {
  text: string;
  type: 'good' | 'bad';
  index: number;
}

export default function RecommendationCard({ text, type, index }: RecommendationCardProps) {
  const isGood = type === 'good';
  
  return (
    <div 
      className={cn(
        "flex items-start gap-3 rounded-md border p-4 transition-colors hover-elevate",
        isGood 
          ? "border-primary/20 bg-primary/5" 
          : "border-red-500/20 bg-red-500/5"
      )}
      data-testid={`card-recommendation-${type}-${index}`}
    >
      {isGood ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
      ) : (
        <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
      )}
      <p className={cn(
        "text-sm leading-relaxed",
        isGood ? "text-foreground" : "text-foreground"
      )}>
        {text}
      </p>
    </div>
  );
}
