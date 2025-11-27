import { useState } from 'react';
import Navbar from '../Navbar';

export default function NavbarExample() {
  const [apiKey, setApiKey] = useState('');
  
  return (
    <div className="min-h-[100px] bg-background">
      <Navbar apiKey={apiKey} onApiKeyChange={setApiKey} />
    </div>
  );
}
