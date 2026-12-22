export type PortalSection =
  | 'tracking'
  | 'homework'
  | 'plans'
  | 'notes'
  | 'sozhakki';

export type HomeworkStatus = 'yapildi' | 'eksik' | 'yapilmadi';

export type DayAttendance = 'var' | 'yok' | 'izinli';

export type WeekDayKey = 'pzt' | 'sal' | 'car' | 'per' | 'cum';

export interface StudentRecord {
  id: string;
  firstName: string;
  maskedLastName: string;
  studentNo: string;
}

export interface StudentWeekEntry {
  homework: HomeworkStatus;
  attendance: Record<WeekDayKey, DayAttendance>;
  note: string;
}

export interface WeekData {
  id: string;
  label: string;
  dateRange: string;
  entries: Record<string, StudentWeekEntry>;
}

export interface GameItem {
  id: string;
  name: string;
  url: string;
  category: string;
  addedAt: string;
}

export interface HomeworkAssignment {
  id: string;
  title: string;
  weekLabel: string;
  subject: string;
  description: string;
  dueDate: string; // YYYY-MM-DD
  dueTime: string; // HH:mm
  createdAt: string;
}

export interface LessonPlan {
  id: string;
  weekNumber: number;
  weekLabel: string;
  title: string;
  subject: string;
  objectives: string;
  activities: string;
  duration: string;
  fileName?: string;
  fileContent?: string;
  fileMimeType?: string;
  fileDataUrl?: string;
  uploadedAt: string;
}

export type ResourceCategory = 'duyuru' | 'not' | 'kaynak';

export interface NoteResource {
  id: string;
  title: string;
  category: ResourceCategory;
  content: string;
  linkUrl?: string;
  linkLabel?: string;
  createdAt: string;
}

export interface ClassroomStudent {
  id: string;
  firstName: string;
  maskedLastName: string;
  handRaised: boolean;
  spokenCount: number;
}

export interface LiteraryQuote {
  id: string;
  text: string;
  author: string;
  work: string;
}

export interface PortalState {
  students: StudentRecord[];
  weeks: WeekData[];
  games: GameItem[];
  assignments: HomeworkAssignment[];
  lessonPlans: LessonPlan[];
  resources: NoteResource[];
  classroomStudents: ClassroomStudent[];
}
