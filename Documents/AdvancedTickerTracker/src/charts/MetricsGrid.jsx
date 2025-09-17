import React from 'react';
import { Database } from 'lucide-react';

const MetricsGrid = () => {
  return (
    <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10 mb-8">
      <div className="flex items-center space-x-3 mb-8">
        <Database className="w-6 h-6 text-cyan-400" />
        <h3 className="text-2xl font-bold">Advanced Performance Metrics</h3>
        <div className="flex items-center space-x-2 ml-auto">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-cyan-400">Real-time Analysis</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="text-center p-6 bg-gradient-to-br from-green-500/10 to-emerald-600/20 rounded-2xl border border-green-500/20">
          <div className="text-3xl font-bold text-green-400 mb-2">1.84</div>
          <div className="text-sm font-semibold text-white mb-1">Sharpe Ratio</div>
          <div className="text-xs text-gray-400">Risk-adjusted returns</div>
          <div className="mt-3 flex justify-center">
            <div className="w-12 h-2 bg-gray-700 rounded-full">
              <div className="w-9 h-2 bg-green-400 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="text-center p-6 bg-gradient-to-br from-blue-500/10 to-blue-600/20 rounded-2xl border border-blue-500/20">
          <div className="text-3xl font-bold text-blue-400 mb-2">0.127</div>
          <div className="text-sm font-semibold text-white mb-1">Jensen's Alpha</div>
          <div className="text-xs text-gray-400">Market outperformance</div>
          <div className="mt-3 flex justify-center">
            <div className="w-12 h-2 bg-gray-700 rounded-full">
              <div className="w-8 h-2 bg-blue-400 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="text-center p-6 bg-gradient-to-br from-orange-500/10 to-orange-600/20 rounded-2xl border border-orange-500/20">
          <div className="text-3xl font-bold text-orange-400 mb-2">-8.3%</div>
          <div className="text-sm font-semibold text-white mb-1">Max Drawdown</div>
          <div className="text-xs text-gray-400">Peak to trough decline</div>
          <div className="mt-3 flex justify-center">
            <div className="w-12 h-2 bg-gray-700 rounded-full">
              <div className="w-3 h-2 bg-orange-400 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="text-center p-6 bg-gradient-to-br from-purple-500/10 to-purple-600/20 rounded-2xl border border-purple-500/20">
          <div className="text-3xl font-bold text-purple-400 mb-2">2.31</div>
          <div className="text-sm font-semibold text-white mb-1">Information Ratio</div>
          <div className="text-xs text-gray-400">Active return vs tracking error</div>
          <div className="mt-3 flex justify-center">
            <div className="w-12 h-2 bg-gray-700 rounded-full">
              <div className="w-10 h-2 bg-purple-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsGrid;
