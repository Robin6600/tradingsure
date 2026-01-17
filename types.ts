
export interface TechnicalAnalysis {
  currentPrice: string;
  entryPrice: string;
  takeProfit: string;
  stopLoss: string;
}

export interface TradeSetup {
  recommendation: 'Buy' | 'Sell' | 'Hold' | 'No Clear Setup';
  reason: string;
  confirmations: string[];
}

export interface DetailedAnalysis {
  trendIdentification: string;
  supportAndResistance: string;
  candlestickPatterns: string;
  technicalIndicators: string;
  volumeAnalysis: string;
}

export interface AnalysisResult {
  technicalAnalysis: TechnicalAnalysis;
  tradeSetup: TradeSetup;
  detailedAnalysis: DetailedAnalysis;
  fundamentalAnalysis: {
    summary: string;
  };
}
