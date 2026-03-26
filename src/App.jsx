import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { detectEmotion } from './utils/emotionDetector';

// Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ControlHub from './components/dashboard/ControlHub';
import Analytics from './components/dashboard/Analytics';
import Transcript from './components/dashboard/Transcript';
import History from './components/dashboard/History';
import Stats from './components/dashboard/Stats';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 60, opacity: 0, scale: 0.9 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', damping: 20, stiffness: 80 },
  },
};

export default function App() {
  const {
    transcript,
    isRecording,
    error,
    startRecording,
    stopRecording,
    clearTranscript
  } = useSpeechRecognition();

  const [history, setHistory] = useState([]);
  const [sessionStartTime, setSessionStartTime] = useState(null);

  const emotionResult = useMemo(() => detectEmotion(transcript), [transcript]);

  useEffect(() => {
    if (transcript && emotionResult.label !== 'Neutral') {
      const lastEntry = history[0];
      if (!lastEntry || lastEntry.label !== emotionResult.label) {
        setHistory(prev => [{
          label: emotionResult.label,
          icon: emotionResult.icon,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          color: emotionResult.color,
          bg: emotionResult.bg,
          id: Date.now()
        }, ...prev].slice(0, 15));
      }
    }
  }, [emotionResult.label, transcript]);

  useEffect(() => {
    if (isRecording && !sessionStartTime) {
      setSessionStartTime(Date.now());
    }
  }, [isRecording]);

  const handleReset = () => {
    clearTranscript();
    setHistory([]);
    setSessionStartTime(null);
  };

  const wordCount = transcript ? transcript.trim().split(/\s+/).length : 0;
  const sessionDuration = sessionStartTime ? Math.floor((Date.now() - sessionStartTime) / 1000) : 0;

  return (
    <div className="min-h-screen bg-[#EDF1F5] text-[#1E293B] selection:bg-[#0145F2]/20 overflow-x-hidden pb-20">
      <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,#0145F210_0%,transparent_70%)] opacity-50" />
      <div className="fixed inset-0 z-0 bg-[linear-gradient(rgba(1,69,242,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(1,69,242,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_90%)]" />
      
      <Header isRecording={isRecording} />

      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-6 py-10"
      >
        <motion.div variants={itemVariants} className="mb-16 text-center">
          <h1 className="text-6xl lg:text-8xl font-black mb-6 text-[#0145F2] tracking-[-0.04em] drop-shadow-sm transform-gpu">
            Cognitive <span className="opacity-20">Spectrum.</span>
          </h1>
          <p className="text-[#0145F2] text-[11px] lg:text-[13px] max-w-xl mx-auto font-black uppercase tracking-[0.4em] opacity-40">
            Precision Acoustic Intelligence // Node_76
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div variants={itemVariants} className="mb-6">
          <Stats history={history} isRecording={isRecording} />
        </motion.div>

        {/* 2-Column Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Column: Control */}
          <div className="lg:col-span-1 h-full">
            <ControlHub 
              isRecording={isRecording} 
              startRecording={startRecording} 
              stopRecording={stopRecording} 
              handleReset={handleReset} 
            />
          </div>

          {/* Right Column: Data */}
          <div className="lg:col-span-2 space-y-6">
            <Analytics emotionResult={emotionResult} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Transcript transcript={transcript} isRecording={isRecording} />
              <History history={history} />
            </div>
          </div>
        </div>
      </motion.main>

      <Footer isRecording={isRecording} />
    </div>
  );
}
