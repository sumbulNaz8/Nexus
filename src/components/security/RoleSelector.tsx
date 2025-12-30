import React from 'react';
import { User, Building } from 'lucide-react';

interface RoleSelectorProps {
  selectedRole: 'investor' | 'entrepreneur' | null;
  onRoleSelect: (role: 'investor' | 'entrepreneur') => void;
}

export const RoleSelector: React.FC<RoleSelectorProps> = ({ selectedRole, onRoleSelect }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-900">Select Your Role</h3>
      <p className="text-sm text-gray-600">Choose the role that best describes you</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          className={`flex flex-col items-center justify-center p-6 border rounded-lg transition-all ${
            selectedRole === 'investor'
              ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
              : 'border-gray-300 hover:border-blue-300'
          }`}
          onClick={() => onRoleSelect('investor')}
        >
          <div className="p-3 bg-blue-100 rounded-full mb-3">
            <Building size={24} className="text-blue-600" />
          </div>
          <h4 className="font-medium text-gray-900 mb-1">Investor</h4>
          <p className="text-sm text-gray-600 text-center">
            Looking to invest in startups and manage your portfolio
          </p>
        </button>
        
        <button
          type="button"
          className={`flex flex-col items-center justify-center p-6 border rounded-lg transition-all ${
            selectedRole === 'entrepreneur'
              ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
              : 'border-gray-300 hover:border-blue-300'
          }`}
          onClick={() => onRoleSelect('entrepreneur')}
        >
          <div className="p-3 bg-green-100 rounded-full mb-3">
            <User size={24} className="text-green-600" />
          </div>
          <h4 className="font-medium text-gray-900 mb-1">Entrepreneur</h4>
          <p className="text-sm text-gray-600 text-center">
            Seeking funding and building your startup
          </p>
        </button>
      </div>
    </div>
  );
};