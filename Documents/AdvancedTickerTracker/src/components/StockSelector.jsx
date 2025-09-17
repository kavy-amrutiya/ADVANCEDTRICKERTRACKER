import React from 'react';
import stockData from '../utils/stockData';

const StockSelector = ({ selectedStock, setSelectedStock }) => {
  return (
    <div className="flex justify-center mb-8">
      <div className="flex bg-black/30 rounded-full p-1 backdrop-blur-xl border border-white/10">
        {Object.keys(stockData).map((symbol) => (
          <button
            key={symbol}
            onClick={() => setSelectedStock(symbol)}
            className={`px-6 py-3 rounded-full transition-all duration-300 font-semibold ${
              selectedStock === symbol
                ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-white shadow-lg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {symbol}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StockSelector;
