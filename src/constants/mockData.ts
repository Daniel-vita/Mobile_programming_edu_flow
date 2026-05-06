import { AppState } from '../types';

export const MOCK_DATA: AppState = {
  courses: [
    {
      id: 'c1',
      name: 'Analisi Matematica I',
      professor: 'Prof. A. Turing',
      semester: 'Semestre 1',
      cfu: 9,
      description: 'Studio di funzioni e integrali.',
      status: 'in-corso',
      progress: 65,
      color: '#3525cd',
      desiredGrade: 30
    },
    {
      id: 'c2',
      name: 'Advanced Algorithms',
      professor: 'Prof. L. Torvalds',
      semester: 'Semestre 2',
      cfu: 12,
      description: 'Complessità computazionale.',
      status: 'da-iniziare',
      progress: 0,
      color: '#006a61'
    }
  ],
  exams: [
    {
      id: 'e1',
      title: 'Analisi Matematica I',
      courseId: 'c1',
      date: '2026-06-15',
      type: 'Scritto',
      priority: 'alta',
      status: 'programmato',
      note: 'Aula A3',
      isUpcoming: true
    }
  ],
  sessions: [
    {
      id: 's1',
      title: 'Ripasso Integrali',
      courseId: 'c1',
      date: '2026-05-06',
      startTime: '10:00',
      plannedDurationMin: 120,
      actualDurationMin: 0,
      type: 'Esercizi',
      isCompleted: false,
      note: ''
    }
  ],
  tasks: [
    {
      id: 't1',
      title: 'Ripasso Anatomia I',
      description: 'Sistema Nervoso Centrale',
      courseId: 'all',
      date: '2026-05-06',
      priority: 'alta',
      isCompleted: false,
      estimatedTimeMin: 45,
      actualTimeMin: 0,
      note: '',
      type: 'attività'
    }
  ]
};
