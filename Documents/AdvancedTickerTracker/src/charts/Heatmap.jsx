import React from 'react';
import stockData from '../utils/stockData';

// A simple market heatmap grid using the mock stockData (mirrors original)
const Heatmap = ({ setSelectedStock }) => {
  return (
    <div className="lg:col-span-2 bg-black/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 text-orange-400" />
          <h3 className="text-xl font-bold">Market Heatmap</h3>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
          <span>Live Data</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {Object.entries(stockData).map(([symbol, data]) => (
          <div
            key={symbol}
            className={`p-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 ${
              data.change > 0 
                ? 'bg-gradient-to-br from-green-500/20 to-green-600/30 border border-green-500/30' 
                : 'bg-gradient-to-br from-red-500/20 to-red-600/30 border border-red-500/30'
            }`}
            onClick={() => setSelectedStock(symbol)}
          >
            <div className="font-bold text-white mb-1">{symbol}</div>
            <div className="text-sm text-gray-300">${data.price.toFixed(2)}</div>
            <div className={`text-xs font-semibold ${data.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
              {data.change > 0 ? '+' : ''}{data.change.toFixed(2)}%
            </div>
            <div className="mt-2 flex items-center space-x-1">
              <div className={`w-2 h-2 rounded-full ${data.change > 0 ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}></div>
              <div className="text-xs text-gray-400">AI: {(data.aiConfidence * 100).toFixed(0)}%</div>
            </div>
          </div>
        ))}

        {/* Additional static tiles preserved from original */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/30 border border-blue-500/30">
          <div className="font-bold text-white mb-1">SPY</div>
          <div className="text-sm text-gray-300">$445.23</div>
          <div className="text-xs font-semibold text-green-400">+0.8%</div>
          <div className="mt-2 flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <div className="text-xs text-gray-400">ETF</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-600/30 border border-yellow-500/30">
          <div className="font-bold text-white mb-1">BTC</div>
          <div className="text-sm text-gray-300">$43,257</div>
          <div className="text-xs font-semibold text-red-400">-2.3%</div>
          <div className="mt-2 flex items-center space-x-1">
            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
            <div className="text-xs text-gray-400">Crypto</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/30 border border-purple-500/30">
          <div className="font-bold text-white mb-1">VIX</div>
          <div className="text-sm text-gray-300">18.45</div>
          <div className="text-xs font-semibold text-green-400">-5.2%</div>
          <div className="mt-2 flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <div className="text-xs text-gray-400">Fear Index</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-500/20 to-indigo-600/30 border border-indigo-500/30">
          <div className="font-bold text-white mb-1">DXY</div>
          <div className="text-sm text-gray-300">103.45</div>
          <div className="text-xs font-semibold text-red-400">-0.3%</div>
          <div className="mt-2 flex items-center space-x-1">
            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
            <div className="text-xs text-gray-400">USD Index</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Heatmap;
