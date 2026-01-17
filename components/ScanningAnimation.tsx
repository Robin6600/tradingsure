
import React from 'react';

interface ScanningAnimationProps {
    previewUrl: string | null;
}

export const ScanningAnimation: React.FC<ScanningAnimationProps> = ({ previewUrl }) => {
    return (
        <div className="mt-8 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-2xl bg-gray-800 border-2 border-indigo-500/50 rounded-lg p-2 shadow-2xl overflow-hidden">
                {previewUrl ? (
                    <img src={previewUrl} alt="Chart being analyzed" className="w-full h-auto rounded-md opacity-75"/>
                ) : (
                    <div className="h-64 flex items-center justify-center text-gray-500">No image preview</div>
                )}
                <div className="scanner-line"></div>
            </div>
            <p className="mt-6 text-xl font-semibold text-indigo-300 animate-pulse">
                Analyzing Chart...
            </p>
        </div>
    );
};
