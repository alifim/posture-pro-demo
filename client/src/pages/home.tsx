import { useState, useRef, useCallback, useEffect } from 'react';
import { ArrowLeft, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ImageUploader from '@/components/ImageUploader';
import LoadingAnalysis from '@/components/LoadingAnalysis';
import AnalysisResult from '@/components/AnalysisResult';
import ErrorDisplay from '@/components/ErrorDisplay';
import { mockAnalysisResult } from '@/lib/mockData';
import type { AnalysisResult as AnalysisResultType } from '@/lib/types';
import heroImage from '@assets/generated_images/athletic_deadlift_dramatic_lighting.png';

type ViewState = 'hero' | 'upload' | 'loading' | 'result' | 'error';

export default function Home() {
  const [view, setView] = useState<ViewState>('hero');
  const [apiKey, setApiKey] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResultType | null>(null);
  const [errorMessage, setErrorMessage] = useState({ title: '', message: '' });
  const uploadSectionRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) setApiKey(savedKey);
  }, []);

  const handleApiKeyChange = useCallback((key: string) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem('gemini_api_key', key);
      toast({ title: 'API Key Saved', description: 'Your API key has been saved locally.' });
    } else {
      localStorage.removeItem('gemini_api_key');
    }
  }, [toast]);

  const handleUploadClick = useCallback(() => {
    setView('upload');
    setTimeout(() => {
      uploadSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  const handleDemoClick = useCallback(() => {
    setView('loading');
    setSelectedImage(heroImage);
    
    setTimeout(() => {
      setAnalysisResult(mockAnalysisResult);
      setView('result');
    }, 3000);
  }, []);

  const handleImageSelect = useCallback((file: File, base64: string) => {
    setSelectedImage(base64);
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!selectedImage) return;
    
    if (!apiKey) {
      toast({
        title: 'API Key Required',
        description: 'Please add your Gemini API key in settings to analyze images.',
        variant: 'destructive',
      });
      return;
    }
    
    setView('loading');
    
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          image: selectedImage,
          apiKey: apiKey 
        }),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Analysis failed');
      }
      
      const result = await response.json();
      setAnalysisResult(result);
      setView('result');
    } catch (error) {
      setErrorMessage({
        title: 'Analysis Failed',
        message: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
      });
      setView('error');
    }
  }, [selectedImage, apiKey, toast]);

  const handleReset = useCallback(() => {
    setView('hero');
    setSelectedImage(null);
    setAnalysisResult(null);
    setErrorMessage({ title: '', message: '' });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar apiKey={apiKey} onApiKeyChange={handleApiKeyChange} />
      
      {view === 'hero' && (
        <HeroSection onUploadClick={handleUploadClick} onDemoClick={handleDemoClick} />
      )}
      
      {view === 'upload' && (
        <div ref={uploadSectionRef} className="mx-auto max-w-3xl px-4 py-12">
          <Button 
            variant="ghost" 
            onClick={handleReset} 
            className="mb-6 gap-2"
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
          
          <h2 className="mb-2 text-3xl font-bold">Upload Your Workout Photo</h2>
          <p className="mb-8 text-muted-foreground">
            Upload a clear photo of yourself performing an exercise for AI analysis.
          </p>
          
          <ImageUploader
            onImageSelect={handleImageSelect}
            selectedImage={selectedImage}
            onClear={() => setSelectedImage(null)}
          />
          
          {selectedImage && (
            <div className="mt-6 flex justify-center">
              <Button size="lg" onClick={handleAnalyze} className="gap-2 px-8" data-testid="button-analyze">
                <Upload className="h-5 w-5" />
                Analyze My Form
              </Button>
            </div>
          )}
        </div>
      )}
      
      {view === 'loading' && <LoadingAnalysis />}
      
      {view === 'result' && analysisResult && selectedImage && (
        <div>
          <div className="mx-auto max-w-7xl px-4 pt-6">
            <Button 
              variant="ghost" 
              onClick={handleReset} 
              className="gap-2"
              data-testid="button-new-analysis"
            >
              <ArrowLeft className="h-4 w-4" />
              New Analysis
            </Button>
          </div>
          <AnalysisResult result={analysisResult} imageUrl={selectedImage} />
        </div>
      )}
      
      {view === 'error' && (
        <div className="flex min-h-[60vh] items-center justify-center px-4">
          <ErrorDisplay 
            title={errorMessage.title} 
            message={errorMessage.message}
            onRetry={() => setView('upload')}
          />
        </div>
      )}
    </div>
  );
}
