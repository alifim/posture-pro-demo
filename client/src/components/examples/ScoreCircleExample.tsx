import ScoreCircle from '../ScoreCircle';

export default function ScoreCircleExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 p-8">
      <div className="text-center">
        <ScoreCircle score={3} size={150} />
        <p className="mt-2 text-sm text-muted-foreground">Low Score</p>
      </div>
      <div className="text-center">
        <ScoreCircle score={6} size={150} />
        <p className="mt-2 text-sm text-muted-foreground">Medium Score</p>
      </div>
      <div className="text-center">
        <ScoreCircle score={9} size={150} />
        <p className="mt-2 text-sm text-muted-foreground">High Score</p>
      </div>
    </div>
  );
}
