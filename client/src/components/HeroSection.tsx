import { Upload, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/athletic_deadlift_dramatic_lighting.png';

interface HeroSectionProps {
  onUploadClick: () => void;
  onDemoClick: () => void;
}

export default function HeroSection({ onUploadClick, onDemoClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-[600px] overflow-hidden" data-testid="hero-section">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      
      <div className="relative mx-auto flex min-h-[600px] max-w-7xl flex-col justify-center px-4 py-20">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            AI-Powered Analysis
          </div>
          
          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            Perfect Your
            <span className="block text-primary">Workout Form</span>
          </h1>
          
          <p className="text-xl text-muted-foreground">
            Upload your workout photo and get instant AI-powered form analysis. 
            Identify posture mistakes and receive actionable corrections to prevent injuries.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Button size="lg" onClick={onUploadClick} className="gap-2 px-8" data-testid="button-upload-hero">
              <Upload className="h-5 w-5" />
              Upload Photo
            </Button>
            <Button size="lg" variant="outline" onClick={onDemoClick} className="gap-2 bg-background/50 backdrop-blur-sm" data-testid="button-demo">
              <Play className="h-5 w-5" />
              Try Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
