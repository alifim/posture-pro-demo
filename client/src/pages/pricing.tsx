import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'wouter';
import { Check, Crown, Zap, BarChart3, Clock, Headphones, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import FeedbackModal from '@/components/FeedbackModal';
import UserInfoModal from '@/components/UserInfoModal';

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
}

export default function Pricing() {
  const [isPro, setIsPro] = useState(() => {
    return localStorage.getItem('posturepro_is_pro') === 'true';
  });
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState<ConfettiPiece[]>([]);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showUserInfoModal, setShowUserInfoModal] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [pendingAction, setPendingAction] = useState<'pro' | 'feedback' | null>(null);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const features = [
    { icon: Zap, text: 'Unlimited AI Analysis' },
    { icon: BarChart3, text: 'Detailed Biomechanics Report' },
    { icon: Clock, text: 'History Tracking' },
    { icon: Headphones, text: 'Priority Support' },
  ];

  const generateConfetti = useCallback(() => {
    const colors = ['#22c55e', '#4ade80', '#86efac', '#bbf7d0', '#dcfce7', '#10b981', '#34d399'];
    const pieces: ConfettiPiece[] = [];
    for (let i = 0; i < 50; i++) {
      pieces.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 2 + Math.random() * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    return pieces;
  }, []);

  const handleUnlockPro = () => {
    setPendingAction('pro');
    setShowUserInfoModal(true);
  };

  const handleNoThanks = () => {
    setPendingAction('feedback');
    setShowUserInfoModal(true);
  };

  const completePro = async () => {
    setIsPro(true);
    localStorage.setItem('posturepro_is_pro', 'true');
    setConfettiPieces(generateConfetti());
    setShowConfetti(true);
    setHasInteracted(true);

    try {
      await fetch('/api/pricing-interaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          proPlanClicked: true,
        }),
      });
    } catch (error) {
      console.error('Error logging pro plan click:', error);
    }

    toast({
      title: 'Welcome to Pro!',
      description: 'You now have access to all premium features.',
    });

    setTimeout(() => {
      setShowConfetti(false);
    }, 4000);
  };

  const handleFeedbackSubmit = async (feedback: string) => {
    console.log('Feedback submitted:', feedback);
    try {
      await fetch('/api/pricing-interaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feedbackReason: feedback,
          proPlanClicked: false,
        }),
      });
    } catch (error) {
      console.error('Error logging feedback:', error);
    }
    setShowFeedbackModal(false);
    toast({
      title: 'Thank you for your feedback!',
      description: 'We appreciate you taking the time to share your thoughts.',
    });
  };

  const handleUserInfoSubmit = async () => {
    setShowUserInfoModal(false);
    setHasInteracted(true);
    
    // Execute pending action after user info is collected
    if (pendingAction === 'pro') {
      await completePro();
    } else if (pendingAction === 'feedback') {
      setShowFeedbackModal(true);
    }
    
    setPendingAction(null);
  };

  const handleUserInfoClose = () => {
    setShowUserInfoModal(false);
    setHasInteracted(true);
    
    // Execute pending action even if user skipped info
    if (pendingAction === 'pro') {
      completePro();
    } else if (pendingAction === 'feedback') {
      setShowFeedbackModal(true);
    }
    
    setPendingAction(null);
  };

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!hasInteracted && !isPro) {
        setShowFeedbackModal(true);
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasInteracted, isPro]);

  return (
    <div className="min-h-screen bg-background">
      <UserInfoModal
        isOpen={showUserInfoModal}
        onSubmit={handleUserInfoSubmit}
        onClose={handleUserInfoClose}
      />

      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {confettiPieces.map((piece) => (
            <div
              key={piece.id}
              className="absolute w-3 h-3 rounded-sm animate-confetti"
              style={{
                left: `${piece.left}%`,
                backgroundColor: piece.color,
                animationDelay: `${piece.delay}s`,
                animationDuration: `${piece.duration}s`,
              }}
            />
          ))}
        </div>
      )}

      <nav className="sticky top-0 z-40 h-16 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center gap-4 px-4">
          <Link href="/">
            <Button variant="ghost" size="sm" data-testid="link-back-home">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to App
            </Button>
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-4 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-6">
            <Crown className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Pro Membership</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Unlock Your Full Potential
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get unlimited AI-powered form analysis and take your workouts to the next level
          </p>
        </div>

        <div className="flex justify-center">
          <Card className="w-full max-w-md relative overflow-visible border-primary/50 bg-gradient-to-b from-card to-background">
            <div className="absolute -inset-px rounded-lg bg-gradient-to-b from-primary/20 to-transparent pointer-events-none" />
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25">
                <Zap className="h-3.5 w-3.5" />
                Most Popular
              </span>
            </div>
            
            <CardHeader className="text-center pt-10">
              <CardTitle className="text-2xl font-bold" data-testid="text-plan-name">Pro Tier</CardTitle>
              <CardDescription className="text-muted-foreground">
                Everything you need for perfect form
              </CardDescription>
              <div className="mt-4">
                <span className="text-5xl font-bold" data-testid="text-price">$20</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3" data-testid={`feature-item-${index}`}>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <feature.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground">{feature.text}</span>
                  <Check className="ml-auto h-5 w-5 text-primary" />
                </div>
              ))}
            </CardContent>
            
            <CardFooter className="flex flex-col gap-3 pt-4">
              {isPro ? (
                <div className="w-full text-center py-3 rounded-lg bg-primary/10 border border-primary/30">
                  <span className="flex items-center justify-center gap-2 font-semibold text-primary">
                    <Crown className="h-5 w-5" />
                    You're a Pro Member!
                  </span>
                </div>
              ) : (
                <>
                  <Button 
                    className="w-full py-6 text-lg font-semibold shadow-lg shadow-primary/25" 
                    onClick={handleUnlockPro}
                    data-testid="button-unlock-pro"
                  >
                    <Zap className="mr-2 h-5 w-5" />
                    Unlock Pro
                  </Button>
                  <button
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline"
                    onClick={handleNoThanks}
                    data-testid="button-no-thanks"
                  >
                    No thanks, I'll stick to free
                  </button>
                </>
              )}
            </CardFooter>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Cancel anytime. No questions asked.
          </p>
        </div>
      </main>

      <FeedbackModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        onSubmit={handleFeedbackSubmit}
      />

      <style>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti-fall linear forwards;
        }
      `}</style>
    </div>
  );
}
