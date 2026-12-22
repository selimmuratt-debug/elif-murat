import React, { useEffect, useState } from 'react';
import { LogOut, ShieldCheck } from 'lucide-react';
import { AdminLoginModal } from './components/AdminLoginModal';
import { GameSidebar } from './components/GameSidebar';
import { HomeworkBoard } from './components/HomeworkBoard';
import { LessonPlans } from './components/LessonPlans';
import { LiteraryQuotes } from './components/LiteraryQuotes';
import { LiveClock } from './components/LiveClock';
import { NotesResources } from './components/NotesResources';
import { SozHakki } from './components/SozHakki';
import { StudentTracker } from './components/StudentTracker';
import { WavingTurkishFlag } from './components/WavingTurkishFlag';
import { INITIAL_PORTAL_STATE } from './data/initialData';
import {
  HomeworkAssignment,
  LessonPlan,
  NoteResource,
  PortalSection,
  PortalState,
  StudentWeekEntry,
} from './types/portal';

const STORAGE_KEY = 'burak_turgut_portal_state_v1';
const ADMIN_SESSION_KEY = 'burak_turgut_admin_session_v1';
const PRESCHOOL_6YAS_MIGRATION_KEY = 'elif_murat_6yas_preschool_v2';

const NAV_ITEMS: { id: PortalSection; label: string }[] = [
  { id: 'tracking', label: 'Öğrenci Takibi' },
  { id: 'homework', label: 'Ev Etkinlikleri' },
  { id: 'plans', label: 'Etkinlik Planları' },
  { id: 'notes', label: 'Notlar & Kaynaklar' },
  { id: 'sozhakki', label: 'Söz Hakkı' },
];

function loadInitialState(): PortalState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(PRESCHOOL_6YAS_MIGRATION_KEY, 'true');
      return INITIAL_PORTAL_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<PortalState>;
    let games = parsed.games ?? INITIAL_PORTAL_STATE.games;
    let assignments = parsed.assignments ?? INITIAL_PORTAL_STATE.assignments;
    let lessonPlans = parsed.lessonPlans ?? INITIAL_PORTAL_STATE.lessonPlans;
    let resources = parsed.resources ?? INITIAL_PORTAL_STATE.resources;
    let weeks = parsed.weeks ?? INITIAL_PORTAL_STATE.weeks;

    // One-time upgrade to 6 Yaş Okul Öncesi curriculum while keeping user's added games & students
    if (!localStorage.getItem(PRESCHOOL_6YAS_MIGRATION_KEY)) {
      const canvaGame = INITIAL_PORTAL_STATE.games.find(
        (g) => g.id === 'game-canva-1'
      );
      if (
        canvaGame &&
        !games.some((g) => g.url === canvaGame.url || g.id === canvaGame.id)
      ) {
        games = [canvaGame, ...games];
      }
      assignments = INITIAL_PORTAL_STATE.assignments;
      lessonPlans = INITIAL_PORTAL_STATE.lessonPlans;
      resources = INITIAL_PORTAL_STATE.resources;
      weeks = INITIAL_PORTAL_STATE.weeks;
      localStorage.setItem(PRESCHOOL_6YAS_MIGRATION_KEY, 'true');
    }

    return {
      students: parsed.students ?? INITIAL_PORTAL_STATE.students,
      weeks,
      games,
      assignments,
      lessonPlans,
      resources,
      classroomStudents:
        parsed.classroomStudents ?? INITIAL_PORTAL_STATE.classroomStudents,
    };
  } catch {
    return INITIAL_PORTAL_STATE;
  }
}

function loadAdminSession(): boolean {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}

