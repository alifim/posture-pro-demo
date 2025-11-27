import { useState } from 'react';
import { Activity, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ApiKeyModal from './ApiKeyModal';

interface NavbarProps {
  apiKey: string;
  onApiKeyChange: (key: string) => void;
}

export default function Navbar({ apiKey, onApiKeyChange }: NavbarProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 h-16 border-b border-border/50 bg-background/80 backdrop-blur-md" data-testid="navbar">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">PosturePro</span>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsModalOpen(true)}
            data-testid="button-api-settings"
            aria-label="API Key Settings"
          >
            <Settings className="h-5 w-5" />
            {apiKey && (
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-primary" />
            )}
          </Button>
        </div>
      </nav>
      
      <ApiKeyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        apiKey={apiKey}
        onApiKeyChange={onApiKeyChange}
      />
    </>
  );
}
