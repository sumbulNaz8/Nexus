import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface MultiStepLoginProps {
  onLoginSuccess: (role: 'investor' | 'entrepreneur') => void;
}

export const MultiStepLogin: React.FC<MultiStepLoginProps> = ({ onLoginSuccess }) => {
  const [step, setStep] = useState<number>(1);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
  const [role, setRole] = useState<'investor' | 'entrepreneur'>('investor');
  const [error, setError] = useState<string>('');

  const handleContinue = () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    // For demo purposes, we'll just move to the next step
    setError('');
    setStep(2);
  };

  const handleVerify = () => {
    // Mock OTP verification - hardcoded value is 123456
    if (otp === '123456') {
      setError('');
      onLoginSuccess(role);
    } else {
      setError('Invalid OTP. Please try again. (Hint: Use 123456)');
    }
  };

  const handleRoleChange = (selectedRole: 'investor' | 'entrepreneur') => {
    setRole(selectedRole);
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`flex flex-col items-center ${step === 1 ? 'text-[#2F8F6B]' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 1 ? 'bg-[#2F8F6B] text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              1
            </div>
            <span className="text-xs mt-1 text-[#2E2E2E]">Credentials</span>
          </div>
          <div className="flex-1 h-0.5 bg-gray-300 mx-2"></div>
          <div className={`flex flex-col items-center ${step === 2 ? 'text-[#2F8F6B]' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 2 ? 'bg-[#2F8F6B] text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              2
            </div>
            <span className="text-xs mt-1 text-[#2E2E2E]">Verification</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm border border-red-200">
          {error}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#2E2E2E] mb-1">
              Email
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[#2E2E2E] mb-1">
              Password
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full"
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-[#2E2E2E] mb-2">
              Select Role
            </label>
            <div className="flex space-x-4">
              <button
                type="button"
                className={`flex-1 py-2 px-4 rounded-md border ${
                  role === 'investor'
                    ? 'border-[#2F8F6B] bg-amber-50 text-[#2F8F6B]'
                    : 'border-gray-300 text-[#2E2E2E]'
                }`}
                onClick={() => handleRoleChange('investor')}
              >
                Investor
              </button>
              <button
                type="button"
                className={`flex-1 py-2 px-4 rounded-md border ${
                  role === 'entrepreneur'
                    ? 'border-[#2F8F6B] bg-amber-50 text-[#2F8F6B]'
                    : 'border-gray-300 text-[#2E2E2E]'
                }`}
                onClick={() => handleRoleChange('entrepreneur')}
              >
                Entrepreneur
              </button>
            </div>
          </div>

          <Button
            variant="primary"
            className="w-full mt-6"
            onClick={handleContinue}
          >
            Continue
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div>
            <label htmlFor="otp" className="block text-sm font-medium text-[#2E2E2E] mb-1">
              Verification Code
            </label>
            <Input
              id="otp"
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit code"
              maxLength={6}
              className="w-full"
            />
            <p className="mt-1 text-xs text-[#5A5A5A]">
              Enter the code sent to your email (Hint: Use 123456 for demo)
            </p>
          </div>

          <div className="flex space-x-3 mt-6">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setStep(1)}
            >
              Back
            </Button>
            <Button
              variant="primary"
              className="flex-1"
              onClick={handleVerify}
            >
              Verify
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};