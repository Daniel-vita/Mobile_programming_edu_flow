export type CourseStatus = 'da-iniziare' | 'in-corso' | 'completato';
export type Priority = 'bassa' | 'media' | 'alta';
export type ExamStatus = 'programmato' | 'completato' | 'annullato';
export type TaskType = 'attività' | 'obiettivo';

export interface Course {
  id: string;
  name: string;
  professor: string;
  semester: string;
  cfu: number;
  description: string;
  status: CourseStatus;
  targetGrade?: number;
  obtainedGrade?: number;
  desiredGrade?: number;
  progress: number;
  color: string;
}

export interface Exam {
  id: string;
  title: string;
  courseId: string;
  date: string;
  type: string;
  priority: Priority;
  status: ExamStatus;
  note: string;
  grade?: number;
  isUpcoming: boolean;
}

export interface StudySession {
  id: string;
  title: string;
  courseId: string;
  date: string;
  startTime: string;
  plannedDurationMin: number;
  actualDurationMin: number;
  type: string;
  isCompleted: boolean;
  note: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  courseId: string;
  date: string;
  priority: Priority;
  isCompleted: boolean;
  estimatedTimeMin: number;
  actualTimeMin: number;
  note: string;
  type: TaskType;
}

export interface AppState {
  courses: Course[];
  exams: Exam[];
  sessions: StudySession[];
  tasks: Task[];
}
