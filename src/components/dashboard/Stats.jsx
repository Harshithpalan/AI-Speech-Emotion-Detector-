import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Activity, Zap, Shield, TrendingUp } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const Stats = ({ history, isRecording }) => {
  const stats = useMemo(() => {
    if (history.length === 0) return null;
    
    const total = history.length;
    const emotions = history.reduce((acc, curr) => {
      acc[curr.label] = (acc[curr.label] || 0) + 1;
      return acc;
    }, {});
    
    const topEmotion = Object.entries(emotions).sort((a, b) => b[1] - a[1])[0];
    
    return {
      stability: Math.max(10, 100 - (total * 5)) + "%",
      topEmotion: topEmotion ? topEmotion[0] : "None",
      intensity: isRecording ? "84%" : "12%",
    };
  }, [history, isRecording]);

  if (!stats) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <GlassCard tilt={false} className="p-8 flex items-center gap-6 bg-white border-[#0145F210]">
        <div className="w-12 h-12 rounded-2xl bg-[#0145F205] flex items-center justify-center text-[#0145F2] border border-[#0145F210]">
          <Activity size={22} />
        </div>
        <div>
          <p className="text-[10px] font-bold text-blue-900/30 uppercase tracking-[0.2em] mb-1">Stability</p>
          <p className="text-2xl font-black text-[#0145F2] tracking-tighter">{stats.stability}</p>
        </div>
      </GlassCard>

      <GlassCard tilt={false} className="p-8 flex items-center gap-6 bg-white border-[#0145F210]">
        <div className="w-12 h-12 rounded-2xl bg-[#0145F205] flex items-center justify-center text-[#0145F2] border border-[#0145F210]">
          <TrendingUp size={22} />
        </div>
        <div>
          <p className="text-[10px] font-bold text-blue-900/30 uppercase tracking-[0.2em] mb-1">Primary State</p>
          <p className="text-2xl font-black text-[#0145F2] tracking-tighter">{stats.topEmotion}</p>
        </div>
      </GlassCard>

      <GlassCard tilt={false} className="p-8 flex items-center gap-6 bg-white border-[#0145F210]">
        <div className="w-12 h-12 rounded-2xl bg-[#0145F205] flex items-center justify-center text-[#0145F2] border border-[#0145F210]">
          <Zap size={22} />
        </div>
        <div>
          <p className="text-[10px] font-bold text-blue-900/30 uppercase tracking-[0.2em] mb-1">Signal Intensity</p>
          <p className="text-2xl font-black text-[#0145F2] tracking-tighter">{stats.intensity}</p>
        </div>
      </GlassCard>
    </div>
  );
};

export default Stats;
