
import React, { useState } from 'react';
import { AlertTriangleIcon } from './Icons';

interface LicenseModalProps {
  onClose: () => void;
  onVerify: (key: string) => boolean;
}

export const LicenseModal: React.FC<LicenseModalProps> = ({ onClose, onVerify }) => {
    const [key, setKey] = useState('');
    const [error, setError] = useState<string | null>(null);
    
    const handleVerify = () => {
        setError(null);
        if (onVerify(key)) {
            onClose();
        } else {
            setError('Invalid license key. Please try again.');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-fade-in-fast" onClick={onClose}>
            <div className="bg-gray-800 rounded-lg shadow-2xl p-8 w-full max-w-md mx-4 relative" onClick={e => e.stopPropagation()}>
                <h2 className="text-2xl font-bold text-center mb-2 text-indigo-400">License Required</h2>
                <p className="text-center text-gray-400 mb-6">Your free trials have ended. Please enter a license key to continue.</p>
                
                <div className="space-y-4">
                    <input
                        type="text"
                        value={key}
                        onChange={(e) => setKey(e.target.value)}
                        placeholder="Enter your license key"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                     {error && (
                        <div className="text-red-400 text-sm flex items-center">
                            <AlertTriangleIcon className="w-4 h-4 mr-2" />
                            {error}
                        </div>
                    )}
                    <button
                        onClick={handleVerify}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                    >
                        Verify Key
                    </button>
                </div>

                <button onClick={onClose} className="absolute top-2 right-3 text-gray-500 hover:text-white text-2xl font-bold">&times;</button>
            </div>
        </div>
    );
};
