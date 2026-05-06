import React from 'react';
import { cn } from '../../lib/utils';

interface NavItemProps {
  icon: string;
  label: string;
  isActive?: boolean;
  onClick: () => void;
  isFab?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, onClick, isFab }) => {
  if (isFab) {
    return (
      <button 
        onClick={onClick}
        className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-full px-4 py-1 active:scale-90 transition-all duration-150 shadow-md"
      >
        <span className="material-symbols-outlined fill text-[24px] tracking-normal">{icon}</span>
        <span className="font-display font-bold text-[10px] mt-0.5">{label}</span>
      </button>
    );
  }

  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center p-2 rounded-lg min-w-[64px] transition-all duration-150 active:scale-95",
        isActive ? "text-primary" : "text-on-surface-variant hover:bg-surface-container-high"
      )}
    >
      <span className={cn("material-symbols-outlined text-[24px] mb-1 tracking-normal", isActive && "fill")}>{icon}</span>
      <span className="font-display text-[10px] font-medium">{label}</span>
    </button>
  );
};

interface BottomNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface-container-lowest border-t border-outline-variant shadow-sm rounded-t-xl lg:hidden">
      <NavItem icon="dashboard" label="Home" isActive={currentTab === 'dashboard'} onClick={() => onTabChange('dashboard')} />
      <NavItem icon="school" label="Corsi" isActive={currentTab === 'courses'} onClick={() => onTabChange('courses')} />
      <NavItem icon="event_note" label="Esami" isActive={currentTab === 'exams'} onClick={() => onTabChange('exams')} isFab={currentTab === 'exams'} />
      <NavItem icon="menu_book" label="Studio" isActive={currentTab === 'study'} onClick={() => onTabChange('study')} />
      <NavItem icon="leaderboard" label="Stats" isActive={currentTab === 'stats'} onClick={() => onTabChange('stats')} />
    </nav>
  );
};
