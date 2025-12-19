
import React from 'react';
import { ArrowDownIcon, ArrowUpIcon, BalanceIcon } from './icons';

interface SummaryProps {
  income: number;
  expense: number;
  balance: number;
}

const SummaryCard: React.FC<{ title: string; amount: number; icon: React.ReactNode; colorClass: string }> = ({ title, amount, icon, colorClass }) => {
  const formattedAmount = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(amount);
  return (
    <div className="bg-amber-50/50 dark:bg-gray-700/50 p-4 rounded-lg flex-1 min-w-[150px] shadow">
        <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm md:text-base font-medium text-amber-600 dark:text-gray-400">{title}</h3>
            <div className={`p-1.5 rounded-full ${colorClass}`}>{icon}</div>
        </div>
        <p className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-100">{formattedAmount}</p>
    </div>
  );
};

const Summary: React.FC<SummaryProps> = ({ income, expense, balance }) => {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold mb-4 text-amber-800 dark:text-amber-300">Resumo</h2>
      <div className="flex flex-wrap gap-4 justify-center md:justify-between">
        <SummaryCard 
          title="Entradas"
          amount={income}
          icon={<ArrowUpIcon className="h-5 w-5 text-white" />}
          colorClass="bg-green-500"
        />
        <SummaryCard 
          title="Saídas"
          amount={expense}
          icon={<ArrowDownIcon className="h-5 w-5 text-white" />}
          colorClass="bg-red-500"
        />
        <SummaryCard 
          title="Saldo"
          amount={balance}
          icon={<BalanceIcon className={`h-5 w-5 text-white`} />}
          colorClass={balance >= 0 ? "bg-amber-500" : "bg-orange-500"}
        />
      </div>
    </div>
  );
};

export default Summary;
