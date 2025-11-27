import ErrorDisplay from '../ErrorDisplay';

export default function ErrorDisplayExample() {
  return (
    <div className="p-8">
      <ErrorDisplay 
        title="Invalid API Key"
        message="The API key you provided is invalid. Please check your key and try again."
        onRetry={() => console.log('Retry clicked')}
      />
    </div>
  );
}
