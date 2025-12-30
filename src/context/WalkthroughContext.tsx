import React, { createContext, useContext, useState, ReactNode } from 'react';

interface WalkthroughContextType {
  isWalkthroughActive: boolean;
  startWalkthrough: () => void;
  stopWalkthrough: () => void;
  currentStep: number;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  totalSteps: number;
}

const WalkthroughContext = createContext<WalkthroughContextType | undefined>(undefined);

interface WalkthroughProviderProps {
  children: ReactNode;
  totalSteps: number;
}

export const WalkthroughProvider: React.FC<WalkthroughProviderProps> = ({ children, totalSteps = 5 }) => {
  const [isWalkthroughActive, setIsWalkthroughActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const startWalkthrough = () => {
    setIsWalkthroughActive(true);
    setCurrentStep(0);
  };

  const stopWalkthrough = () => {
    setIsWalkthroughActive(false);
    setCurrentStep(0);
  };

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      stopWalkthrough();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (step: number) => {
    if (step >= 0 && step < totalSteps) {
      setCurrentStep(step);
    }
  };

  const value = {
    isWalkthroughActive,
    startWalkthrough,
    stopWalkthrough,
    currentStep,
    nextStep,
    prevStep,
    goToStep,
    totalSteps
  };

  return (
    <WalkthroughContext.Provider value={value}>
      {children}
    </WalkthroughContext.Provider>
  );
};

export const useWalkthrough = (): WalkthroughContextType => {
  const context = useContext(WalkthroughContext);
  if (context === undefined) {
    throw new Error('useWalkthrough must be used within a WalkthroughProvider');
  }
  return context;
};