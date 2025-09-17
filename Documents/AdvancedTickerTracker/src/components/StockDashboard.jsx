import React, { useState, useEffect } from "react";
import * as tf from "@tensorflow/tfjs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";

/**
 * StockDashboard Component
 * Features:
 * - Displays random stock data (simulating live updates)
 * - Shows trend prediction using TensorFlow.js (simple moving average)
 * - Interactive chart with Recharts
 * - Trend icons from lucide-react
 * - Animations with Framer Motion
 */
export default function StockDashboard() {
  const [data, setData] = useState([]);
  const [prediction, setPrediction] = useState(null);

  // Generate random stock prices (mock API / live feed)
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const nextPrice =
          prev.length > 0
            ? prev[prev.length - 1].price + (Math.random() - 0.5) * 5
            : 100;
        return [
          ...prev,
          {
            time: new Date().toLocaleTimeString(),
            price: parseFloat(nextPrice.toFixed(2)),
          },
        ].slice(-20); // keep only last 20 points
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Simple AI prediction using TensorFlow.js
  useEffect(() => {
    if (data.length < 5) return;

    const prices = data.map((d) => d.price);
    const input = tf.tensor2d([prices.slice(-5)]);
    const avg = input.mean().arraySync();

    setPrediction(avg > prices[prices.length - 1] ? "up" : "down");
  }, [data]);

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <motion.h1
        className="text-3xl font-bold mb-6 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        📈 Advanced Stock Dashboard
      </motion.h1>

      {/* Stock Chart */}
      <div className="bg-gray-800 p-4 rounded-2xl shadow-lg">
        <LineChart
          width={800}
          height={400}
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="time" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#4ade80"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </div>

      {/* Prediction */}
      <motion.div
        className="mt-6 flex justify-center items-center space-x-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <span className="text-xl font-semibold">Prediction:</span>
        {prediction === "up" ? (
          <span className="flex items-center text-green-400 text-2xl">
            <TrendingUp className="mr-2" /> Uptrend
          </span>
        ) : prediction === "down" ? (
          <span className="flex items-center text-red-400 text-2xl">
            <TrendingDown className="mr-2" /> Downtrend
          </span>
        ) : (
          <span className="text-gray-400">Calculating...</span>
        )}
      </motion.div>
    </div>
  );
}
