
import React from 'react';
import type { AnalysisResult } from '../types';
import { 
  TrendingUpIcon, TrendingDownIcon, DollarSignIcon, ShieldCheckIcon, BookOpenIcon,
  LineChartIcon, LayersIcon, CandlestickChartIcon, SlidersHorizontalIcon, BarChartBigIcon, 
  CheckCircleIcon, NewspaperIcon
} from './Icons';

interface AnalysisResultDisplayProps {
  result: AnalysisResult;
}

const InfoCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md flex items-center">
        <div className={`mr-4 p-3 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-lg md:text-xl font-bold text-white">{value}</p>
        </div>
    </div>
);

const AnalysisSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div>
        <h4 className="text-xl font-semibold mb-3 text-white flex items-center">
            {icon}
            {title}
        </h4>
        <div className="bg-gray-800 p-5 rounded-lg shadow-md">
            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{children}</p>
        </div>
    </div>
);

const RecommendationBadge: React.FC<{ recommendation: string }> = ({ recommendation }) => {
    const recLower = recommendation.toLowerCase();
    let color = 'bg-gray-600';
    if (recLower.includes('buy')) color = 'bg-green-600';
    if (recLower.includes('sell')) color = 'bg-red-600';

    return <span className={`px-4 py-1 text-base font-bold text-white rounded-full ${color}`}>{recommendation}</span>
}


export const AnalysisResultDisplay: React.FC<AnalysisResultDisplayProps> = ({ result }) => {
  const { technicalAnalysis, tradeSetup, detailedAnalysis, fundamentalAnalysis } = result;

  return (
    <div className="space-y-10 animate-fade-in">
       <div>
        <h3 className="text-2xl font-semibold mb-4 text-white flex items-center">
            <ShieldCheckIcon className="w-7 h-7 mr-3 text-indigo-400"/>
            Trade Setup & Key Levels
        </h3>
        <div className="bg-gray-800/50 border border-gray-700 p-6 rounded-lg mb-6">
            <div className="flex flex-col md:flex-row items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-white mb-3 md:mb-0">Final Recommendation:</h4>
                <RecommendationBadge recommendation={tradeSetup.recommendation} />
            </div>
            <p className="text-center md:text-left text-gray-300 italic mb-6">{tradeSetup.reason}</p>
            <h5 className="text-lg font-semibold text-indigo-400 mb-3">Confirmation Checklist:</h5>
            <ul className="space-y-2">
                {tradeSetup.confirmations.map((conf, index) => (
                    <li key={index} className="flex items-start">
                        <CheckCircleIcon className="w-5 h-5 mr-3 text-green-500 flex-shrink-0 mt-1"/>
                        <span className="text-gray-300">{conf}</span>
                    </li>
                ))}
            </ul>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoCard title="Current Price" value={technicalAnalysis.currentPrice} icon={<DollarSignIcon className="w-6 h-6 text-white"/>} color="bg-blue-600"/>
            <InfoCard title="Suggested Entry" value={technicalAnalysis.entryPrice} icon={<TrendingUpIcon className="w-6 h-6 text-white"/>} color="bg-cyan-600"/>
            <InfoCard title="Take Profit" value={technicalAnalysis.takeProfit} icon={<TrendingUpIcon className="w-6 h-6 text-white"/>} color="bg-green-600"/>
            <InfoCard title="Stop Loss" value={technicalAnalysis.stopLoss} icon={<TrendingDownIcon className="w-6 h-6 text-white"/>} color="bg-red-600"/>
        </div>
      </div>
      
      <div>
        <h3 className="text-2xl font-semibold mb-6 text-white flex items-center">
            <BookOpenIcon className="w-7 h-7 mr-3 text-indigo-400"/>
            Detailed Analysis
        </h3>
        <div className="space-y-6">
            <AnalysisSection title="Trend Identification" icon={<LineChartIcon className="w-6 h-6 mr-3 text-indigo-400"/>}>
                {detailedAnalysis.trendIdentification}
            </AnalysisSection>
             <AnalysisSection title="Support & Resistance" icon={<LayersIcon className="w-6 h-6 mr-3 text-indigo-400"/>}>
                {detailedAnalysis.supportAndResistance}
            </AnalysisSection>
             <AnalysisSection title="Candlestick Patterns" icon={<CandlestickChartIcon className="w-6 h-6 mr-3 text-indigo-400"/>}>
                {detailedAnalysis.candlestickPatterns}
            </AnalysisSection>
             <AnalysisSection title="Technical Indicators" icon={<SlidersHorizontalIcon className="w-6 h-6 mr-3 text-indigo-400"/>}>
                {detailedAnalysis.technicalIndicators}
            </AnalysisSection>
             <AnalysisSection title="Volume Analysis" icon={<BarChartBigIcon className="w-6 h-6 mr-3 text-indigo-400"/>}>
                {detailedAnalysis.volumeAnalysis}
            </AnalysisSection>
             <AnalysisSection title="Fundamental Analysis & News" icon={<NewspaperIcon className="w-6 h-6 mr-3 text-indigo-400"/>}>
                {fundamentalAnalysis.summary}
            </AnalysisSection>
        </div>
      </div>
    </div>
  );
};
