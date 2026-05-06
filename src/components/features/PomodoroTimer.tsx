import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn, formatDuration } from '../../lib/utils';

export const PomodoroTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'study' | 'break'>('study');

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      const nextMode = mode === 'study' ? 'break' : 'study';
      setMode(nextMode);
      setTimeLeft(nextMode === 'study' ? 25 * 60 : 5 * 60);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'study' ? 25 * 60 : 5 * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((mode === 'study' ? 25 * 60 : 5 * 60) - timeLeft) / (mode === 'study' ? 25 * 60 : 5 * 60) * 100;

  return (
    <div className="bg-surface-container-lowest p-6 rounded-2xl card-shadow border border-surface-container-high flex flex-col items-center">
      <div className="flex gap-2 mb-6 bg-surface-container p-1 rounded-full">
        <button 
          onClick={() => { setMode('study'); setTimeLeft(25 * 60); setIsActive(false); }}
          className={cn("px-4 py-1 rounded-full font-display text-label-sm transition-all", mode === 'study' ? "bg-primary text-on-primary shadow-sm" : "text-on-surface-variant")}
        >
          Studio
        </button>
        <button 
          onClick={() => { setMode('break'); setTimeLeft(5 * 60); setIsActive(false); }}
          className={cn("px-4 py-1 rounded-full font-display text-label-sm transition-all", mode === 'break' ? "bg-secondary text-on-secondary shadow-sm" : "text-on-surface-variant")}
        >
          Pausa
        </button>
      </div>

      <div className="relative w-48 h-48 flex items-center justify-center">
         <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle cx="96" cy="96" r="80" fill="none" stroke="currentColor" strokeWidth="8" className="text-surface-container" />
            <circle 
              cx="96" cy="96" r="80" fill="none" stroke="currentColor" strokeWidth="8" 
              className={cn("transition-all duration-300", mode === 'study' ? "text-primary" : "text-secondary")}
              strokeDasharray={2 * Math.PI * 80}
              strokeDashoffset={2 * Math.PI * 80 * (1 - progress / 100)}
              strokeLinecap="round"
            />
         </svg>
         <div className="text-center z-10">
            <span className="font-display text-[40px] font-bold text-on-surface tabular-nums">
              {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
            </span>
            <p className="text-body-sm text-on-surface-variant font-medium">{mode === 'study' ? 'Tempo di studio' : 'Tempo di riposo'}</p>
         </div>
      </div>

      <div className="flex gap-4 mt-8 w-full">
        <button 
          onClick={toggleTimer}
          className={cn(
            "flex-1 h-12 rounded-full font-display font-bold shadow-md transition-all active:scale-95 flex items-center justify-center gap-2",
            isActive ? "bg-surface-container text-on-surface border border-outline-variant" : "bg-primary text-on-primary"
          )}
        >
          <span className="material-symbols-outlined">{isActive ? 'pause' : 'play_arrow'}</span>
          {isActive ? 'Pausa' : 'Avvia'}
        </button>
        <button 
          onClick={resetTimer}
          className="w-12 h-12 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center active:rotate-180 transition-all duration-500"
        >
          <span className="material-symbols-outlined">restart_alt</span>
        </button>
      </div>
    </div>
  );
};
