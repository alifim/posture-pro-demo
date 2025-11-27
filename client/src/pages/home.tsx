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

interface ErrorState {
  title: string;
  message: string;
  code?: string;
}

export default function Home() {
  const [view, setView] = useState<ViewState>('hero');
  const [apiKey, setApiKey] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResultType | null>(null);
  const [errorState, setErrorState] = useState<ErrorState>({ title: '', message: '' });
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
    
    // todo: remove mock functionality - simulate demo analysis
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
      
      // Handle non-JSON responses
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Server returned an unexpected response. Please try again.');
      }
      
      const data = await response.json();
      
      if (!response.ok) {
        // Map error codes to user-friendly messages
        const errorTitles: Record<string, string> = {
          'INVALID_API_KEY': 'Invalid API Key',
          'MISSING_API_KEY': 'API Key Required',
          'QUOTA_EXCEEDED': 'Rate Limit Exceeded',
          'CONTENT_BLOCKED': 'Content Blocked',
          'VALIDATION_ERROR': 'Invalid Request',
          'SERVER_ERROR': 'Analysis Failed',
        };
        
        throw {
          message: data.message || 'Analysis failed',
          code: data.code || 'SERVER_ERROR',
          title: errorTitles[data.code] || 'Analysis Failed'
        };
      }
      
      setAnalysisResult(data);
      setView('result');
    } catch (error) {
      let errorInfo: ErrorState = {
        title: 'Analysis Failed',
        message: 'Something went wrong. Please try again.',
        code: 'UNKNOWN'
      };
      
      if (error && typeof error === 'object') {
        if ('title' in error && 'message' in error) {
          errorInfo = error as ErrorState;
        } else if (error instanceof Error) {
          errorInfo.message = error.message;
        }
      }
      
      setErrorState(errorInfo);
      setView('error');
    }
  }, [selectedImage, apiKey, toast]);

  const handleReset = useCallback(() => {
    setView('hero');
    setSelectedImage(null);
    setAnalysisResult(null);
    setErrorState({ title: '', message: '' });
  }, []);

  const handleRetry = useCallback(() => {
    setView('upload');
    setErrorState({ title: '', message: '' });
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
            title={errorState.title} 
            message={errorState.message}
            onRetry={handleRetry}
          />
        </div>
      )}
    </div>
  );
}
