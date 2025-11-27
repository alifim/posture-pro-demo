import { useState } from 'react';
import ImageUploader from '../ImageUploader';

export default function ImageUploaderExample() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  return (
    <div className="p-4">
      <ImageUploader 
        onImageSelect={(file, base64) => {
          console.log('File selected:', file.name);
          setSelectedImage(base64);
        }}
        selectedImage={selectedImage}
        onClear={() => setSelectedImage(null)}
      />
    </div>
  );
}
