import React from 'react';
import { Cpu as Processor } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Header = ({ isRecording }) => {
  return (
    <nav className="relative z-20 max-w-5xl mx-auto px-6 py-12 flex items-center justify-between border-b border-[#0145F210]">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#0145F2] flex items-center justify-center shadow-2xl shadow-blue-500/20">
          <Processor size={24} className="text-white" />
        </div>
        <div className="flex flex-col">
          <h1 className="font-outfit font-black text-2xl tracking-tighter leading-none text-[#0145F2] uppercase">
            Spectra<span className="opacity-50">.AI</span>
          </h1>
          <span className="text-[10px] font-bold text-blue-900/40 mt-1 uppercase tracking-[0.3em] leading-none font-mono">NODE_76_ACTIVE</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4 px-6 py-2.5 rounded-full bg-white border border-[#0145F210] shadow-sm">
        <span className={cn(
          "text-[10px] font-black uppercase tracking-[0.2em] px-2",
          isRecording ? "text-[#0145F2]" : "text-gray-300"
        )}>
          {isRecording ? "Node_Online" : "Node_Standby"}
        </span>
        <div className={`w-2 h-2 rounded-full ${isRecording ? 'bg-[#0145F2] animate-pulse shadow-[0_0_10px_#0145F2]' : 'bg-gray-100'}`} />
      </div>
    </nav>
  );
};

export default Header;
