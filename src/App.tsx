import React, { useState } from 'react';
import { AppProvider } from './store/AppContext';
import { TopBar } from './components/layout/TopBar';
import { BottomNav } from './components/layout/BottomNav';
import { Dashboard } from './screens/Dashboard';
import { Courses } from './screens/Courses';
import { Exams } from './screens/Exams';
import { Study } from './screens/Study';
import { Stats } from './screens/Stats';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');

  const renderScreen = () => {
    switch (currentTab) {
      case 'dashboard': return <Dashboard />;
      case 'courses': return <Courses />;
      case 'exams': return <Exams />;
      case 'study': return <Study />;
      case 'stats': return <Stats />;
      default: return <Dashboard />;
    }
  };

  const getTitle = () => {
    switch (currentTab) {
      case 'dashboard': return 'EduFlow';
      case 'courses': return 'Corsi';
      case 'exams': return 'Esami';
      case 'study': return 'Studio';
      case 'stats': return 'Statistiche';
      default: return 'EduFlow';
    }
  };

  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen">
        <TopBar title={getTitle()} />
        <main className="flex-1 px-4 pt-20 pb-28 max-w-lg mx-auto w-full">
          {renderScreen()}
        </main>
        <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
      </div>
    </AppProvider>
  );
}
