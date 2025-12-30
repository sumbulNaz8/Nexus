import React from 'react';
import { useWalkthrough } from '../../context/WalkthroughContext';
import { Button } from '../ui/Button';
import { PlayCircle } from 'lucide-react';

export const WalkthroughButton: React.FC = () => {
  const { startWalkthrough, isWalkthroughActive } = useWalkthrough();

  if (isWalkthroughActive) return null;

  return (
    <Button 
      variant="primary" 
      onClick={startWalkthrough}
      className="fixed bottom-4 right-4 z-50 flex items-center"
    >
      <PlayCircle size={18} className="mr-2" />
      Start Tour
    </Button>
  );
};