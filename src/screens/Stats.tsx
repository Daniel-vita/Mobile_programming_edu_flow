import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../store/AppContext';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

export const Stats: React.FC = () => {
  const { courses, exams, tasks } = useApp();

  const totalCfu = courses.reduce((sum, c) => sum + c.cfu, 0);
  const completedExams = exams.filter(e => e.status === 'completato').length;
  const avgGrade = exams.filter(e => e.grade).reduce((sum, e) => sum + (e.grade || 0), 0) / (exams.filter(e => e.grade).length || 1);

  const courseData = courses.map(c => ({
    name: c.name.split(' ')[0],
    progress: c.progress,
    color: c.color
  }));

  const pieData = [
    { name: 'Completati', value: completedExams, fill: '#006a61' },
    { name: 'Futuri', value: exams.filter(e => e.status === 'programmato').length, fill: '#3525cd' },
    { name: 'Annullati', value: exams.filter(e => e.status === 'annullato').length, fill: '#ba1a1a' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-surface-container-high card-shadow">
          <p className="text-body-sm text-on-surface-variant">Totale CFU</p>
          <p className="font-display text-display-lg text-primary">{totalCfu}</p>
        </div>
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-surface-container-high card-shadow">
          <p className="text-body-sm text-on-surface-variant">Media Voti</p>
          <p className="font-display text-display-lg text-secondary">{avgGrade.toFixed(1)}</p>
        </div>
      </div>

      <section className="bg-surface-container-lowest p-6 rounded-xl border border-surface-container-high card-shadow space-y-4">
        <h3 className="font-display text-title-sm font-bold">Progresso Corsi</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={courseData}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <YAxis hide domain={[0, 100]} />
              <Bar dataKey="progress" radius={[4, 4, 0, 0]}>
                {courseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="bg-surface-container-lowest p-6 rounded-xl border border-surface-container-high card-shadow flex flex-col items-center">
        <h3 className="font-display text-title-sm font-bold w-full mb-4">Stato Esami</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-4 mt-2">
          {pieData.map(d => (
            <div key={d.name} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.fill }}></div>
              <span className="text-body-sm text-on-surface-variant">{d.name}</span>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};
