import { useState, useEffect } from 'react';
import stockData from '../utils/stockData';

// Simulates real-time update of current price and change for selected stock
export const useRealtimeData = (selectedStock) => {
  const [realTimeData, setRealTimeData] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        ...prev,
        [selectedStock]: {
          price: stockData[selectedStock].price + (Math.random() - 0.5) * 2,
          change: stockData[selectedStock].change + (Math.random() - 0.5) * 0.5,
          timestamp: new Date()
        }
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [selectedStock]);

  return { realTimeData };
};
