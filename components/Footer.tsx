
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 py-4 text-center text-gray-500">
        <p>Built by Sheikh Rasel Robin</p>
        <p className="text-xs mt-1">&copy; {new Date().getFullYear()} Sniper Trader Pro. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
