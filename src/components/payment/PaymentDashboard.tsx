import React, { useState } from 'react';
import { WalletCard } from './WalletCard';
import { TransactionTable } from './TransactionTable';
import { PaymentModal } from './PaymentModal';
import { FundingDealModal } from './FundingDealModal';
import { Button } from '../ui/Button';
import { Card, CardHeader, CardBody } from '../ui/Card';

interface User {
  id: string;
  name: string;
  walletBalance: number;
}

interface Transaction {
  id: string;
  amount: number;
  sender: string;
  receiver: string;
  status: 'pending' | 'completed' | 'failed';
  date: string;
  type: 'deposit' | 'withdrawal' | 'transfer' | 'funding';
}

const initialUser: User = {
  id: 'user-1',
  name: 'John Doe',
  walletBalance: 5000.00
};

const initialTransactions: Transaction[] = [
  {
    id: 'txn-1',
    amount: 1200.00,
    sender: 'John Doe',
    receiver: 'Jane Smith',
    status: 'completed',
    date: '2024-02-15',
    type: 'transfer'
  },
  {
    id: 'txn-2',
    amount: 500.00,
    sender: 'Investor Inc',
    receiver: 'Startup XYZ',
    status: 'completed',
    date: '2024-02-14',
    type: 'funding'
  },
  {
    id: 'txn-3',
    amount: 250.00,
    sender: 'John Doe',
    receiver: 'Service Provider',
    status: 'pending',
    date: '2024-02-13',
    type: 'transfer'
  },
  {
    id: 'txn-4',
    amount: 1000.00,
    sender: 'External Source',
    receiver: 'John Doe',
    status: 'completed',
    date: '2024-02-12',
    type: 'deposit'
  },
  {
    id: 'txn-5',
    amount: 75.00,
    sender: 'John Doe',
    receiver: 'Online Store',
    status: 'completed',
    date: '2024-02-10',
    type: 'transfer'
  }
];

export const PaymentDashboard: React.FC = () => {
  const [user, setUser] = useState<User>(initialUser);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFundingModalOpen, setIsFundingModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'deposit' | 'withdraw' | 'transfer' | 'fund' | null>(null);
  const [transferRecipient, setTransferRecipient] = useState('');
  const [fundingDeal, setFundingDeal] = useState<{id: string, name: string} | null>(null);

  const handleDeposit = (amount: number) => {
    setUser(prev => ({
      ...prev,
      walletBalance: prev.walletBalance + amount
    }));

    const newTransaction: Transaction = {
      id: `txn-${Date.now()}`,
      amount,
      sender: 'External Source',
      receiver: user.name,
      status: 'completed',
      date: new Date().toISOString().split('T')[0],
      type: 'deposit'
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setIsModalOpen(false);
  };

  const handleWithdraw = (amount: number) => {
    if (amount > user.walletBalance) {
      alert('Insufficient funds');
      return;
    }

    setUser(prev => ({
      ...prev,
      walletBalance: prev.walletBalance - amount
    }));

    const newTransaction: Transaction = {
      id: `txn-${Date.now()}`,
      amount,
      sender: user.name,
      receiver: 'External Destination',
      status: 'completed',
      date: new Date().toISOString().split('T')[0],
      type: 'withdrawal'
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setIsModalOpen(false);
  };

  const handleTransfer = (amount: number) => {
    if (amount > user.walletBalance) {
      alert('Insufficient funds');
      return;
    }

    setUser(prev => ({
      ...prev,
      walletBalance: prev.walletBalance - amount
    }));

    const newTransaction: Transaction = {
      id: `txn-${Date.now()}`,
      amount,
      sender: user.name,
      receiver: transferRecipient || 'Unknown',
      status: 'completed',
      date: new Date().toISOString().split('T')[0],
      type: 'transfer'
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setIsModalOpen(false);
  };

  const handleFundDeal = (amount: number, dealId: string) => {
    if (amount > user.walletBalance) {
      alert('Insufficient funds');
      return;
    }

    setUser(prev => ({
      ...prev,
      walletBalance: prev.walletBalance - amount
    }));

    const newTransaction: Transaction = {
      id: `txn-${Date.now()}`,
      amount,
      sender: user.name,
      receiver: `Deal ${dealId}`,
      status: 'completed',
      date: new Date().toISOString().split('T')[0],
      type: 'funding'
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setIsFundingModalOpen(false);
  };

  const openModal = (type: 'deposit' | 'withdraw' | 'transfer' | 'fund') => {
    setModalType(type);
    if (type === 'fund') {
      setIsFundingModalOpen(true);
    } else {
      setIsModalOpen(true);
    }
  };

  const getModalTitle = () => {
    switch (modalType) {
      case 'deposit': return 'Deposit Funds';
      case 'withdraw': return 'Withdraw Funds';
      case 'transfer': return 'Transfer Funds';
      case 'fund': return 'Fund Deal';
      default: return '';
    }
  };

  const handleModalSubmit = (amount: number) => {
    switch (modalType) {
      case 'deposit':
        handleDeposit(amount);
        break;
      case 'withdraw':
        handleWithdraw(amount);
        break;
      case 'transfer':
        handleTransfer(amount);
        break;
      case 'fund':
        // This case is handled by FundingDealModal
        break;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payment Dashboard</h1>
          <p className="text-gray-600">Manage your wallet and transactions</p>
        </div>
      </div>

      {/* Wallet Card */}
      <WalletCard balance={user.walletBalance} />

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Button
          variant="primary"
          className="w-full py-6"
          onClick={() => openModal('deposit')}
        >
          Deposit Funds
        </Button>
        <Button
          variant="secondary"
          className="w-full py-6"
          onClick={() => openModal('withdraw')}
        >
          Withdraw Funds
        </Button>
        <Button
          variant="outline"
          className="w-full py-6"
          onClick={() => openModal('transfer')}
        >
          Transfer Funds
        </Button>
        <Button
          variant="success"
          className="w-full py-6"
          onClick={() => openModal('fund')}
        >
          Fund Deal
        </Button>
      </div>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-medium text-gray-900">Transaction History</h2>
        </CardHeader>
        <CardBody>
          <TransactionTable transactions={transactions} />
        </CardBody>
      </Card>

      {/* Modals */}
      {modalType && modalType !== 'fund' && (
        <PaymentModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={getModalTitle()}
          onSubmit={handleModalSubmit}
          actionType={modalType}
        />
      )}

      <FundingDealModal
        isOpen={isFundingModalOpen}
        onClose={() => setIsFundingModalOpen(false)}
        onSubmit={handleFundDeal}
      />
    </div>
  );
};