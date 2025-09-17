import React, { useState, useMemo } from 'react';
import Header from './Header';
import StockSelector from './StockSelector';
import AreaMarketChart from '../charts/AreaMarketChart';
import PredictionsGrid from './PredictionsGrid';
import NeuralNetworkViz from '../visualizations/NeuralNetworkViz';
import PricePanel from './PricePanel';
import ChatAssistant from './ChatAssistant';
import RadarAnalysis from '../charts/RadarAnalysis';
import Heatmap from './Heatmap';
import NewsFeed from './NewsFeed';
import AnalyticsTiles from './AnalyticsTiles';
import MetricsGrid from './MetricsGrid';
import stockData from '../utils/stockData';
import { useMarketData } from '../hooks/useMarketData';
import { useRealtimeData } from '../hooks/useRealtimeData';
import { simulatePredictions } from '../services/predictionService';
import { Cpu } from 'lucide-react';

const AdvancedTickerTracker = () => {
  const [selectedStock, setSelectedStock] = useState('AAPL');
  const [chatMessages, setChatMessages] = useState([]);
  const [predictions, setPredictions] = useState({});
  const [sentiment] = useState({ bullish: 65, bearish: 35 });
  const { marketData } = useMarketData(selectedStock);
  const { realTimeData } = useRealtimeData(selectedStock);
  const [isLoading, setIsLoading] = useState(false);

  // generate predictions when selectedStock changes
  React.useEffect(() => {
    let mounted = true;
    const generate = async () => {
      setIsLoading(true);
      const p = await simulatePredictions(selectedStock);
      if (mounted) setPredictions(p);
      setIsLoading(false);
    };
    generate();
    return () => { mounted = false; };
  }, [selectedStock]);

  const radarData = useMemo(() => ([
    { subject: 'Momentum', A: stockData[selectedStock].momentum * 100, fullMark: 100 },
    { subject: 'Sentiment', A: stockData[selectedStock].sentiment * 100, fullMark: 100 },
    { subject: 'AI Confidence', A: stockData[selectedStock].aiConfidence * 100, fullMark: 100 },
    { subject: 'Volatility', A: (1 - stockData[selectedStock].volatility) * 100, fullMark: 100 },
    { subject: 'Volume', A: 75, fullMark: 100 },
    { subject: 'Technical', A: stockData[selectedStock].rsi, fullMark: 100 }
  ]), [selectedStock]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <Header />

      <div className="pt-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            AI-Powered Market Intelligence
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Advanced neural networks, real-time sentiment analysis, and predictive modeling
          </p>
        </div>

        <StockSelector selectedStock={selectedStock} setSelectedStock={setSelectedStock} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 bg-black/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">{selectedStock}</h3>
                <div className="flex items-center space-x-4">
                  <span className="text-4xl font-bold text-cyan-400">
                    ${realTimeData[selectedStock]?.price?.toFixed(2) || stockData[selectedStock].price.toFixed(2)}
                  </span>
                  <span className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-semibold ${
                    stockData[selectedStock].change > 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {stockData[selectedStock].change > 0 ? '+' : ''}{stockData[selectedStock].change.toFixed(2)} ({((stockData[selectedStock].change / stockData[selectedStock].price) * 100).toFixed(2)}%)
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

            <AreaMarketChart marketData={marketData} />

            <PredictionsGrid predictions={predictions} selectedStock={selectedStock} stockData={stockData} />
          </div>

          <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <div className="flex items-center space-x-3 mb-6">
              <Cpu className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-bold">Neural Network</h3>
            </div>

            <NeuralNetworkViz />

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Model Accuracy</span>
                <span className="text-sm font-semibold text-green-400">94.7%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Training Epochs</span>
                <span className="text-sm font-semibold text-cyan-400">2,847</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Last Updated</span>
                <span className="text-sm font-semibold text-purple-400">2.3s ago</span>
              </div>
            </div>
          </div>
        </div>

        <AnalyticsTiles selectedStock={selectedStock} stockData={stockData} sentiment={sentiment} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <ChatAssistant selectedStock={selectedStock} chatMessages={chatMessages} setChatMessages={setChatMessages} />
          <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <div className="flex items-center space-x-3 mb-6">
              <h3 className="text-xl font-bold">Multi-Dimensional Analysis</h3>
            </div>

            <RadarAnalysis radarData={radarData} />

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{(stockData[selectedStock].momentum * 100).toFixed(0)}%</div>
                <div className="text-xs text-gray-400">Momentum Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">{(stockData[selectedStock].sentiment * 100).toFixed(0)}%</div>
                <div className="text-xs text-gray-400">Sentiment Score</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Heatmap setSelectedStock={setSelectedStock} />
          <NewsFeed />
        </div>

        <MetricsGrid />

        <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-6 border border-white/10 text-center">
          <div className="flex items-center justify-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">Neural Network: Active</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">Data Feed: Live</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">AI Analysis: Real-time</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">Predictions: Updated</span>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500">
            Powered by Advanced Neural Networks • TensorFlow.js • Real-time Market Data • Sentiment Analysis
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedTickerTracker;
