import React from 'react';
import { Badge } from '../ui/Badge';

interface Transaction {
  id: string;
  amount: number;
  sender: string;
  receiver: string;
  status: 'pending' | 'completed' | 'failed';
  date: string;
  type: 'deposit' | 'withdrawal' | 'transfer' | 'funding';
}

interface TransactionTableProps {
  transactions: Transaction[];
}

export const TransactionTable: React.FC<TransactionTableProps> = ({ transactions }) => {
  return (
    <div className="bg-white rounded-xl shadow-soft overflow-hidden border border-gray-200">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-[#2F8F6B] uppercase tracking-wider">
                Amount
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-[#2F8F6B] uppercase tracking-wider">
                Sender
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-[#2F8F6B] uppercase tracking-wider">
                Receiver
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-[#2F8F6B] uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-[#2F8F6B] uppercase tracking-wider">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-amber-50/50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-[#2F8F6B]">
                    ${transaction.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-[#2E2E2E]">{transaction.sender}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-[#2E2E2E]">{transaction.receiver}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge
                    variant={transaction.status === 'completed' ? 'success' :
                            transaction.status === 'pending' ? 'warning' : 'error'}
                  >
                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-[#5A5A5A]">
                  {transaction.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};