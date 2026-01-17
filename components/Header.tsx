
import React from 'react';
import { ChartBarIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm shadow-lg sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-center">
            <ChartBarIcon className="w-8 h-8 text-indigo-400 mr-3" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                Sniper Trader <span className="text-indigo-400">Pro</span>
            </h1>
        </div>
      </div>
    </header>
  );
};
