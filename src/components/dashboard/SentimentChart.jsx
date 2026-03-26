import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../common/GlassCard';
import { Activity } from 'lucide-react';

const SentimentChart = ({ history }) => {
  const points = useMemo(() => {
    // Need at least 2 points to draw a trend
    if (history.length < 2) return null;
    
    // Map emotions to numeric values for the trend
    const emotionValues = {
      'Happy': 100,
      'Excited': 90,
      'Neutral': 50,
      'Thinking': 40,
      'Worried': 30,
      'Anxious': 20,
      'Surprised': 80,
    };

    // Take last 10 entries and reverse to get chronological order
    const lastEntries = [...history].slice(0, 10).reverse();
    return lastEntries.map((e, i) => ({
      x: (i / (lastEntries.length - 1)) * 100,
      y: 100 - (emotionValues[e.label] || 50),
      color: e.color
    }));
  }, [history]);

  if (!points) return (
    <GlassCard className="col-span-12 p-10 flex flex-col items-center justify-center min-h-[150px] border-dashed border-white/5 opacity-30">
        <Activity size={32} className="mb-4" />
        <p className="text-[10px] font-black uppercase tracking-[0.5em]">Awaiting_Trend_Data</p>
    </GlassCard>
  );

  const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;

  return (
    <GlassCard className="col-span-12 p-12 overflow-hidden relative group">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                <Activity size={18} />
            </div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.6em] text-gray-700">Sentiment_Velocity_Flow</h4>
        </div>
        <div className="flex items-center gap-6">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">Stable</span>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>

      <div className="relative h-32 w-full mt-10">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="100%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Area under curve */}
          <motion.path
            d={`${pathD} L 100,100 L 0,100 Z`}
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            fill="url(#chartGradient)"
          />

          {/* Flowing Path */}
          <motion.path
            d={pathD}
            fill="none"
            stroke="#6366f1"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Points */}
          {points.map((p, i) => (
            <motion.circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="2"
              className="fill-indigo-400"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
                <title>{p.label}</title>
            </motion.circle>
          ))}
        </svg>
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
    </GlassCard>
  );
};

export default SentimentChart;
