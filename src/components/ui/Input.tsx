import React, { forwardRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  fullWidth?: boolean;
  variant?: 'default' | 'filled' | 'outlined';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  startAdornment,
  endAdornment,
  fullWidth = false,
  variant = 'default',
  className = '',
  ...props
}, ref) => {

  const widthClass = fullWidth ? 'w-full' : '';

  // Variant styles
  const variantStyles = {
    default: `border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white text-[#2E2E2E] placeholder-gray-400`,
    filled: `border-0 bg-gray-50 rounded-lg focus:ring-2 focus:ring-amber-500 focus:bg-white text-[#2E2E2E] placeholder-gray-400`,
    outlined: `border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white text-[#2E2E2E] placeholder-gray-400`
  };

  const errorClass = error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : '';
  const inputBaseClass = `block w-full text-base px-3 py-2 transition duration-200 ${variantStyles[variant]} ${errorClass}`;
  const adornmentClass = startAdornment ? 'pl-10' : 'pl-3';
  const endAdornmentClass = endAdornment ? 'pr-10' : 'pr-3';

  return (
    <div className={`${widthClass} ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-[#2E2E2E] mb-1">
          {label}
        </label>
      )}

      <div className="relative">
        {startAdornment && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#2F8F6B]">
            {startAdornment}
          </div>
        )}

        <input
          ref={ref}
          className={`${inputBaseClass} ${adornmentClass} ${endAdornmentClass}`}
          {...props}
        />

        {endAdornment && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[#2F8F6B]">
            {endAdornment}
          </div>
        )}
      </div>

      {(error || helperText) && (
        <p className={`mt-1 text-sm ${error ? 'text-red-500' : 'text-gray-500'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';