import { useState, useCallback, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  onImageSelect: (file: File, base64: string) => void;
  selectedImage: string | null;
  onClear: () => void;
}

export default function ImageUploader({ onImageSelect, selectedImage, onClear }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      console.log('Invalid file type');
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      onImageSelect(file, base64);
    };
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  if (selectedImage) {
    return (
      <div className="relative overflow-hidden rounded-lg border border-border bg-card" data-testid="image-preview">
        <img 
          src={selectedImage} 
          alt="Selected workout" 
          className="h-auto max-h-[500px] w-full object-contain"
        />
        <Button
          variant="secondary"
          size="icon"
          className="absolute right-2 top-2"
          onClick={onClear}
          data-testid="button-clear-image"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex min-h-96 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-all duration-300",
        isDragging 
          ? "border-primary bg-primary/5 shadow-[0_0_30px_rgba(34,197,94,0.15)]" 
          : "border-muted-foreground/25 bg-card hover:border-primary/50 hover:bg-primary/5"
      )}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => fileInputRef.current?.click()}
      data-testid="image-uploader"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileSelect}
        data-testid="input-file"
      />
      
      <div className={cn(
        "mb-4 rounded-full p-4 transition-colors",
        isDragging ? "bg-primary/20" : "bg-muted"
      )}>
        {isDragging ? (
          <ImageIcon className="h-10 w-10 text-primary" />
        ) : (
          <Upload className="h-10 w-10 text-muted-foreground" />
        )}
      </div>
      
      <p className="mb-2 text-lg font-medium">
        {isDragging ? "Drop your image here" : "Drag & drop your workout photo"}
      </p>
      <p className="text-sm text-muted-foreground">
        or click to browse (PNG, JPG up to 10MB)
      </p>
    </div>
  );
}
