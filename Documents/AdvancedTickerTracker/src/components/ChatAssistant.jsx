import React, { useState } from 'react';
import { Bot, MessageSquare, Send } from 'lucide-react';
import stockData from '../utils/stockData';

const ChatAssistant = ({ selectedStock, chatMessages, setChatMessages }) => {
  const [chatInput, setChatInput] = useState('');
  const [sentiment] = useState({ bullish: 65, bearish: 35 });

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage = { type: 'user', content: chatInput, timestamp: new Date() };
    setChatMessages(prev => [...prev, userMessage]);
    const query = chatInput;
    setChatInput('');

    // Simulate AI response (same logic as original)
    setTimeout(() => {
      const aiResponses = [
        `Based on advanced technical analysis of ${selectedStock}, I detect strong bullish momentum with RSI at ${stockData[selectedStock].rsi.toFixed(1)}. The neural network confidence is ${(stockData[selectedStock].aiConfidence * 100).toFixed(1)}%.`,
        `Market sentiment analysis shows ${(sentiment.bullish)}% bullish indicators. My deep learning models suggest a ${Math.random() > 0.5 ? 'positive' : 'negative'} trend for the next 24 hours.`,
        `Volume analysis indicates ${stockData[selectedStock].volume.toLocaleString()} shares traded. The VWAP suggests ${stockData[selectedStock].vwap > stockData[selectedStock].price ? 'accumulation' : 'distribution'} phase.`,
        `Multi-timeframe analysis reveals significant support at $${(stockData[selectedStock].price * 0.95).toFixed(2)} and resistance at $${(stockData[selectedStock].price * 1.05).toFixed(2)}.`
      ];

      const aiMessage = {
        type: 'ai',
        content: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        timestamp: new Date()
      };

      setChatMessages(prev => [...prev, aiMessage]);
    }, 1500);
  };

  return (
    <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
      <div className="flex items-center space-x-3 mb-6">
        <Bot className="w-6 h-6 text-green-400" />
        <h3 className="text-xl font-bold">AI Assistant</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-green-400">Online</span>
        </div>
      </div>

      <div className="h-64 overflow-y-auto mb-4 space-y-3 bg-black/30 rounded-2xl p-4">
        {chatMessages.length === 0 && (
          <div className="text-center text-gray-400 py-8">
            <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Ask me anything about {selectedStock}!</p>
          </div>
        )}
        {chatMessages.map((message, index) => (
          <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
              message.type === 'user' 
                ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-white' 
                : 'bg-gray-700 text-gray-100'
            }`}>
              <p className="text-sm">{message.content}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex space-x-3">
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask about predictions, analysis, or trends..."
          className="flex-1 bg-black/30 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400"
        />
        <button
          onClick={handleSendMessage}
          disabled={!chatInput.trim()}
          className="bg-gradient-to-r from-cyan-400 to-purple-500 text-white p-3 rounded-2xl hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ChatAssistant;
