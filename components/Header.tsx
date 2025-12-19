
import React from 'react';
import { CoinIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-md sticky top-0 z-10 border-b border-amber-100 dark:border-amber-900">
      <div className="container mx-auto px-4 py-4 md:px-6 lg:px-8 flex items-center justify-center gap-4">
        <CoinIcon className="h-8 w-10 text-amber-500" />
        <h1 className="text-2xl md:text-3xl font-bold text-center text-amber-700 dark:text-amber-200">
          Meu controle financeiro
        </h1>
        <CoinIcon className="h-8 w-10 text-amber-500 transform -scale-x-100" />
      </div>
    </header>
  );
};

export default Header;
