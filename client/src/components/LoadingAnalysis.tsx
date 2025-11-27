import { useEffect, useState } from 'react';
import { Loader2, Brain, Zap, Target } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function LoadingAnalysis() {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  const steps = [
    { icon: Brain, text: "Analyzing posture..." },
    { icon: Target, text: "Detecting key points..." },
    { icon: Zap, text: "Generating feedback..." },
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) return prev;
        return prev + Math.random() * 15;
      });
    }, 500);

    const stepInterval = setInterval(() => {
      setStep(prev => (prev + 1) % steps.length);
    }, 2000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, []);

  const CurrentIcon = steps[step].icon;

  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center px-4" data-testid="loading-analysis">
      <div className="relative mb-8">
        <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <CurrentIcon className="h-10 w-10 text-primary" />
        </div>
      </div>
      
      <h3 className="mb-2 text-xl font-semibold">{steps[step].text}</h3>
      <p className="mb-6 text-sm text-muted-foreground">This usually takes 5-10 seconds</p>
      
      <div className="w-full max-w-md">
        <Progress value={progress} className="h-2" />
        <p className="mt-2 text-center text-sm text-muted-foreground">
          {Math.min(Math.round(progress), 95)}% complete
        </p>
      </div>
    </div>
  );
}
