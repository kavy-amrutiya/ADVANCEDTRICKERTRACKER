import { useState, useEffect } from 'react';
import stockData from '../utils/stockData';

// Hook that generates dynamic market data (30 days) for a selected stock.
export const useMarketData = (selectedStock) => {
  const [marketData, setMarketData] = useState([]);

  useEffect(() => {
    const generateMarketData = () => {
      const data = [];
      for (let i = 0; i < 30; i++) {
        data.push({
          date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
            .toISOString()
            .split('T')[0],
          price: stockData[selectedStock].price + (Math.random() - 0.5) * 20,
          volume: Math.floor(Math.random() * 50000000) + 10000000,
          rsi: Math.random() * 100,
          sentiment: Math.random(),
          prediction: stockData[selectedStock].price + (Math.random() - 0.5) * 15
        });
      }
      setMarketData(data);
    };

    generateMarketData();
  }, [selectedStock]);

  return { marketData };
};
