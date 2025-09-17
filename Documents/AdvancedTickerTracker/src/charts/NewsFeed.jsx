import React from 'react';
import { Sparkles } from 'lucide-react';

const NewsFeed = () => {
  const feed = [
    {
      title: "AI predicts earnings beat for AAPL",
      summary: "Machine learning models show 89% probability of positive surprise",
      time: "2m ago",
      sentiment: "bullish"
    },
    {
      title: "Neural network detects unusual volume in TSLA",
      summary: "Algorithmic analysis reveals institutional accumulation patterns",
      time: "15m ago",
      sentiment: "bullish"
    },
    {
      title: "Sentiment analysis shows bearish shift in GOOGL",
      summary: "Natural language processing of social media indicates concern",
      time: "32m ago",
      sentiment: "bearish"
    },
    {
      title: "Technical indicators align for MSFT breakout",
      summary: "Multiple timeframe analysis suggests upward momentum",
      time: "1h ago",
      sentiment: "bullish"
    }
  ];

  return (
    <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
      <div className="flex items-center space-x-3 mb-6">
        <Sparkles className="w-6 h-6 text-pink-400" />
        <h3 className="text-xl font-bold">AI News Feed</h3>
      </div>

      <div className="space-y-4 max-h-64 overflow-y-auto">
        {feed.map((news, index) => (
          <div key={index} className="p-4 bg-black/30 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-white text-sm leading-tight">{news.title}</h4>
              <div className={`w-2 h-2 rounded-full ${news.sentiment === 'bullish' ? 'bg-green-400' : 'bg-red-400'} mt-1 flex-shrink-0`}></div>
            </div>
            <p className="text-xs text-gray-400 mb-2">{news.summary}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">{news.time}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                news.sentiment === 'bullish' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {news.sentiment}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsFeed;
