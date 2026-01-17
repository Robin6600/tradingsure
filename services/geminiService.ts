
import { GoogleGenAI, Type } from '@google/genai';
import type { AnalysisResult, TechnicalAnalysis } from '../types';

const apiKey = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || process.env.API_KEY;

if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
    console.warn("VITE_GEMINI_API_KEY not set or is a placeholder.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        technicalAnalysis: {
            type: Type.OBJECT,
            properties: {
                currentPrice: { 
                    type: Type.STRING,
                    description: "The current market price visible in the chart. Example: '1.23456'"
                },
                entryPrice: { 
                    type: Type.STRING,
                    description: "A suggested entry price based on the final trade setup. Example: '1.23500' or 'N/A' if no trade."
                },
                takeProfit: { 
                    type: Type.STRING,
                    description: "A suggested take profit level. Example: '1.24000' or 'N/A' if no trade."
                },
                stopLoss: { 
                    type: Type.STRING,
                    description: "A suggested stop loss level. Example: '1.23000' or 'N/A' if no trade."
                },
            },
             required: ["currentPrice", "entryPrice", "takeProfit", "stopLoss"],
        },
        tradeSetup: {
            type: Type.OBJECT,
            properties: {
                recommendation: {
                    type: Type.STRING,
                    enum: ['Buy', 'Sell', 'Hold', 'No Clear Setup'],
                    description: "The final trade recommendation based on confluence of all factors."
                },
                reason: {
                    type: Type.STRING,
                    description: "A concise, one-sentence summary for the recommendation."
                },
                confirmations: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "A checklist of factors supporting the recommendation (e.g., 'Market is in an uptrend.', 'Bullish engulfing pattern found at support.')"
                }
            },
            required: ["recommendation", "reason", "confirmations"],
        },
        detailedAnalysis: {
            type: Type.OBJECT,
            properties: {
                trendIdentification: {
                    type: Type.STRING,
                    description: "Analysis of the market trend (Uptrend, Downtrend, Sideways) and the recommended action."
                },
                supportAndResistance: {
                    type: Type.STRING,
                    description: "Identification of key support (floor) and resistance (ceiling) levels."
                },
                candlestickPatterns: {
                    type: Type.STRING,
                    description: "Analysis of bullish or bearish candlestick patterns."
                },
                technicalIndicators: {
                    type: Type.STRING,
                    description: "Interpretation of any visible indicators (RSI, Moving Average, MACD). State if none are visible."
                },
                volumeAnalysis: {
                    type: Type.STRING,
                    description: "Analysis of volume bars in relation to price. State if volume is not visible."
                },
            },
            required: ["trendIdentification", "supportAndResistance", "candlestickPatterns", "technicalIndicators", "volumeAnalysis"],
        },
        fundamentalAnalysis: {
            type: Type.OBJECT,
            properties: {
                summary: {
                    type: Type.STRING,
                    description: "A summary of fundamental factors and relevant news types (e.g., CPI, interest rates) that could impact the trade."
                }
            },
            required: ["summary"]
        }
    },
    required: ["technicalAnalysis", "tradeSetup", "detailedAnalysis", "fundamentalAnalysis"],
};

const analysisPrompt = `You are an expert trading analyst named Sniper Trader Pro. Analyze the provided trading chart by performing a confluence analysis. Your response MUST be in JSON format conforming to the provided schema.

**Analysis Steps:**

1.  **Trend Identification (detailedAnalysis.trendIdentification):** Identify the market trend (Uptrend, Downtrend, Sideways/Range). Explain your reasoning based on Higher Highs/Lows. State the recommended action for the trend (e.g., "In an uptrend, we look for Buy opportunities.").
2.  **Support and Resistance (detailedAnalysis.supportAndResistance):** Identify key Support (floor) and Resistance (ceiling) levels. List the approximate price levels and their significance.
3.  **Candlestick Patterns (detailedAnalysis.candlestickPatterns):** Identify any strong Bullish (e.g., Hammer, Bullish Engulfing) or Bearish (e.g., Shooting Star, Bearish Engulfing) reversal patterns, especially near Support or Resistance levels.
4.  **Technical Indicators (detailedAnalysis.technicalIndicators):** Analyze visible indicators. For RSI, note if it's Overbought (>70) or Oversold (<30). For Moving Averages, note if the price is above or below them. For MACD, interpret the momentum. If none are visible, state it clearly.
5.  **Volume Analysis (detailedAnalysis.volumeAnalysis):** Analyze trading volume. Does it confirm the price action (e.g., increasing volume on a breakout) or suggest weakness? If volume is not visible, state it clearly.

**Fundamental Analysis & News (fundamentalAnalysis.summary):**
Provide a brief fundamental analysis. Based on the technical picture (e.g., high volatility, strong trend), suggest what *types* of major news events (e.g., 'interest rate decisions', 'inflation reports (CPI)', 'geopolitical events') could significantly impact this asset. Do not invent news; just mention relevant categories of events for traders to be aware of.

**Final Strategy & Confirmation (tradeSetup):**
Based on the confluence of the above factors, create a final trade setup.

*   **recommendation:** Determine the final action: 'Buy', 'Sell', or 'Hold' / 'No Clear Setup'.
*   **reason:** Provide a concise one-sentence summary for your recommendation.
*   **confirmations:** Create a checklist (an array of strings) of the factors that support your recommendation. For a 'Buy' setup, list all bullish confirmations. For a 'Sell' setup, list all bearish confirmations. If there's no clear setup, explain why (e.g., ["Conflicting signals between trend and indicators."]).

**Key Price Levels (technicalAnalysis):**
Based on the final trade setup, provide the specific price levels for the trade. If a trade is not recommended, these can be marked as 'N/A'. If any specific price information cannot be determined from the image, you must state 'Not determinable from image'.`;


export async function analyzeTradingChart(base64ImageData: string, mimeType: string): Promise<AnalysisResult> {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: base64ImageData,
                            mimeType: mimeType
                        }
                    },
                    { text: analysisPrompt }
                ]
            },
            config: {
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
            }
        });
        
        if (!response.text) {
             throw new Error("Received an empty response from the AI. The chart might be unclear or not a trading chart.");
        }

        const jsonText = response.text.trim();
        const parsedResult: AnalysisResult = JSON.parse(jsonText);
        return parsedResult;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        if (error instanceof Error && error.message.includes('json')) {
            throw new Error("AI response was not valid JSON. Please try another image.");
        }
        throw new Error("Failed to get analysis from AI. Please check the console for details.");
    }
}
