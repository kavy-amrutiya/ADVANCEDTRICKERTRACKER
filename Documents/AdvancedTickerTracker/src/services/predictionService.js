// Service responsible for generating simulated AI predictions
// Keeps async / "model" logic separated from UI components.

import stockData from '../utils/stockData';

export const simulatePredictions = async (symbol) => {
  // mimic async model inference delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const currentPrice = stockData[symbol].price;
  return {
    '1h': currentPrice * (1 + (Math.random() - 0.5) * 0.02),
    '24h': currentPrice * (1 + (Math.random() - 0.5) * 0.05),
    '7d': currentPrice * (1 + (Math.random() - 0.5) * 0.15),
    '30d': currentPrice * (1 + (Math.random() - 0.5) * 0.3),
    confidence: Math.random() * 0.3 + 0.7
  };
};
