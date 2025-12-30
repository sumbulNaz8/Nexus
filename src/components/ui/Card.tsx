import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  variant?: 'default' | 'elevated' | 'outlined';
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverable = false,
  variant = 'default',
}) => {
  // Variant styles based on the theme
  const variantStyles = {
    default: 'bg-[#F9FBFA] shadow-soft', // Light card background
    elevated: 'bg-[#FFFFFF] shadow-luxury', // White card background with luxury shadow
    outlined: 'bg-[#F6FBF8] border border-gray-200 shadow-sm', // Very light green with subtle border
  };

  const baseClasses = 'overflow-hidden transition-all duration-300 rounded-2xl';
  const hoverableClass = hoverable ? 'hover:shadow-luxury hover:-translate-y-1 cursor-pointer' : ''; // Luxury lift effect
  const clickableClass = onClick ? 'cursor-pointer' : '';

  return (
    <div
      className={`${baseClasses} ${variantStyles[variant]} ${hoverableClass} ${clickableClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`px-6 py-4 border-b border-gray-200 text-[#2F8F6B] ${className}`}>
      {children}
    </div>
  );
};

interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const CardBody: React.FC<CardBodyProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`p-6 text-[#2E2E2E] ${className}`}>
      {children}
    </div>
  );
};

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const CardFooter: React.FC<CardFooterProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`px-6 py-4 border-t border-gray-200 text-[#2F8F6B] ${className}`}>
      {children}
    </div>
  );
};