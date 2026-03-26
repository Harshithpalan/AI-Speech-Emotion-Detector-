import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, RotateCcw } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const AudioVisualizer = ({ active }) => {
  return (
    <div className="flex items-center justify-center gap-1.5 h-24 w-full px-10 rounded-3xl bg-gray-50 border border-gray-100 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#0145F205] via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1.5 bg-[#0145F220] rounded-full"
          animate={{
            height: active ? [10, 60, 20, 50, 10] : 8,
            backgroundColor: active 
              ? ['#0145F2', '#3b82f6', '#1E293B', '#0145F2'] 
              : '#E2E8F0',
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            delay: i * 0.04,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

const ControlHub = ({ isRecording, startRecording, stopRecording, handleReset }) => {
  return (
    <GlassCard className="p-10 flex flex-col items-center justify-between h-full bg-white border-[#0145F215] shadow-2xl shadow-blue-500/[0.03]">
      <div className="w-full flex items-center justify-between mb-10">
        <span className="text-[10px] font-black text-[#0145F2] uppercase tracking-[0.4em] opacity-30">UPLINK_PROTOCOL</span>
        <div className={cn(
          "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border",
          isRecording ? "bg-[#0145F2] text-white border-[#0145F2]" : "bg-gray-50 text-gray-400 border-gray-100"
        )}>
          {isRecording ? "Active" : "Stable"}
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-6 w-full">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={isRecording ? stopRecording : startRecording}
          className={cn(
            "group relative w-full h-24 rounded-[32px] flex items-center justify-center transition-all duration-500 border-2 overflow-hidden",
            isRecording 
              ? "bg-[#0145F2] border-[#0145F2] text-white shadow-2xl shadow-blue-500/40" 
              : "bg-white border-[#0145F220] text-[#0145F2] hover:bg-[#0145F205]"
          )}
        >
          <div className="flex items-center gap-4">
            {isRecording ? <MicOff size={28} strokeWidth={2.5} /> : <Mic size={28} strokeWidth={2.5} />}
            <span className="text-sm font-black uppercase tracking-[0.2em]">
              {isRecording ? "Terminate_Session" : "Initialize_Capture"}
            </span>
          </div>
        </motion.button>
        
        {isRecording && (
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="mt-4 text-[10px] font-black text-[#0145F2] uppercase tracking-widest animate-pulse"
          >
            Encoding Real-time Data...
          </motion.p>
        )}
      </div>

      <div className="w-full mt-10 space-y-10">
        <AudioVisualizer active={isRecording} />
        <div className="flex items-center justify-between pt-6 border-t border-gray-50">
          <button 
            onClick={handleReset}
            className="px-8 py-4 rounded-full border-2 border-[#0145F220] text-[11px] font-black uppercase tracking-[0.2em] text-[#0145F2] hover:bg-[#0145F2] hover:text-white hover:border-[#0145F2] transition-all duration-300 flex items-center gap-3"
          >
            <RotateCcw size={14} strokeWidth={3} />
            Reset_Sys
          </button>
          <div className="text-right">
             <span className="text-[10px] font-black text-gray-200 uppercase tracking-widest block mb-1">State_Index</span>
             <span className="text-xs font-black uppercase tracking-tighter text-[#0145F2]">0x76_STABLE</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default ControlHub;
