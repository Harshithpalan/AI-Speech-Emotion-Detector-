import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Terminal, MessageSquare } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const Transcript = ({ transcript, isRecording }) => {
  return (
    <GlassCard className="p-8 flex flex-col h-full bg-white border-[#0145F210] shadow-blue-500/5">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-10 h-10 rounded-xl bg-[#0145F205] flex items-center justify-center text-[#0145F2] border border-[#0145F210]">
          <MessageSquare size={18} />
        </div>
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-[#0145F2] opacity-40">Live_Stream</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar min-h-[120px]">
        {transcript ? (
          <p className="text-xl lg:text-2xl font-bold text-gray-100 leading-relaxed">
            {transcript}
            {isRecording && (
              <motion.span 
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="inline-block w-1.5 h-6 ml-2 bg-emerald-500 align-middle rounded-full" 
              />
            )}
          </p>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-20">
            <Mic size={32} strokeWidth={1.5} className="mb-4 text-emerald-400" />
            <p className="text-[10px] font-bold uppercase tracking-widest">Awaiting Audio Input</p>
          </div>
        )}
      </div>
    </GlassCard>
  );
};

export default Transcript;
