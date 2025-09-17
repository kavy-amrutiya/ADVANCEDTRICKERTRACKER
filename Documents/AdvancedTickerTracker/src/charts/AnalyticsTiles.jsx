import React from 'react';
import { Activity, Brain, BarChart3, DollarSign } from 'lucide-react';

const AnalyticsTiles = ({ selectedStock, stockData, sentiment }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
        <div className="flex items-center space-x-3 mb-4">
          <Activity className="w-5 h-5 text-green-400" />
          <h4 className="font-semibold">Technical</h4>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-gray-400">RSI</span>
            <span className="font-semibold text-yellow-400">{stockData[selectedStock].rsi.toFixed(1)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-400">Beta</span>
            <span className="font-semibold text-blue-400">{stockData[selectedStock].beta}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-400">VWAP</span>
            <span className="font-semibold text-green-400">${stockData[selectedStock].vwap.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
        <div className="flex items-center space-x-3 mb-4">
          <Brain className="w-5 h-5 text-purple-400" />
          <h4 className="font-semibold">Sentiment</h4>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Bullish</span>
            <div className="flex items-center space-x-2">
              <div className="w-16 h-2 bg-gray-700 rounded-full">
                <div className="h-2 bg-green-400 rounded-full" style={{ width: `${sentiment.bullish}%` }}></div>
              </div>
              <span className="text-sm font-semibold text-green-400">{sentiment.bullish}%</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Bearish</span>
            <div className="flex items-center space-x-2">
              <div className="w-16 h-2 bg-gray-700 rounded-full">
                <div className="h-2 bg-red-400 rounded-full" style={{ width: `${sentiment.bearish}%` }}></div>
              </div>
              <span className="text-sm font-semibold text-red-400">{sentiment.bearish}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
        <div className="flex items-center space-x-3 mb-4">
          <BarChart3 className="w-5 h-5 text-cyan-400" />
          <h4 className="font-semibold">Volume</h4>
        </div>
        <div className="space-y-3">
          <div>
            <div className="text-2xl font-bold text-cyan-400">{(stockData[selectedStock].volume / 1000000).toFixed(1)}M</div>
            <div className="text-xs text-gray-400">24h Volume</div>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-400">Avg Volume</span>
            <span className="font-semibold text-gray-300">32.4M</span>
          </div>
        </div>
      </div>

      <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
        <div className="flex items-center space-x-3 mb-4">
          <DollarSign className="w-5 h-5 text-yellow-400" />
          <h4 className="font-semibold">Market Cap</h4>
        </div>
        <div className="space-y-3">
          <div>
            <div className="text-2xl font-bold text-yellow-400">{stockData[selectedStock].marketCap}</div>
            <div className="text-xs text-gray-400">Total Value</div>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-400">Rank</span>
            <span className="font-semibold text-gray-300">#2</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsTiles;
