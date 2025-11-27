import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface UserInfoModalProps {
  isOpen: boolean;
  onSubmit: (info: { email: string; name: string; fitnessGoal: string; currentExperience: string }) => void;
  onClose?: () => void;
}

const fitnessGoals = [
  { value: 'weight-loss', label: 'Weight Loss' },
  { value: 'muscle-gain', label: 'Muscle Gain' },
  { value: 'improve-form', label: 'Improve Form & Technique' },
  { value: 'general-fitness', label: 'General Fitness' },
  { value: 'injury-recovery', label: 'Injury Recovery' },
];

const experienceLevels = [
  { value: 'beginner', label: 'Beginner (0-1 year)' },
  { value: 'intermediate', label: 'Intermediate (1-3 years)' },
  { value: 'advanced', label: 'Advanced (3+ years)' },
];

export default function UserInfoModal({ isOpen, onSubmit, onClose }: UserInfoModalProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [experience, setExperience] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (!email || !name || !goal || !experience) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all fields.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      // Save to backend
      await fetch('/api/user-info', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name,
          fitnessGoal: goal,
          currentExperience: experience,
        }),
      });

      onSubmit({ email, name, fitnessGoal: goal, currentExperience: experience });
      setEmail('');
      setName('');
      setGoal('');
      setExperience('');
    } catch (error) {
      console.error('Error saving user info:', error);
      toast({
        title: 'Error',
        description: 'Failed to save your information. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setEmail('');
    setName('');
    setGoal('');
    setExperience('');
    if (onClose) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" data-testid="user-info-modal">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          data-testid="button-close-user-info"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
        <DialogHeader>
          <DialogTitle className="text-xl">Quick Info</DialogTitle>
          <DialogDescription>
            Help us tailor your experience by sharing a bit about yourself
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Your Name
            </label>
            <Input
              id="name"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              data-testid="input-name"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email Address
            </label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-testid="input-email"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="goal" className="text-sm font-medium">
              Fitness Goal
            </label>
            <Select value={goal} onValueChange={setGoal}>
              <SelectTrigger data-testid="select-fitness-goal">
                <SelectValue placeholder="Select your goal" />
              </SelectTrigger>
              <SelectContent>
                {fitnessGoals.map((g) => (
                  <SelectItem key={g.value} value={g.value}>
                    {g.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="experience" className="text-sm font-medium">
              Experience Level
            </label>
            <Select value={experience} onValueChange={setExperience}>
              <SelectTrigger data-testid="select-experience">
                <SelectValue placeholder="Select your level" />
              </SelectTrigger>
              <SelectContent>
                {experienceLevels.map((e) => (
                  <SelectItem key={e.value} value={e.value}>
                    {e.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full"
            data-testid="button-continue"
          >
            {isLoading ? 'Saving...' : 'Continue to Pricing'}
          </Button>
          <Button
            onClick={handleClose}
            variant="outline"
            className="w-full"
            data-testid="button-skip-user-info"
          >
            Skip for Now
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
