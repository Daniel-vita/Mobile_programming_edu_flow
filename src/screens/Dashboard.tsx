import React from 'react';
import { useApp } from '../store/AppContext';
import { motion } from 'motion/react';

export const Dashboard: React.FC = () => {
  const { courses, exams, tasks, sessions } = useApp();
  
  const upcomingExamsCount = exams.filter(e => e.isUpcoming).length;
  const completedTasksCount = tasks.filter(t => t.isCompleted).length;
  const todaySessions = sessions.filter(s => s.date === new Date().toISOString().split('T')[0]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <section>
        <h2 className="font-display text-headline-md font-bold text-on-surface">Bentornato, Marco!</h2>
        <p className="text-on-surface-variant">Hai {todaySessions.length} sessioni pianificate per oggi. Buon lavoro.</p>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface-container-lowest p-4 rounded-xl card-shadow border border-surface-container-high flex flex-col gap-2">
          <div className="flex items-center gap-2 text-on-surface-variant">
            <span className="material-symbols-outlined text-sm">event_note</span>
            <span className="font-display text-[10px] font-bold uppercase tracking-wider">Prossimi Esami</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-display-lg text-primary">{upcomingExamsCount}</span>
            <span className="text-body-sm text-on-surface-variant">nei prossimi 30gg</span>
          </div>
          <div className="w-full bg-surface-container rounded-full h-1.5 mt-auto">
            <div className="bg-primary h-1.5 rounded-full" style={{ width: '40%' }}></div>
          </div>
        </div>

        <div className="bg-primary-container text-on-primary-container p-4 rounded-xl shadow-sm flex flex-col gap-2">
          <div className="flex items-center gap-2 opacity-80">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            <span className="font-display text-[10px] font-bold uppercase tracking-wider">Attività</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-display-lg">{completedTasksCount}</span>
            <span className="text-body-sm opacity-80">questa sett.</span>
          </div>
          <div className="mt-auto text-right text-[10px] opacity-80">+15% vs scorsa sett.</div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-xl card-shadow border border-surface-container-high flex flex-col gap-2 col-span-2">
          <div className="flex items-center gap-2 text-on-surface-variant">
            <span className="material-symbols-outlined text-sm">timer</span>
            <span className="font-display text-[10px] font-bold uppercase tracking-wider">Studio Programmato</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-display text-headline-md text-on-surface">18h</span>
            <div className="flex gap-1">
              <span className="w-8 h-2 rounded-full bg-primary"></span>
              <span className="w-8 h-2 rounded-full bg-primary/40"></span>
              <span className="w-8 h-2 rounded-full bg-primary/20"></span>
            </div>
          </div>
        </div>
      </div>

      {/* Suggerimento Intelligente */}
      <section className="space-y-3">
        <h3 className="font-display text-title-sm font-bold">Prossima attività consigliata</h3>
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-surface-container-high relative overflow-hidden card-shadow">
          <div className="absolute right-0 top-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8"></div>
          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <span className="bg-secondary/10 text-secondary font-display text-[10px] font-bold px-3 py-1 rounded-full uppercase">Alta Priorità</span>
              <span className="text-on-surface-variant text-body-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">schedule</span> 45 min
              </span>
            </div>
            <div>
              <h4 className="font-display text-title-sm font-bold text-on-surface">Ripasso: Anatomia I</h4>
              <p className="text-body-sm text-on-surface-variant">Sistema Nervoso Centrale. Consigliato basandosi sulle tue ultime sessioni.</p>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-primary text-on-primary font-display font-medium py-2.5 rounded-full shadow-sm active:scale-95 transition-all">Inizia Ora</button>
              <button className="flex-1 bg-surface-container text-on-surface font-display font-medium py-2.5 rounded-full border border-outline-variant active:scale-95 transition-all">Posticipa</button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
