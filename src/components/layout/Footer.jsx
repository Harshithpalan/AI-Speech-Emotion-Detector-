import React from 'react';
import { motion } from 'framer-motion';

const Footer = ({ isRecording }) => {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-fit"
    >
      <div className="flex items-center gap-8 px-8 py-3 rounded-2xl bg-white/80 backdrop-blur-xl border border-[#0145F210] shadow-2xl shadow-blue-500/10">
        <div className="flex items-center gap-3 pr-6 border-r border-[#0145F210]">
          <div className="w-2 h-2 rounded-full bg-[#0145F2] shadow-[0_0_10px_#0145F2]" />
          <span className="text-[11px] font-black tracking-[0.2em] uppercase text-[#0145F2] opacity-40">SYST_KRNL</span>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-[#0145F2] font-mono tracking-tighter uppercase">{isRecording ? "Flowing_State" : "Idle_Matrix"}</span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
