
import React from 'react';
import { Transaction, TransactionType } from '../types';
import { TrashIcon, ArrowUpIcon, ArrowDownIcon } from './icons';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const TransactionItem: React.FC<{ transaction: Transaction; onDelete: (id: string) => void }> = ({ transaction, onDelete }) => {
  const isIncome = transaction.type === TransactionType.INCOME;
  const amountColor = isIncome ? 'text-green-500' : 'text-red-500';
  const Icon = isIncome ? ArrowUpIcon : ArrowDownIcon;

  const formattedAmount = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(transaction.amount);
  const formattedDate = new Intl.DateTimeFormat('pt-BR').format(new Date(transaction.date));

  return (
    <li className="flex items-center justify-between p-3 border-b border-amber-100 dark:border-gray-700 hover:bg-amber-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-full ${isIncome ? 'bg-green-100 dark:bg-green-900/50' : 'bg-red-100 dark:bg-red-900/50'}`}>
          <Icon className={`h-5 w-5 ${amountColor}`} />
        </div>
        <div>
          <p className="font-semibold text-gray-800 dark:text-gray-100">{transaction.description}</p>
          <div className="flex items-center gap-2 mt-1">
            {transaction.category && (
              <span className="text-xs bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 px-2 py-0.5 rounded-full font-medium">{transaction.category}</span>
            )}
            <p className="text-xs text-gray-500 dark:text-gray-400">{formattedDate}</p>
          </div>
        </div>
      </div>
      <div className="flex items-center space-x-3">
        <span className={`font-bold ${amountColor}`}>{isIncome ? '+' : '-'} {formattedAmount}</span>
        <button 
          onClick={() => onDelete(transaction.id)}
          className="text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
          aria-label="Deletar transação"
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </div>
    </li>
  );
};

const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4 text-amber-800 dark:text-amber-300">Histórico de Transações</h2>
      <ul className="bg-white/50 dark:bg-gray-800/50 rounded-lg overflow-hidden">
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} onDelete={onDelete} />
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;
