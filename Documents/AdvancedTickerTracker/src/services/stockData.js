// Centralized mock stock data used across app (mirrors original)
const stockData = {
  AAPL: { 
    price: 178.25, 
    change: 2.45, 
    volume: 45623000, 
    marketCap: '2.8T',
    beta: 1.24,
    rsi: 62.3,
    vwap: 177.82,
    sentiment: 0.72,
    aiConfidence: 0.89,
    volatility: 0.23,
    momentum: 0.67
  },
  GOOGL: { 
    price: 138.45, 
    change: -1.23, 
    volume: 28451000, 
    marketCap: '1.7T',
    beta: 1.05,
    rsi: 45.7,
    vwap: 139.12,
    sentiment: 0.58,
    aiConfidence: 0.76,
    volatility: 0.28,
    momentum: -0.12
  },
  TSLA: { 
    price: 242.68, 
    change: 8.92, 
    volume: 89234000, 
    marketCap: '771B',
    beta: 2.01,
    rsi: 78.2,
    vwap: 240.15,
    sentiment: 0.81,
    aiConfidence: 0.92,
    volatility: 0.45,
    momentum: 0.89
  },
  MSFT: { 
    price: 378.92, 
    change: 4.67, 
    volume: 34567000, 
    marketCap: '2.8T',
    beta: 0.89,
    rsi: 58.9,
    vwap: 377.23,
    sentiment: 0.69,
    aiConfidence: 0.85,
    volatility: 0.21,
    momentum: 0.45
  }
};

export default stockData;
