import React, { createContext, useContext, useState, useEffect } from 'react';
import { Course, Exam, StudySession, Task, AppState } from '../types';
import { MOCK_DATA } from '../constants/mockData';

interface AppContextType extends AppState {
  addCourse: (course: Course) => void;
  updateCourse: (course: Course) => void;
  deleteCourse: (id: string) => void;
  addExam: (exam: Exam) => void;
  updateExam: (exam: Exam) => void;
  deleteExam: (id: string) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  addSession: (session: StudySession) => void;
  updateSession: (session: StudySession) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('eduflow_state');
    return saved ? JSON.parse(saved) : MOCK_DATA;
  });

  useEffect(() => {
    localStorage.setItem('eduflow_state', JSON.stringify(state));
  }, [state]);

  const addCourse = (course: Course) => setState(prev => ({ ...prev, courses: [...prev.courses, course] }));
  const updateCourse = (course: Course) => setState(prev => ({ ...prev, courses: prev.courses.map(c => c.id === course.id ? course : c) }));
  const deleteCourse = (id: string) => setState(prev => ({ ...prev, courses: prev.courses.filter(c => c.id !== id) }));

  const addExam = (exam: Exam) => setState(prev => ({ ...prev, exams: [...prev.exams, exam] }));
  const updateExam = (exam: Exam) => setState(prev => ({ ...prev, exams: prev.exams.map(e => e.id === exam.id ? exam : e) }));
  const deleteExam = (id: string) => setState(prev => ({ ...prev, exams: prev.exams.filter(e => e.id !== id) }));

  const addTask = (task: Task) => setState(prev => ({ ...prev, tasks: [...prev.tasks, task] }));
  const updateTask = (task: Task) => setState(prev => ({ ...prev, tasks: prev.tasks.map(t => t.id === task.id ? task : t) }));
  const deleteTask = (id: string) => setState(prev => ({ ...prev, tasks: prev.tasks.filter(t => t.id !== id) }));

  const addSession = (session: StudySession) => setState(prev => ({ ...prev, sessions: [...prev.sessions, session] }));
  const updateSession = (session: StudySession) => setState(prev => ({ ...prev, sessions: prev.sessions.map(s => s.id === session.id ? session : s) }));

  return (
    <AppContext.Provider value={{
      ...state,
      addCourse, updateCourse, deleteCourse,
      addExam, updateExam, deleteExam,
      addTask, updateTask, deleteTask,
      addSession, updateSession
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
