
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { AnalysisResultDisplay } from './components/AnalysisResultDisplay';
import { Footer } from './components/Footer';
import { analyzeTradingChart } from './services/geminiService';
import type { AnalysisResult } from './types';
import { TargetIcon, ZapIcon, AlertTriangleIcon } from './components/Icons';
import { useLicense } from './hooks/useLicense';
import { LicenseModal } from './components/LicenseModal';
import { ScanningAnimation } from './components/ScanningAnimation';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const { trialsLeft, isLicensed, useTrial, checkLicense, isBlocked } = useLicense();
  const [showLicenseModal, setShowLicenseModal] = useState(false);

  const handleImageChange = (file: File | null) => {
    setImageFile(file);
    setAnalysisResult(null);
    setError(null);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleAnalyzeClick = useCallback(async () => {
    if (!imageFile) {
      setError('Please upload a chart image first.');
      return;
    }
    
    if (isBlocked) {
        setShowLicenseModal(true);
        return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
       const base64Image = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(imageFile);
          reader.onload = () => {
            if (typeof reader.result === 'string') {
              resolve(reader.result.split(',')[1]);
            } else {
              reject(new Error('Failed to read file as data URL.'));
            }
          };
          reader.onerror = (error) => reject(error);
      });

      if (!base64Image) {
        throw new Error('Could not read the image file.');
      }
        
      const result = await analyzeTradingChart(base64Image, imageFile.type);
      setAnalysisResult(result);
      if (!isLicensed) {
          useTrial();
      }

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
    } finally {
        setIsLoading(false);
    }
  }, [imageFile, isBlocked, isLicensed, useTrial]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      {showLicenseModal && (
        <LicenseModal 
            onClose={() => setShowLicenseModal(false)}
            onVerify={checkLicense}
        />
      )}
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-lg md:text-xl text-gray-400 mb-8">
            Trading Chart Analysis Expert.
          </p>
          
          <ImageUploader 
            onImageChange={handleImageChange}
            previewUrl={previewUrl}
          />

          {imageFile && !isLoading && (
            <div className="text-center mt-6">
              <button
                onClick={handleAnalyzeClick}
                className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
              >
                <ZapIcon className="w-5 h-5 mr-2"/>
                Analyze Chart
              </button>
              {!isLicensed && (
                <p className="text-sm text-gray-500 mt-2">
                    {trialsLeft > 0 ? `${trialsLeft} free trial${trialsLeft > 1 ? 's' : ''} remaining.` : 'No free trials left.'}
                </p>
              )}
            </div>
          )}

          {isLoading ? (
            <ScanningAnimation previewUrl={previewUrl} />
          ) : (
            <>
              {error && (
                <div className="mt-8 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg flex items-center justify-center">
                  <AlertTriangleIcon className="w-6 h-6 mr-3"/>
                  <span>{error}</span>
                </div>
              )}

              {analysisResult && (
                <div className="mt-12">
                  <h2 className="text-3xl font-bold text-center mb-8 text-indigo-400">Analysis Results</h2>
                  <AnalysisResultDisplay 
                    result={analysisResult}
                  />
                </div>
              )}
              
              {!analysisResult && !error && imageFile && !isLoading && (
                <div className="mt-12 text-center text-gray-500">
                    <TargetIcon className="w-16 h-16 mx-auto mb-4"/>
                    <p className="text-lg">Your analysis will appear here once you click "Analyze Chart".</p>
                </div>
              )}
            </>
          )}

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
