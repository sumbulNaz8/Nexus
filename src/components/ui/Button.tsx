import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'link' | 'success' | 'warning' | 'error';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  // Size styles
  const sizeStyles = {
    xs: 'text-xs px-3 py-1.5',
    sm: 'text-sm px-3 py-1.5',
    md: 'text-base px-4 py-2',
    lg: 'text-lg px-5 py-2.5',
    xl: 'text-xl px-6 py-3',
  };

  // Variant styles
  const variantStyles = {
    primary: 'bg-gradient-to-r from-amber-500 to-amber-400 text-[#0B3D2E] hover:from-amber-400 hover:to-amber-300 border border-transparent hover:shadow-lg hover:shadow-amber-500/30 hover:scale-[1.02]',
    secondary: 'bg-white text-[#2F8F6B] border border-[#2F8F6B] hover:bg-[#2F8F6B] hover:text-white hover:border-[#2F8F6B] hover:shadow-lg hover:shadow-green-500/20 hover:scale-[1.02]',
    accent: 'bg-gradient-to-r from-amber-500 to-amber-400 text-[#0B3D2E] hover:from-amber-400 hover:to-amber-300 border border-transparent hover:shadow-lg hover:shadow-amber-500/30 hover:scale-[1.02]',
    outline: 'bg-transparent text-[#2F8F6B] border border-[#2F8F6B] hover:bg-[#2F8F6B] hover:text-white hover:shadow-lg hover:shadow-green-500/20 hover:scale-[1.02]',
    ghost: 'bg-transparent text-[#2F8F6B] hover:bg-amber-50/50 border border-transparent hover:shadow-md hover:shadow-amber-500/10 hover:scale-[1.02]',
    link: 'bg-transparent text-[#2F8F6B] hover:text-[#D4AF37] underline p-0 hover:scale-[1.02]',
    success: 'bg-green-600 text-white hover:bg-green-700 border border-green-600 hover:shadow-lg hover:shadow-green-500/30 hover:scale-[1.02]',
    warning: 'bg-amber-500 text-[#0B3D2E] hover:bg-amber-400 border border-amber-500 hover:shadow-lg hover:shadow-amber-500/30 hover:scale-[1.02]',
    error: 'bg-red-600 text-white hover:bg-red-700 border border-red-600 hover:shadow-lg hover:shadow-red-500/30 hover:scale-[1.02]',
  };

  // Base styles
  const baseStyles = 'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  // Loading state
  const loadingClass = isLoading ? 'opacity-75 cursor-not-allowed' : '';

  // Width
  const widthClass = fullWidth ? 'w-full' : '';

  // Disabled state
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : '';

  const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthClass} ${loadingClass} ${disabledClass} ${className}`;

  return (
    <button
      className={combinedClassName}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}

      {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
      {children}
      {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
    </button>
  );
};