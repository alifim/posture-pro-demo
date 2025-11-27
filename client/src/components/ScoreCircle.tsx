import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface ScoreCircleProps {
  score: number;
  size?: number;
  strokeWidth?: number;
}

export default function ScoreCircle({ score, size = 200, strokeWidth = 12 }: ScoreCircleProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const progress = (animatedScore / 10) * circumference;
  const offset = circumference - progress;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  const getScoreColor = (s: number) => {
    if (s < 4) return { stroke: 'hsl(0, 84%, 50%)', text: 'text-red-500', glow: 'rgba(239, 68, 68, 0.4)' };
    if (s < 7) return { stroke: 'hsl(45, 93%, 47%)', text: 'text-yellow-500', glow: 'rgba(234, 179, 8, 0.4)' };
    return { stroke: 'hsl(142, 76%, 45%)', text: 'text-primary', glow: 'rgba(34, 197, 94, 0.4)' };
  };

  const colors = getScoreColor(score);

  return (
    <div className="relative inline-flex items-center justify-center" data-testid="score-circle">
      <svg
        width={size}
        height={size}
        className="-rotate-90 transform"
        style={{ filter: `drop-shadow(0 0 20px ${colors.glow})` }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted/30"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      
      <div className="absolute flex flex-col items-center">
        <span className={cn("text-6xl font-bold tabular-nums", colors.text)} data-testid="text-score-value">
          {score}
        </span>
        <span className="text-sm font-medium text-muted-foreground">out of 10</span>
      </div>
    </div>
  );
}
