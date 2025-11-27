import RecommendationCard from '../RecommendationCard';

export default function RecommendationCardExample() {
  return (
    <div className="max-w-md space-y-4 p-4">
      <RecommendationCard 
        text="Good grip width on the barbell" 
        type="good" 
        index={0}
      />
      <RecommendationCard 
        text="Lower back is slightly rounded - maintain neutral spine" 
        type="bad" 
        index={0}
      />
    </div>
  );
}
