import React from 'react';
import { Brain } from 'lucide-react';

const Header = () => {
  return (
    <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-xl border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              NeuroTracker AI
            </h1>
          </div>
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Real-time AI Analysis</span>
            </span>
            <span className="text-sm text-cyan-400">Neural Network Active</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
