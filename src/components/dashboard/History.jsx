import React from 'react';
import { History as HistoryIcon, Clock } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { motion, AnimatePresence } from 'framer-motion';

const History = ({ history }) => {
  return (
    <GlassCard className="p-8 flex flex-col h-full bg-white border-[#0145F210] shadow-blue-500/5">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-10 h-10 rounded-xl bg-[#0145F205] flex items-center justify-center text-[#0145F2] border border-[#0145F210]">
          <HistoryIcon size={18} />
        </div>
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-[#0145F2] opacity-40">Session_Vault</h3>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar min-h-[120px]">
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {history.length > 0 ? (
              history.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5 group hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm">{item.icon}</span>
                    <span className="text-xs font-bold text-gray-300">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2 opacity-40">
                    <Clock size={10} />
                    <span className="text-[9px] font-mono">{item.time}</span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-20 py-10">
                <p className="text-[10px] font-bold uppercase tracking-widest">No history recorded</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </GlassCard>
  );
};

export default History;
