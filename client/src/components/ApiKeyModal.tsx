import { useState, useEffect } from 'react';
import { X, Key, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  onApiKeyChange: (key: string) => void;
}

export default function ApiKeyModal({ isOpen, onClose, apiKey, onApiKeyChange }: ApiKeyModalProps) {
  const [inputValue, setInputValue] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    setInputValue(apiKey);
  }, [apiKey]);

  const handleSave = () => {
    onApiKeyChange(inputValue.trim());
    onClose();
  };

  const handleClear = () => {
    setInputValue('');
    onApiKeyChange('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md border-primary/20 bg-card" data-testid="modal-api-key">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Key className="h-5 w-5 text-primary" />
            API Key Settings
          </DialogTitle>
          <DialogDescription>
            Enter your Google Gemini API key to enable AI-powered form analysis.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 pt-2">
          <div className="relative">
            <Input
              type={showKey ? 'text' : 'password'}
              placeholder="Enter your Gemini API key..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="pr-10 font-mono text-sm"
              data-testid="input-api-key"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2"
              onClick={() => setShowKey(!showKey)}
              data-testid="button-toggle-visibility"
            >
              {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
          
          <p className="text-xs text-muted-foreground">
            Your API key is stored locally in your browser and never sent to our servers.
          </p>
          
          <div className="flex gap-2">
            <Button onClick={handleSave} className="flex-1" data-testid="button-save-api-key">
              Save Key
            </Button>
            {apiKey && (
              <Button variant="outline" onClick={handleClear} data-testid="button-clear-api-key">
                Clear
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
