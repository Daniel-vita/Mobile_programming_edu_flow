import React from 'react';

interface TopBarProps {
  title: string;
}

export const TopBar: React.FC<TopBarProps> = ({ title }) => {
  return (
    <header className="fixed top-0 w-full bg-surface z-50 flex items-center justify-between px-4 h-16 border-b border-surface-container-high lg:border-none">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center overflow-hidden border border-outline-variant/30 shadow-sm">
          <span className="material-symbols-outlined text-sm">person</span>
        </div>
        <h1 className="font-display font-bold text-headline-md text-primary tracking-tight">{title}</h1>
      </div>
      <button className="text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full transition-all active:scale-95">
        <span className="material-symbols-outlined">search</span>
      </button>
    </header>
  );
};
