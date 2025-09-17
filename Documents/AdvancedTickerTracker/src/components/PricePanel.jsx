import React from 'react';
import { TrendingUp, TrendingDown, Cpu } from 'lucide-react';

const PricePanel = ({ selectedStock, stockData, realTimeData }) => {
  const currentPrice = realTimeData[selectedStock]?.price ?? stockData[selectedStock].price;
  const isUp = stockData[selectedStock].change > 0;

  return (
    <div className="lg:col-span-2 bg-black/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-3xl font-bold text-white mb-2">{selectedStock}</h3>
          <div className="flex items-center space-x-4">
            <span className="text-4xl font-bold text-cyan-400">
              ${currentPrice.toFixed(2)}
            </span>
            <span className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-semibold ${
              isUp ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {isUp ? '+' : ''}{stockData[selectedStock].change.toFixed(2)} ({((stockData[selectedStock].change / stockData[selectedStock].price) * 100).toFixed(2)}%)
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-400 mb-1">AI Confidence</div>
          <div className="text-2xl font-bold text-purple-400">
            {(stockData[selectedStock].aiConfidence * 100).toFixed(1)}%
          </div>
        </div>
      </div>

      {/* placeholder div for chart handled outside */}
      <div className="h-64 mb-6" />
      
      {/* Predictions grid placeholder handled outside */}
    </div>
  );
};

export default PricePanel;
