import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface FundingDealModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (amount: number, dealId: string) => void;
}

export const FundingDealModal: React.FC<FundingDealModalProps> = ({ 
  isOpen, 
  onClose, 
  onSubmit 
}) => {
  const [step, setStep] = useState<number>(1);
  const [amount, setAmount] = useState<string>('');
  const [dealId, setDealId] = useState<string>('deal-1');
  const [error, setError] = useState<string>('');

  const handleNext = () => {
    if (step === 1) {
      const numAmount = parseFloat(amount);
      if (isNaN(numAmount) || numAmount <= 0) {
        setError('Please enter a valid amount');
        return;
      }
      setError('');
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleConfirm = () => {
    const numAmount = parseFloat(amount);
    onSubmit(numAmount, dealId);
    setStep(1);
    setAmount('');
    setDealId('deal-1');
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
    if (error) setError('');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6">
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-medium text-gray-900">
              {step === 1 && 'Enter Funding Amount'}
              {step === 2 && 'Confirm Funding'}
              {step === 3 && 'Funding Status'}
            </h3>
            <div className="flex space-x-1">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`w-2 h-2 rounded-full ${
                    s <= step ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {step === 1 && (
          <div>
            <label htmlFor="funding-amount" className="block text-sm font-medium text-gray-700 mb-1">
              Funding Amount
            </label>
            <Input
              id="funding-amount"
              type="number"
              value={amount}
              onChange={handleAmountChange}
              placeholder="0.00"
              min="0.01"
              step="0.01"
              className="w-full"
            />
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Deal ID:</span>
                <span className="font-medium">{dealId}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Amount:</span>
                <span className="font-medium">${parseFloat(amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="font-medium text-yellow-600">Pending</span>
              </div>
            </div>
            <p className="text-sm text-gray-600">Please confirm the funding details before proceeding.</p>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h4 className="text-lg font-medium text-gray-900 mb-2">Funding Successful!</h4>
            <p className="text-gray-600">
              ${parseFloat(amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} has been successfully funded to deal {dealId}.
            </p>
            <p className="text-sm text-gray-500 mt-2">Status: Completed</p>
          </div>
        )}

        <div className="flex justify-between mt-6">
          {step > 1 && step < 3 && (
            <Button variant="outline" onClick={handleBack}>
              Back
            </Button>
          )}
          {step < 3 ? (
            <div className="ml-auto">
              <Button variant="outline" onClick={onClose} className="mr-2">
                Cancel
              </Button>
              <Button variant="primary" onClick={handleNext}>
                {step === 2 ? 'Confirm Funding' : 'Next'}
              </Button>
            </div>
          ) : (
            <Button variant="primary" onClick={onClose} className="ml-auto">
              Close
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};