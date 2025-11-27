import { AlertTriangle, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface ErrorDisplayProps {
  title: string;
  message: string;
  onRetry?: () => void;
}

export default function ErrorDisplay({ title, message, onRetry }: ErrorDisplayProps) {
  return (
    <Card className="mx-auto max-w-md border-destructive/20" data-testid="error-display">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
          <AlertTriangle className="h-6 w-6 text-destructive" />
        </div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-center text-sm text-muted-foreground">{message}</p>
      </CardContent>
      {onRetry && (
        <CardFooter className="justify-center">
          <Button variant="outline" onClick={onRetry} className="gap-2" data-testid="button-retry">
            <RefreshCcw className="h-4 w-4" />
            Try Again
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
