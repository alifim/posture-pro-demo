import { useState } from 'react';
import { X, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (feedback: string) => void;
}

const feedbackOptions = [
  { id: 'expensive', label: 'Too expensive' },
  { id: 'no-trust', label: "Don't trust AI analysis yet" },
  { id: 'other-sources', label: 'Prefer other sources for improving workout' },
  { id: 'good-form', label: 'I already have good form' },
];

export default function FeedbackModal({ isOpen, onClose, onSubmit }: FeedbackModalProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleSubmit = () => {
    if (selectedOption) {
      onSubmit(selectedOption);
      setSelectedOption(null);
    }
  };

  const handleClose = () => {
    setSelectedOption(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" data-testid="feedback-modal">
        <DialogHeader>
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <MessageSquare className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="text-center text-xl">
            We'd love to know why you decided not to join
          </DialogTitle>
          <DialogDescription className="text-center">
            Your feedback helps us improve PosturePro
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-3">
          {feedbackOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setSelectedOption(option.id)}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                selectedOption === option.id
                  ? 'border-primary bg-primary/10 text-foreground'
                  : 'border-border bg-card hover:border-primary/50 hover:bg-card/80 text-foreground'
              }`}
              data-testid={`feedback-option-${option.id}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                    selectedOption === option.id
                      ? 'border-primary bg-primary'
                      : 'border-muted-foreground'
                  }`}
                >
                  {selectedOption === option.id && (
                    <div className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
                  )}
                </div>
                <span className="text-sm font-medium">{option.label}</span>
              </div>
            </button>
          ))}
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-col">
          <Button
            onClick={handleSubmit}
            disabled={!selectedOption}
            className="w-full"
            data-testid="button-submit-feedback"
          >
            Submit Feedback
          </Button>
          <Button
            variant="ghost"
            onClick={handleClose}
            className="w-full"
            data-testid="button-skip-feedback"
          >
            Skip
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
