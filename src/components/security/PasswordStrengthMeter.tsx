import React, { useState, useEffect } from 'react';

interface PasswordStrengthMeterProps {
  password: string;
}

export const PasswordStrengthMeter: React.FC<PasswordStrengthMeterProps> = ({ password }) => {
  const [strength, setStrength] = useState<'weak' | 'medium' | 'strong'>('weak');
  const [score, setScore] = useState<number>(0);

  useEffect(() => {
    let score = 0;
    const hasMinLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (hasMinLength) score++;
    if (hasUppercase) score++;
    if (hasNumber) score++;
    if (hasSpecialChar) score++;

    if (score <= 1) {
      setStrength('weak');
      setScore(25);
    } else if (score <= 2) {
      setStrength('weak');
      setScore(33);
    } else if (score === 3) {
      setStrength('medium');
      setScore(66);
    } else {
      setStrength('strong');
      setScore(100);
    }
  }, [password]);

  const getStrengthColor = () => {
    switch (strength) {
      case 'weak': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'strong': return 'bg-green-500';
      default: return 'bg-gray-300';
    }
  };

  const getStrengthLabel = () => {
    switch (strength) {
      case 'weak': return 'Weak';
      case 'medium': return 'Medium';
      case 'strong': return 'Strong';
      default: return '';
    }
  };

  return (
    <div className="mt-2">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-gray-700">Password Strength</span>
        <span className={`text-xs font-medium ${
          strength === 'weak' ? 'text-red-600' : 
          strength === 'medium' ? 'text-yellow-600' : 
          'text-green-600'
        }`}>
          {getStrengthLabel()}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor()}`}
          style={{ width: `${score}%` }}
        ></div>
      </div>
      <div className="mt-2 text-xs text-gray-500">
        <ul className="list-disc list-inside">
          <li className={password.length >= 8 ? 'text-green-600' : 'text-gray-500'}>
            Minimum 8 characters
          </li>
          <li className={/[A-Z]/.test(password) ? 'text-green-600' : 'text-gray-500'}>
            At least 1 uppercase letter
          </li>
          <li className={/\d/.test(password) ? 'text-green-600' : 'text-gray-500'}>
            At least 1 number
          </li>
          <li className={/[!@#$%^&*(),.?":{}|<>]/.test(password) ? 'text-green-600' : 'text-gray-500'}>
            At least 1 special character
          </li>
        </ul>
      </div>
    </div>
  );
};