import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3 } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import GlassCard from '../common/GlassCard';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const EmotionBadge = ({ emotion }) => {
  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -20, opacity: 0 }}
      className={cn(
        "px-6 py-4 rounded-[24px] flex items-center gap-5 border shadow-xl shadow-blue-500/[0.05]",
        emotion.bg,
        emotion.color,
        "border-[#0145F220]"
      )}
    >
      <span className="text-3xl">{emotion.icon}</span>
      <div className="flex flex-col">
        <span className="text-[9px] uppercase font-black opacity-30 tracking-[0.3em]">Detection</span>
        <span className="tracking-tighter text-xl font-black">{emotion.label}</span>
      </div>
    </motion.div>
  );
};

const Analytics = ({ emotionResult }) => {
  return (
    <GlassCard className="p-8 flex items-center justify-between bg-white border-[#0145F210] h-fit shadow-blue-500/5">
      <div className="flex items-center gap-8">
        <div className="w-14 h-14 rounded-2xl bg-[#0145F205] flex items-center justify-center text-[#0145F2] border border-[#0145F210]">
          <BarChart3 size={24} />
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0145F2] opacity-40">Session_Analytics_Node</h4>
          <div className="flex gap-6">
            {emotionResult.confidence?.slice(0, 3).map((conf, i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="h-1.5 w-16 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${conf.percent}%` }}
                    className="h-full rounded-full bg-[#0145F2]" 
                  />
                </div>
                <span className="text-[9px] font-bold text-blue-900/40 uppercase tracking-widest">{conf.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <EmotionBadge key={emotionResult.label} emotion={emotionResult} />
      </AnimatePresence>
    </GlassCard>
  );
};

export default Analytics;
