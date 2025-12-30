import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface WalkthroughStep {
  id: string;
  title: string;
  content: string;
  target: string;
  position?: 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

interface WalkthroughProps {
  steps: WalkthroughStep[];
  onComplete?: () => void;
}

export const Walkthrough: React.FC<WalkthroughProps> = ({ steps, onComplete }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  useEffect(() => {
    if (isVisible && steps.length > 0) {
      // Scroll to the target element
      const targetElement = document.querySelector(steps[currentStep].target) as HTMLElement;
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [currentStep, isVisible, steps]);

  const startWalkthrough = () => {
    setIsVisible(true);
    setCurrentStep(0);
    setIsCompleted(false);
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      finishWalkthrough();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const skipWalkthrough = () => {
    setIsVisible(false);
    setIsCompleted(true);
    if (onComplete) onComplete();
  };

  const finishWalkthrough = () => {
    setIsVisible(false);
    setIsCompleted(true);
    if (onComplete) onComplete();
  };

  if (!isVisible) {
    return (
      <Button 
        variant="primary" 
        onClick={startWalkthrough}
        className="fixed bottom-4 right-4 z-50"
      >
        Start Tour
      </Button>
    );
  }

  const currentStepData = steps[currentStep];
  const targetElement = document.querySelector(currentStepData.target) as HTMLElement;

  // Calculate position for the tooltip
  let tooltipStyle: React.CSSProperties = { position: 'fixed', zIndex: 9999 };
  
  if (targetElement) {
    const rect = targetElement.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

    switch (currentStepData.position) {
      case 'top':
        tooltipStyle = {
          ...tooltipStyle,
          top: `${rect.top + scrollTop - 10}px`,
          left: `${rect.left + scrollLeft + rect.width / 2}px`,
          transform: 'translateX(-50%)',
        };
        break;
      case 'bottom':
        tooltipStyle = {
          ...tooltipStyle,
          top: `${rect.bottom + scrollTop + 10}px`,
          left: `${rect.left + scrollLeft + rect.width / 2}px`,
          transform: 'translateX(-50%)',
        };
        break;
      case 'left':
        tooltipStyle = {
          ...tooltipStyle,
          top: `${rect.top + scrollTop + rect.height / 2}px`,
          left: `${rect.left + scrollLeft - 10}px`,
          transform: 'translateY(-50%)',
        };
        break;
      case 'right':
        tooltipStyle = {
          ...tooltipStyle,
          top: `${rect.top + scrollTop + rect.height / 2}px`,
          left: `${rect.right + scrollLeft + 10}px`,
          transform: 'translateY(-50%)',
        };
        break;
      case 'top-left':
        tooltipStyle = {
          ...tooltipStyle,
          top: `${rect.top + scrollTop - 10}px`,
          left: `${rect.left + scrollLeft}px`,
        };
        break;
      case 'top-right':
        tooltipStyle = {
          ...tooltipStyle,
          top: `${rect.top + scrollTop - 10}px`,
          left: `${rect.right + scrollLeft}px`,
        };
        break;
      case 'bottom-left':
        tooltipStyle = {
          ...tooltipStyle,
          top: `${rect.bottom + scrollTop + 10}px`,
          left: `${rect.left + scrollLeft}px`,
        };
        break;
      case 'bottom-right':
        tooltipStyle = {
          ...tooltipStyle,
          top: `${rect.bottom + scrollTop + 10}px`,
          left: `${rect.right + scrollLeft}px`,
        };
        break;
      default: // default to 'top'
        tooltipStyle = {
          ...tooltipStyle,
          top: `${rect.top + scrollTop - 10}px`,
          left: `${rect.left + scrollLeft + rect.width / 2}px`,
          transform: 'translateX(-50%)',
        };
    }
  }

  return (
    <div className="fixed inset-0 z-40 bg-black bg-opacity-50 flex items-center justify-center">
      <div 
        className="absolute bg-white rounded-lg shadow-xl p-6 max-w-md"
        style={tooltipStyle}
      >
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900">
            {currentStepData.title}
          </h3>
          <span className="text-sm text-gray-500">
            {currentStep + 1} of {steps.length}
          </span>
        </div>
        <p className="text-gray-600 mb-4">
          {currentStepData.content}
        </p>
        <div className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={currentStep > 0 ? prevStep : skipWalkthrough}
          >
            {currentStep > 0 ? 'Previous' : 'Skip'}
          </Button>
          <div className="flex space-x-2">
            {currentStep < steps.length - 1 ? (
              <Button variant="primary" onClick={nextStep}>
                Next
              </Button>
            ) : (
              <Button variant="success" onClick={finishWalkthrough}>
                Finish
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};