export default function App() {
  const [state, setState] = useState<PortalState>(() => loadInitialState());
  const [activeSection, setActiveSection] = useState<PortalSection>('tracking');
  const [isAdmin, setIsAdmin] = useState<boolean>(() => loadAdminSession());
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const handleLoginSuccess = () => {
    setIsAdmin(true);
    try {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  // --- Games Handlers ---
  const handleAddGame = (name: string, url: string, category: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      games: [
        { id: createId('game'), name, url, category, addedAt: today },
        ...prev.games,
      ],
    }));
  };

  const handleDeleteGame = (id: string) => {
    setState((prev) => ({
      ...prev,
      games: prev.games.filter((g) => g.id !== id),
    }));
  };

  // --- Weekly Tracking Handlers ---
  const handleUpdateWeekEntry = (
    weekId: string,
    studentId: string,
    updater: (prev: StudentWeekEntry) => StudentWeekEntry
  ) => {
    setState((prev) => ({
      ...prev,
      weeks: prev.weeks.map((week) => {
        if (week.id !== weekId) return week;
        const current: StudentWeekEntry = week.entries[studentId] || {
          homework: 'yapilmadi',
          attendance: {
            pzt: 'var',
            sal: 'var',
            car: 'var',
            per: 'var',
            cum: 'var',
          },
          note: '',
        };
        return {
          ...week,
          entries: {
            ...week.entries,
            [studentId]: updater(current),
          },
        };
      }),
    }));
  };

  const handleAddStudent = (
    firstName: string,
    maskedLastName: string,
    studentNo: string
  ) => {
    const newId = createId('stu');
    setState((prev) => ({
      ...prev,
      students: [
        ...prev.students,
        { id: newId, firstName, maskedLastName, studentNo },
      ],
      weeks: prev.weeks.map((week) => ({
        ...week,
        entries: {
          ...week.entries,
          [newId]: {
            homework: 'yapilmadi',
            attendance: {
              pzt: 'var',
              sal: 'var',
              car: 'var',
              per: 'var',
              cum: 'var',
            },
            note: '',
          },
        },
      })),
    }));
  };

  const handleDeleteStudent = (studentId: string) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.filter((s) => s.id !== studentId),
    }));
  };

  const handleAddWeek = (label: string, dateRange: string) => {
    const entries: Record<string, StudentWeekEntry> = {};
    state.students.forEach((s) => {
      entries[s.id] = {
        homework: 'yapilmadi',
        attendance: {
          pzt: 'var',
          sal: 'var',
          car: 'var',
          per: 'var',
          cum: 'var',
        },
        note: '',
      };
    });

    setState((prev) => ({
      ...prev,
      weeks: [
        ...prev.weeks,
        {
          id: createId('week'),
          label,
          dateRange,
          entries,
        },
      ],
    }));
  };

  // --- Homework Assignments Handlers ---
  const handleAddAssignment = (
    assignment: Omit<HomeworkAssignment, 'id' | 'createdAt'>
  ) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      assignments: [
        { ...assignment, id: createId('hw'), createdAt: today },
        ...prev.assignments,
      ],
    }));
  };

  const handleDeleteAssignment = (id: string) => {
    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.filter((a) => a.id !== id),
    }));
  };

  // --- Lesson Plans Handlers ---
  const handleAddLessonPlan = (
    plan: Omit<LessonPlan, 'id' | 'uploadedAt'>
  ) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      lessonPlans: [
        ...prev.lessonPlans,
        { ...plan, id: createId('plan'), uploadedAt: today },
      ],
    }));
  };

  const handleDeleteLessonPlan = (id: string) => {
    setState((prev) => ({
      ...prev,
      lessonPlans: prev.lessonPlans.filter((p) => p.id !== id),
    }));
  };

  // --- Notes & Resources Handlers ---
  const handleAddResource = (item: Omit<NoteResource, 'id' | 'createdAt'>) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      resources: [
        { ...item, id: createId('res'), createdAt: today },
        ...prev.resources,
      ],
    }));
  };

  const handleDeleteResource = (id: string) => {
    setState((prev) => ({
      ...prev,
      resources: prev.resources.filter((r) => r.id !== id),
    }));
  };

  // --- Söz Hakkı Classroom Roster Handlers ---
  const handleToggleHand = (id: string) => {
    setState((prev) => ({
      ...prev,
      classroomStudents: prev.classroomStudents.map((s) =>
        s.id === id ? { ...s, handRaised: !s.handRaised } : s
      ),
    }));
  };

  const handleRecordSpoken = (id: string) => {
    setState((prev) => ({
      ...prev,
      classroomStudents: prev.classroomStudents.map((s) =>
        s.id === id ? { ...s, spokenCount: s.spokenCount + 1 } : s
      ),
    }));
  };

  const handleResetSpoken = () => {
    setState((prev) => ({
      ...prev,
      classroomStudents: prev.classroomStudents.map((s) => ({
        ...s,
        spokenCount: 0,
      })),
    }));
  };

  const handleSetAllHands = (raised: boolean) => {
    setState((prev) => ({
      ...prev,
      classroomStudents: prev.classroomStudents.map((s) => ({
        ...s,
        handRaised: raised,
      })),
    }));
  };

  const handleAddClassroomStudent = (
    firstName: string,
    maskedLastName: string
  ) => {
    setState((prev) => ({
      ...prev,
      classroomStudents: [
        ...prev.classroomStudents,
        {
          id: createId('cls'),
          firstName,
          maskedLastName,
          handRaised: true,
          spokenCount: 0,
        },
      ],
    }));
  };

  const handleDeleteClassroomStudent = (id: string) => {
    setState((prev) => ({
      ...prev,
      classroomStudents: prev.classroomStudents.filter((s) => s.id !== id),
    }));
  };

  return (
    <div className="min-h-screen flex flex-col text-[#1E293B]">
      {/* Rainbow Crayon Top Edge */}
      <div className="h-1.5 rainbow-ribbon w-full" aria-hidden="true" />

      {/* Top Bar Contract: 3 Zones (Wordmark — 5 Single-Line Nav Links — 1 Primary Action) */}
      <header className="bg-white/95 backdrop-blur-sm border-b-2 border-[#E2E8F0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => setActiveSection('tracking')}
            className="font-playful text-xl font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer focus:outline-none"
          >
            Elif Murat
          </button>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav
            aria-label="Ana Menü"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              const activeColors = [
                'text-[#0284C7] border-[#0EA5E9]',
                'text-[#EA580C] border-[#F97316]',
                'text-[#059669] border-[#10B981]',
                'text-[#DB2777] border-[#EC4899]',
                'text-[#B45309] border-[#F59E0B]',
              ];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`py-1 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-[3px] ${
                    isActive
                      ? activeColors[idx % activeColors.length]
                      : 'text-[#475569] border-transparent hover:text-[#0F172A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Yönetici Girişi / Çıkış Yap) */}
          <div className="shrink-0">
            {isAdmin ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#9F1239] bg-[#FFE4E6] hover:bg-[#FECDD3] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-[#E11D48]" />
                <span>Çıkış Yap (Yönetici)</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsLoginOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-[#0EA5E9] hover:bg-[#0284C7] rounded-xl shadow-[0_4px_12px_rgba(14,165,233,0.28)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Yönetici Girişi</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile / Tablet Navigation Bar */}
        <nav
          aria-label="Mobil Menü"
          className="lg:hidden border-t border-[#F1F5F9] px-4 py-2 flex items-center gap-2 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#0EA5E9] text-white'
                    : 'text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0369A1]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Cheerful Sunlit Kindergarten Masthead with Waving Turkish Flag & Bunting Pennants */}
      <section className="relative overflow-hidden border-b-2 border-[#BAE6FD] bg-gradient-to-b from-[#E0F2FE] via-[#F0F9FF] to-[#FFFDF6]">
        {/* Decorative Festive Classroom Bunting & Soft Sunlit Clouds */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          {/* Left & Right Colorful Paper Bunting Strings */}
          <path
            d="M 0 10 Q 170 68 380 12"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
          <polygon points="36,24 64,33 44,54" fill="#EF4444" opacity="0.88" />
          <polygon points="84,38 114,44 96,67" fill="#FACC15" opacity="0.92" />
          <polygon points="136,46 168,48 152,72" fill="#22C55E" opacity="0.88" />
          <polygon points="190,48 222,46 208,71" fill="#0EA5E9" opacity="0.88" />
          <polygon points="244,44 274,38 264,63" fill="#EC4899" opacity="0.88" />
          <polygon points="296,33 324,25 316,50" fill="#F97316" opacity="0.88" />

          <path
            d="M 1060 12 Q 1270 68 1440 10"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
          <polygon points="1116,25 1144,33 1124,50" fill="#F97316" opacity="0.88" />
          <polygon points="1166,38 1196,44 1176,63" fill="#EC4899" opacity="0.88" />
          <polygon points="1218,46 1250,48 1232,71" fill="#0EA5E9" opacity="0.88" />
          <polygon points="1272,48 1304,46 1288,72" fill="#22C55E" opacity="0.88" />
          <polygon points="1326,44 1356,38 1344,67" fill="#FACC15" opacity="0.92" />
          <polygon points="1376,33 1404,24 1396,54" fill="#EF4444" opacity="0.88" />

          {/* Soft Fluffy Clouds */}
          <g fill="#FFFFFF" opacity="0.85">
            <circle cx="135" cy="120" r="24" />
            <circle cx="164" cy="112" r="30" />
            <circle cx="196" cy="122" r="22" />
            <circle cx="1245" cy="118" r="24" />
            <circle cx="1278" cy="108" r="30" />
            <circle cx="1308" cy="120" r="22" />
          </g>

          {/* Gentle Playful Stars */}
          <circle cx="340" cy="108" r="4" fill="#FACC15" />
          <circle cx="372" cy="86" r="3" fill="#FB7185" />
          <circle cx="1072" cy="88" r="3.5" fill="#34D399" />
          <circle cx="1105" cy="114" r="4.5" fill="#FACC15" />
        </svg>

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8">
          <div className="flex flex-col items-center text-center">
            <WavingTurkishFlag />

            <h1 className="mt-4 font-playful text-2xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
              Elif Murat Anasınıfı Portalı
            </h1>

            <div className="mt-1.5 text-sm font-bold text-[#EA580C]">
              6 Yaş Grubu · Okul Öncesi Eğitim Sınıfı
            </div>

            <p className="mt-1.5 text-sm sm:text-[15px] font-semibold text-[#334155] max-w-2xl">
              Matematik, fen, sanat ve drama etkinlikleri, renkli oyun köşesi,
              haftalık takip ve söz hakkı seçici.
            </p>

            {isAdmin && (
              <div className="mt-2.5 text-xs font-bold text-[#059669]">
                Öğretmen yetkisi açık — tüm ekleme, düzenleme ve kaldırma
                işlemleri aktif.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main 3-Column Portal Workspace */}
      <div className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Oyun Alanım */}
          <aside className="lg:col-span-3 xl:col-span-2 order-2 lg:order-1">
            <GameSidebar
              games={state.games}
              isAdmin={isAdmin}
              onAddGame={handleAddGame}
              onDeleteGame={handleDeleteGame}
            />
          </aside>

          {/* Center Main Content Area */}
          <main className="lg:col-span-9 xl:col-span-7 order-1 lg:order-2 min-w-0">
            {activeSection === 'tracking' && (
              <StudentTracker
                students={state.students}
                weeks={state.weeks}
                isAdmin={isAdmin}
                onUpdateEntry={handleUpdateWeekEntry}
                onAddStudent={handleAddStudent}
                onDeleteStudent={handleDeleteStudent}
                onAddWeek={handleAddWeek}
              />
            )}

            {activeSection === 'homework' && (
              <HomeworkBoard
                assignments={state.assignments}
                isAdmin={isAdmin}
                onAddAssignment={handleAddAssignment}
                onDeleteAssignment={handleDeleteAssignment}
              />
            )}

            {activeSection === 'plans' && (
              <LessonPlans
                lessonPlans={state.lessonPlans}
                isAdmin={isAdmin}
                onAddLessonPlan={handleAddLessonPlan}
                onDeleteLessonPlan={handleDeleteLessonPlan}
              />
            )}

            {activeSection === 'notes' && (
              <NotesResources
                resources={state.resources}
                isAdmin={isAdmin}
                onAddResource={handleAddResource}
                onDeleteResource={handleDeleteResource}
              />
            )}

            {activeSection === 'sozhakki' && (
              <SozHakki
                students={state.classroomStudents}
                isAdmin={isAdmin}
                onToggleHand={handleToggleHand}
                onRecordSpoken={handleRecordSpoken}
                onResetSpoken={handleResetSpoken}
                onSetAllHands={handleSetAllHands}
                onAddClassroomStudent={handleAddClassroomStudent}
                onDeleteClassroomStudent={handleDeleteClassroomStudent}
              />
            )}
          </main>

          {/* Right Column: Live Clock & Turkish Literary Quotes */}
          <aside className="lg:col-span-12 xl:col-span-3 order-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-5">
            <LiveClock />
            <LiteraryQuotes />
          </aside>
        </div>
      </div>

      {/* Cheerful Footer */}
      <footer className="border-t-2 border-[#E2E8F0] bg-white/85 mt-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold text-[#64748B]">
          <span className="font-playful text-sm text-[#0F172A]">
            Elif Murat Anasınıfı Portalı · 6 Yaş Grubu
          </span>
          <span>
            Veliler ve öğrenciler tüm içerikleri takip edebilir; düzenleme
            yalnızca öğretmen hesabına açıktır.
          </span>
        </div>
        <div className="h-1 rainbow-ribbon w-full" aria-hidden="true" />
      </footer>

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
