import React from 'react';

export type BadgeVariant = 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error' | 'gray' | 'outline';
export type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  rounded?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  rounded = false,
  className = '',
}) => {
  const variantClasses = {
    primary: 'bg-amber-100 text-[#2F8F6B] border border-amber-200',
    secondary: 'bg-slate-100 text-[#2F8F6B] border border-slate-200',
    accent: 'bg-violet-100 text-[#2F8F6B] border border-violet-200',
    success: 'bg-green-100 text-[#2F8F6B] border border-green-200',
    warning: 'bg-amber-100 text-[#2F8F6B] border border-amber-200',
    error: 'bg-red-100 text-red-700 border border-red-200',
    gray: 'bg-gray-100 text-gray-700 border border-gray-200',
    outline: 'border border-[#2F8F6B] text-[#2F8F6B] bg-transparent'
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-0.5',
    lg: 'text-base px-3 py-1',
  };

  const roundedClass = rounded ? 'rounded-full' : 'rounded-lg';

  return (
    <span
      className={`inline-flex items-center font-medium ${variantClasses[variant]} ${sizeClasses[size]} ${roundedClass} ${className}`}
    >
      {children}
    </span>
  );
};