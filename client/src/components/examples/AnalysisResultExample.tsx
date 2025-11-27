import AnalysisResult from '../AnalysisResult';
import { mockAnalysisResult } from '@/lib/mockData';
import heroImage from '@assets/generated_images/athletic_deadlift_dramatic_lighting.png';

export default function AnalysisResultExample() {
  return (
    <AnalysisResult 
      result={mockAnalysisResult} 
      imageUrl={heroImage}
    />
  );
}
