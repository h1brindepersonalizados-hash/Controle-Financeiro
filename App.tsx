
import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Transaction, TransactionType } from './types';
import Header from './components/Header';
import Summary from './components/Summary';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import ExportButtons from './components/ExportButtons';
import ExpenseAnalysis from './components/ExpenseAnalysis';
import SavingsTip from './components/SavingsTip';
import { CoinIcon } from './components/icons';

const CoinWatermark = () => (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <CoinIcon className="absolute -top-10 -left-10 w-48 h-48 text-amber-100/50 dark:text-amber-500/10 opacity-50 transform rotate-12" />
        <CoinIcon className="absolute -bottom-16 right-0 w-64 h-64 text-amber-100/50 dark:text-amber-500/10 opacity-50 transform -rotate-12" />
        <CoinIcon className="absolute top-1/2 left-1/4 w-32 h-32 text-amber-100/50 dark:text-amber-500/10 opacity-30 transform -rotate-45" />
    </div>
);


const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [tip, setTip] = useState<string | null>(null);
  const exportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const storedTransactions = localStorage.getItem('transactions');
      if (storedTransactions) {
        setTransactions(JSON.parse(storedTransactions));
      }
    } catch (error) {
      console.error("Failed to load transactions from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    } catch (error) {
      console.error("Failed to save transactions to localStorage:", error);
    }
  }, [transactions]);

  const SAVINGS_TIPS: { [key: string]: string[] } = {
    'Alimentação': [
      "Tente cozinhar em casa com mais frequência para economizar!",
      "Planeje suas refeições para a semana para evitar gastos impulsivos.",
      "Aproveite promoções e cupons no supermercado."
    ],
    'Transporte': [
        "Considere usar transporte público ou caronas para economizar no combustível.",
        "Manter a manutenção do carro em dia pode reduzir custos a longo prazo."
    ],
    'Lazer': [
        "Procure por opções de lazer gratuitas na sua cidade, como parques e eventos públicos.",
        "Que tal uma noite de filmes em casa em vez de ir ao cinema?"
    ],
    'Moradia': [
        "Desligue as luzes e aparelhos eletrônicos quando não estiver usando para economizar na conta de energia.",
        "Pequenos reparos feitos por você podem evitar custos maiores com profissionais."
    ],
    'Saúde': [
        "Verifique se seus planos de saúde estão otimizados e compare preços de medicamentos genéricos.",
        "Muitas cidades oferecem academias ao ar livre gratuitas. É uma ótima forma de se exercitar sem custo!"
    ],
    'Compras': [
        "Crie uma lista de desejos e espere por promoções para comprar itens não essenciais.",
        "Dê uma olhada em brechós e lojas de segunda mão. Você pode encontrar ótimos produtos por menos!"
    ],
    'Outros': [
        "Revise suas assinaturas mensais. Você realmente usa todas elas?",
        "Antes de uma grande compra, espere 24 horas. Isso ajuda a evitar compras por impulso."
    ]
  };

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };

    const updatedTransactions = [newTransaction, ...transactions];
    setTransactions(updatedTransactions);
    
    // Tip logic
    if (transaction.type === TransactionType.EXPENSE && transaction.category) {
        const expenses = updatedTransactions.filter(t => t.type === TransactionType.EXPENSE);
        const categoryTotals = expenses.reduce((acc, curr) => {
            if (curr.category) {
                acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
            }
            return acc;
        }, {} as Record<string, number>);

        const topCategory = Object.keys(categoryTotals).reduce((a, b) => categoryTotals[a] > categoryTotals[b] ? a : b, '');

        if (transaction.category === topCategory && SAVINGS_TIPS[topCategory] && categoryTotals[topCategory] > 50) { // Only show tip for significant categories
            const tipsForCategory = SAVINGS_TIPS[topCategory];
            const randomTip = tipsForCategory[Math.floor(Math.random() * tipsForCategory.length)];
            setTip(randomTip);
        }
    }

  }, [transactions]);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const { totalIncome, totalExpenses, balance } = useMemo(() => {
    return transactions.reduce(
      (acc, transaction) => {
        if (transaction.type === TransactionType.INCOME) {
          acc.totalIncome += transaction.amount;
        } else {
          acc.totalExpenses += transaction.amount;
        }
        acc.balance = acc.totalIncome - acc.totalExpenses;
        return acc;
      },
      { totalIncome: 0, totalExpenses: 0, balance: 0 }
    );
  }, [transactions]);

  return (
    <div className="min-h-screen bg-amber-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans relative">
      <CoinWatermark />
      <Header />
      <main className="container mx-auto p-4 md:p-6 lg:p-8 max-w-4xl">
        <div ref={exportRef} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-amber-200 dark:border-amber-800">
          <Summary income={totalIncome} expense={totalExpenses} balance={balance} />
          {transactions.length > 0 && (
             <>
               <ExpenseAnalysis transactions={transactions} />
               <TransactionList transactions={transactions} onDelete={deleteTransaction} />
             </>
          )}
           {transactions.length === 0 && (
             <div className="text-center text-amber-500 dark:text-amber-300 py-10 flex flex-col items-center gap-4">
                <CoinIcon className="w-16 h-16 opacity-70" />
                <p>Nenhuma transação registrada ainda. Que tal adicionar uma?</p>
             </div>
           )}
        </div>
        <div className="mt-6 md:mt-8">
            <h2 className="text-xl font-bold mb-4 text-amber-800 dark:text-amber-300">Adicionar Nova Transação</h2>
            <TransactionForm onAddTransaction={addTransaction} />
        </div>
        {tip && <SavingsTip message={tip} onClose={() => setTip(null)} />}
        <div className="mt-6 md:mt-8">
            <ExportButtons exportRef={exportRef} />
        </div>
      </main>
    </div>
  );
};

export default App;
