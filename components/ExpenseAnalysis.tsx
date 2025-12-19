import React, { useMemo } from 'react';
import { Transaction, TransactionType } from '../types';

interface ExpenseAnalysisProps {
  transactions: Transaction[];
}

const CATEGORY_COLORS: { [key: string]: string } = {
    'Alimentação': 'bg-red-400',
    'Transporte': 'bg-blue-400',
    'Lazer': 'bg-green-400',
    'Moradia': 'bg-yellow-400',
    'Saúde': 'bg-purple-400',
    'Compras': 'bg-indigo-400',
    'Outros': 'bg-gray-400',
};

const ProgressBar: React.FC<{ category: string; value: number; total: number }> = ({ category, value, total }) => {
    const percentage = total > 0 ? (value / total) * 100 : 0;
    const color = CATEGORY_COLORS[category] || 'bg-gray-400';
    const formattedValue = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

    return (
        <div>
            <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-amber-700 dark:text-amber-300">{category}</span>
                <span className="text-sm font-medium text-amber-700 dark:text-amber-300">{formattedValue}</span>
            </div>
            <div className="w-full bg-amber-100 rounded-full h-2.5 dark:bg-gray-700">
                <div className={`${color} h-2.5 rounded-full`} style={{ width: `${percentage}%` }}></div>
            </div>
        </div>
    );
};

const ExpenseAnalysis: React.FC<ExpenseAnalysisProps> = ({ transactions }) => {
    const { categoryTotals, totalExpenses, topCategory } = useMemo(() => {
        const expenses = transactions.filter(t => t.type === TransactionType.EXPENSE);
        const total = expenses.reduce((sum, t) => sum + t.amount, 0);

        // FIX: The generic parameter on `reduce` was causing a type error. By applying a type 
        // assertion to the initial value, we ensure `totals` is correctly typed as 
        // `Record<string, number>`, which resolves the subsequent errors.
        const totals = expenses.reduce((acc, curr) => {
            const category = curr.category || 'Outros';
            acc[category] = (acc[category] || 0) + curr.amount;
            return acc;
        }, {} as Record<string, number>);

        const sortedCategories = Object.entries(totals).sort((a, b) => b[1] - a[1]);
        const top = sortedCategories.length > 0 ? sortedCategories[0][0] : null;

        return { categoryTotals: sortedCategories, totalExpenses: total, topCategory: top };
    }, [transactions]);

    if (totalExpenses === 0) {
        return null;
    }

    return (
        <div className="my-6">
            <h2 className="text-xl font-bold mb-4 text-amber-800 dark:text-amber-300">Análise de Despesas</h2>
            <div className="space-y-4 p-4 bg-amber-50/50 dark:bg-gray-700/50 rounded-lg">
                {categoryTotals.map(([category, amount]) => (
                    <ProgressBar key={category} category={category} value={amount} total={totalExpenses} />
                ))}
                {topCategory && (
                    <p className="text-center text-sm text-amber-600 dark:text-amber-400 pt-2">
                        Sua maior despesa no momento é com <span className="font-bold">{topCategory}</span>.
                    </p>
                )}
            </div>
        </div>
    );
};

export default ExpenseAnalysis;