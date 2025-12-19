
import React, { useState, useEffect, FormEvent } from 'react';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import { TransactionType } from '../types';
import { MicrophoneIcon } from './icons';

interface TransactionFormProps {
  onAddTransaction: (transaction: { description: string; amount: number; type: TransactionType; category?: string }) => void;
}

const EXPENSE_CATEGORIES = ['Alimentação', 'Transporte', 'Lazer', 'Moradia', 'Saúde', 'Compras', 'Outros'];

const TransactionForm: React.FC<TransactionFormProps> = ({ onAddTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const { transcript, isListening, startListening, hasRecognitionSupport } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setDescription(transcript);
    }
  }, [transcript]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);

    if (!description.trim() || isNaN(numericAmount) || numericAmount <= 0) {
      alert('Por favor, preencha a descrição e um valor válido.');
      return;
    }

    onAddTransaction({ description, amount: numericAmount, type, category: type === TransactionType.EXPENSE ? category : undefined });
    setDescription('');
    setAmount('');
  };

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-amber-200 dark:border-amber-800">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <label htmlFor="description" className="block text-sm font-medium text-amber-700 dark:text-amber-300">Descrição</label>
          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Almoço, Salário"
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
            required
          />
          {hasRecognitionSupport && (
            <button
              type="button"
              onClick={startListening}
              disabled={isListening}
              className={`absolute right-2 top-7 p-2 rounded-full transition-colors duration-200 ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-amber-100 dark:bg-gray-600 text-amber-600 dark:text-gray-300 hover:bg-amber-200 dark:hover:bg-amber-900'}`}
              aria-label="Gravar descrição por voz"
            >
              <MicrophoneIcon className="h-5 w-5" />
            </button>
          )}
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-amber-700 dark:text-amber-300">Valor (R$)</label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
            step="0.01"
            min="0.01"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-amber-700 dark:text-amber-300">Tipo</label>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setType(TransactionType.INCOME)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 w-full ${type === TransactionType.INCOME ? 'bg-green-500 text-white shadow-md' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
            >
              Entrada
            </button>
            <button
              type="button"
              onClick={() => setType(TransactionType.EXPENSE)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 w-full ${type === TransactionType.EXPENSE ? 'bg-red-500 text-white shadow-md' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
            >
              Saída
            </button>
          </div>
        </div>
        
        {type === TransactionType.EXPENSE && (
          <div>
              <label htmlFor="category" className="block text-sm font-medium text-amber-700 dark:text-amber-300">Categoria</label>
              <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
              >
                  {EXPENSE_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
          </div>
        )}

        <button
          type="submit"
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 focus:ring-amber-500"
        >
          Adicionar Transação
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
