import React, { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Minus,
  Plus,
  Search,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import {
  DayAttendance,
  HomeworkStatus,
  StudentRecord,
  StudentWeekEntry,
  WeekData,
  WeekDayKey,
} from '../types/portal';
import { maskSurname } from '../utils/calendar';

interface StudentTrackerProps {
  students: StudentRecord[];
  weeks: WeekData[];
  isAdmin: boolean;
  onUpdateEntry: (
    weekId: string,
    studentId: string,
    updater: (prev: StudentWeekEntry) => StudentWeekEntry
  ) => void;
  onAddStudent: (firstName: string, maskedLastName: string, studentNo: string) => void;
  onDeleteStudent: (studentId: string) => void;
  onAddWeek: (label: string, dateRange: string) => void;
}

const WEEK_DAYS: { key: WeekDayKey; short: string; full: string }[] = [
  { key: 'pzt', short: 'Pzt', full: 'Pazartesi' },
  { key: 'sal', short: 'Sal', full: 'Salı' },
  { key: 'car', short: 'Çar', full: 'Çarşamba' },
  { key: 'per', short: 'Per', full: 'Perşembe' },
  { key: 'cum', short: 'Cum', full: 'Cuma' },
];

const AVATAR_PALETTE = [
  'bg-[#FFEDD5] text-[#C2410C]',
  'bg-[#E0F2FE] text-[#0369A1]',
  'bg-[#DCFCE7] text-[#15803D]',
  'bg-[#FCE7F3] text-[#BE185D]',
  'bg-[#FEF3C7] text-[#B45309]',
  'bg-[#F3E8FF] text-[#7E22CE]',
  'bg-[#CCFBF1] text-[#0F766E]',
  'bg-[#FFE4E6] text-[#BE123C]',
];

const DEFAULT_ENTRY: StudentWeekEntry = {
  homework: 'yapilmadi',
  attendance: { pzt: 'var', sal: 'var', car: 'var', per: 'var', cum: 'var' },
  note: '',
};

const NEXT_HOMEWORK: Record<HomeworkStatus, HomeworkStatus> = {
  yapildi: 'eksik',
  eksik: 'yapilmadi',
  yapilmadi: 'yapildi',
};

const NEXT_ATTENDANCE: Record<DayAttendance, DayAttendance> = {
  var: 'yok',
  yok: 'izinli',
  izinli: 'var',
};

export const StudentTracker: React.FC<StudentTrackerProps> = ({
  students,
  weeks,
  isAdmin,
  onUpdateEntry,
  onAddStudent,
  onDeleteStudent,
  onAddWeek,
}) => {
  const [selectedWeekId, setSelectedWeekId] = useState<string>(
    weeks[1]?.id || weeks[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [showAddWeek, setShowAddWeek] = useState(false);

  const [newFirstName, setNewFirstName] = useState('');
  const [newLastName, setNewLastName] = useState('');
  const [newStudentNo, setNewStudentNo] = useState('');

  const [newWeekLabel, setNewWeekLabel] = useState('');
  const [newWeekRange, setNewWeekRange] = useState('');

  const activeWeek = useMemo(
    () => weeks.find((w) => w.id === selectedWeekId) || weeks[0],
    [weeks, selectedWeekId]
  );

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return students;
    return students.filter(
      (s) =>
        s.firstName.toLocaleLowerCase('tr-TR').includes(q) ||
        s.studentNo.includes(q)
    );
  }, [students, searchQuery]);

  const stats = useMemo(() => {
    if (!activeWeek) return { hwDone: 0, presentDays: 0, totalDays: 0, absentDays: 0 };
    let hwDone = 0;
    let presentDays = 0;
    let absentDays = 0;
    const totalDays = students.length * WEEK_DAYS.length;

    students.forEach((student) => {
      const entry = activeWeek.entries[student.id] || DEFAULT_ENTRY;
      if (entry.homework === 'yapildi') hwDone += 1;
      WEEK_DAYS.forEach(({ key }) => {
        const val = entry.attendance[key];
        if (val === 'var') presentDays += 1;
        if (val === 'yok') absentDays += 1;
      });
    });

    return { hwDone, presentDays, totalDays, absentDays };
  }, [activeWeek, students]);

  const handleAddStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFirstName.trim()) return;
    const masked = maskSurname(newLastName);
    const nextNo = newStudentNo.trim() || String(101 + students.length);
    onAddStudent(newFirstName.trim(), masked, nextNo);
    setNewFirstName('');
    setNewLastName('');
    setNewStudentNo('');
    setShowAddStudent(false);
  };

  const handleAddWeekSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newWeekLabel.trim() || `${weeks.length + 1}. Hafta`;
    const range = newWeekRange.trim() || 'Tarih aralığı belirtilmedi';
    onAddWeek(label, range);
    setNewWeekLabel('');
    setNewWeekRange('');
    setShowAddWeek(false);
  };

  const renderHomeworkStatus = (status: HomeworkStatus) => {
    if (status === 'yapildi') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#059669]">
          <Check className="w-3.5 h-3.5 shrink-0 stroke-[2.5]" />
          <span>Yapıldı</span>
        </span>
      );
    }
    if (status === 'eksik') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706]">
          <Clock className="w-3.5 h-3.5 shrink-0 stroke-[2.5]" />
          <span>Eksik</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E11D48]">
        <X className="w-3.5 h-3.5 shrink-0 stroke-[2.5]" />
        <span>Yapılmadı</span>
      </span>
    );
  };

  const renderDayAttendance = (status: DayAttendance) => {
    if (status === 'var') {
      return (
        <span className="inline-flex items-center justify-center gap-0.5 text-[11px] font-bold text-[#059669]">
          <Check className="w-3 h-3 stroke-[2.5]" />
          <span>Var</span>
        </span>
      );
    }
    if (status === 'yok') {
      return (
        <span className="inline-flex items-center justify-center gap-0.5 text-[11px] font-bold text-[#E11D48]">
          <X className="w-3 h-3 stroke-[2.5]" />
          <span>Yok</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center gap-0.5 text-[11px] font-bold text-[#D97706]">
        <Minus className="w-3 h-3 stroke-[2.5]" />
        <span>İzin</span>
      </span>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header & Week Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            6 Yaş Grubu Haftalık Öğrenci Takibi
          </h2>
          <p className="text-sm font-medium text-[#475569] mt-1">
            6 yaş anasınıfı öğrencilerimizin etkinlik ödevleri ve günlük devam
            durumları. Öğrenci soyadları gizlilik için maskelenmiştir.
          </p>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setShowAddWeek((v) => !v);
                setShowAddStudent(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#0369A1] bg-[#E0F2FE] hover:bg-[#BAE6FD] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Hafta Ekle</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAddStudent((v) => !v);
                setShowAddWeek(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#10B981] hover:bg-[#059669] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Öğrenci Ekle</span>
            </button>
          </div>
        )}
      </div>

      {/* Admin Add Student Form */}
      {isAdmin && showAddStudent && (
        <form
          onSubmit={handleAddStudentSubmit}
          className="bg-[#ECFDF5] border-2 border-[#A7F3D0] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-bold text-[#065F46] mb-1">
              Öğrenci Adı
            </label>
            <input
              type="text"
              required
              value={newFirstName}
              onChange={(e) => setNewFirstName(e.target.value)}
              placeholder="Örn: Selin"
              className="w-full px-3 py-2 text-sm bg-white border border-[#6EE7B7] rounded-xl focus:outline-none focus:border-[#059669]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#065F46] mb-1">
              Soyadı (Otomatik Gizlenir)
            </label>
            <input
              type="text"
              required
              value={newLastName}
              onChange={(e) => setNewLastName(e.target.value)}
              placeholder="Örn: Kaya -> K***"
              className="w-full px-3 py-2 text-sm bg-white border border-[#6EE7B7] rounded-xl focus:outline-none focus:border-[#059669]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#065F46] mb-1">
              Okul No
            </label>
            <input
              type="text"
              value={newStudentNo}
              onChange={(e) => setNewStudentNo(e.target.value)}
              placeholder={String(101 + students.length)}
              className="w-full px-3 py-2 text-sm font-mono bg-white border border-[#6EE7B7] rounded-xl focus:outline-none focus:border-[#059669]"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2 text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              Ekle
            </button>
            <button
              type="button"
              onClick={() => setShowAddStudent(false)}
              className="px-3 py-2 text-xs font-bold text-[#065F46] hover:bg-[#D1FAE5] rounded-xl cursor-pointer"
            >
              İptal
            </button>
          </div>
        </form>
      )}

      {/* Admin Add Week Form */}
      {isAdmin && showAddWeek && (
        <form
          onSubmit={handleAddWeekSubmit}
          className="bg-[#F0F9FF] border-2 border-[#BAE6FD] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-bold text-[#0C4A6E] mb-1">
              Hafta Adı
            </label>
            <input
              type="text"
              value={newWeekLabel}
              onChange={(e) => setNewWeekLabel(e.target.value)}
              placeholder={`${weeks.length + 1}. Hafta`}
              className="w-full px-3 py-2 text-sm bg-white border border-[#7DD3FC] rounded-xl focus:outline-none focus:border-[#0284C7]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0C4A6E] mb-1">
              Tarih Aralığı
            </label>
            <input
              type="text"
              value={newWeekRange}
              onChange={(e) => setNewWeekRange(e.target.value)}
              placeholder="Örn: 4 – 8 Ocak 2027"
              className="w-full px-3 py-2 text-sm bg-white border border-[#7DD3FC] rounded-xl focus:outline-none focus:border-[#0284C7]"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2 text-xs font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              Haftayı Oluştur
            </button>
            <button
              type="button"
              onClick={() => setShowAddWeek(false)}
              className="px-3 py-2 text-xs font-bold text-[#0C4A6E] hover:bg-[#E0F2FE] rounded-xl cursor-pointer"
            >
              İptal
            </button>
          </div>
        </form>
      )}

      {/* Week Selector Bar & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1.5 bg-[#E0F2FE]/80 border border-[#BAE6FD] rounded-xl overflow-x-auto">
          {weeks.map((week) => {
            const isActive = activeWeek?.id === week.id;
            return (
              <button
                key={week.id}
                type="button"
                onClick={() => setSelectedWeekId(week.id)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#0EA5E9] text-white shadow-xs'
                    : 'text-[#0369A1] hover:bg-white/70'
                }`}
              >
                {week.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-56">
          <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Öğrenci adı veya no..."
            className="w-full pl-8 pr-3 py-2 text-xs font-medium bg-white border-2 border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#0EA5E9] text-[#0F172A]"
          />
        </div>
      </div>

      {/* Summary Metadata Line (Zero-Pill) */}
      {activeWeek && (
        <div className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs font-semibold text-[#475569] bg-white/90 border border-[#E2E8F0] rounded-xl px-4 py-3">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-bold text-[#0284C7]">{activeWeek.label}</span>
            <span aria-hidden="true" className="text-[#CBD5E1]">
              ·
            </span>
            <span>{activeWeek.dateRange}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono tabular-nums">
            <span>
              Ödev Tamamlama:{' '}
              <strong className="text-[#059669]">
                {stats.hwDone}/{students.length}
              </strong>
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1]">
              ·
            </span>
            <span>
              Katılım:{' '}
              <strong className="text-[#0284C7]">
                {stats.presentDays}/{stats.totalDays}
              </strong>{' '}
              gün
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1]">
              ·
            </span>
            <span>
              Devamsızlık:{' '}
              <strong className="text-[#E11D48]">{stats.absentDays}</strong> gün
            </span>
          </div>
        </div>
      )}

      {/* Main Weekly Tracking Table */}
      <div className="bg-white border-2 border-[#BAE6FD] rounded-2xl overflow-hidden shadow-[0_6px_22px_rgba(14,165,233,0.08)]">
        {isAdmin && (
          <div className="px-4 py-2.5 bg-[#ECFDF5] border-b border-[#A7F3D0] text-xs font-semibold text-[#065F46]">
            Öğretmen Modu: Ödev durumunu veya gün içi katılımı değiştirmek için
            ilgili hücreye tıklayabilirsiniz.
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#E0F2FE] bg-[#F0F9FF] text-[11px] font-bold text-[#0369A1]">
                <th className="py-3.5 px-4 w-16 font-mono">No</th>
                <th className="py-3.5 px-4">Öğrenci</th>
                <th className="py-3.5 px-4 w-32">Haftalık Ödev</th>
                {WEEK_DAYS.map((day) => (
                  <th
                    key={day.key}
                    title={day.full}
                    className="py-3.5 px-2 text-center w-14"
                  >
                    {day.short}
                  </th>
                ))}
                <th className="py-3.5 px-4">Öğretmen Notu</th>
                {isAdmin && <th className="py-3.5 px-3 w-10" />}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] text-sm">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td
                    colSpan={isAdmin ? 10 : 9}
                    className="py-10 text-center text-xs text-[#64748B]"
                  >
                    Arama kriterine uygun öğrenci bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student, idx) => {
                  const entry =
                    (activeWeek && activeWeek.entries[student.id]) ||
                    DEFAULT_ENTRY;
                  const avatarColor =
                    AVATAR_PALETTE[idx % AVATAR_PALETTE.length];

                  return (
                    <tr
                      key={student.id}
                      className="hover:bg-[#FFFDF5] transition-colors"
                    >
                      <td className="py-3 px-4 font-mono text-xs font-semibold text-[#64748B] tabular-nums">
                        {student.studentNo}
                      </td>
                      <td className="py-3 px-4 font-bold text-[#0F172A] whitespace-nowrap">
                        <div className="inline-flex items-center gap-2.5">
                          <span
                            className={`w-7 h-7 rounded-full font-playful text-xs font-bold inline-flex items-center justify-center shrink-0 ${avatarColor}`}
                          >
                            {student.firstName.charAt(0).toLocaleUpperCase('tr-TR')}
                          </span>
                          <span>
                            {student.firstName}{' '}
                            <span className="text-[#64748B] font-semibold">
                              {student.maskedLastName}
                            </span>
                          </span>
                        </div>
                      </td>

                      {/* Homework Status Cell */}
                      <td className="py-3 px-4">
                        {isAdmin && activeWeek ? (
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateEntry(
                                activeWeek.id,
                                student.id,
                                (prev) => ({
                                  ...prev,
                                  homework: NEXT_HOMEWORK[prev.homework],
                                })
                              )
                            }
                            title="Ödev durumunu değiştir"
                            className="px-2.5 py-1 -ml-2 rounded-lg hover:bg-[#FEF3C7] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {renderHomeworkStatus(entry.homework)}
                          </button>
                        ) : (
                          <div className="whitespace-nowrap">
                            {renderHomeworkStatus(entry.homework)}
                          </div>
                        )}
                      </td>

                      {/* Mon-Fri Attendance Cells */}
                      {WEEK_DAYS.map((day) => {
                        const att = entry.attendance[day.key];
                        return (
                          <td key={day.key} className="py-3 px-1.5 text-center">
                            {isAdmin && activeWeek ? (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateEntry(
                                    activeWeek.id,
                                    student.id,
                                    (prev) => ({
                                      ...prev,
                                      attendance: {
                                        ...prev.attendance,
                                        [day.key]:
                                          NEXT_ATTENDANCE[
                                            prev.attendance[day.key]
                                          ],
                                      },
                                    })
                                  )
                                }
                                title={`${day.full}: durumu değiştirmek için tıklayın`}
                                className="w-full py-1 px-1 rounded-lg hover:bg-[#E0F2FE] transition-colors cursor-pointer"
                              >
                                {renderDayAttendance(att)}
                              </button>
                            ) : (
                              renderDayAttendance(att)
                            )}
                          </td>
                        );
                      })}

                      {/* Teacher Note Cell */}
                      <td className="py-2.5 px-4">
                        {isAdmin && activeWeek ? (
                          <input
                            type="text"
                            value={entry.note}
                            onChange={(e) =>
                              onUpdateEntry(
                                activeWeek.id,
                                student.id,
                                (prev) => ({
                                  ...prev,
                                  note: e.target.value,
                                })
                              )
                            }
                            placeholder="Kısa not ekle..."
                            className="w-full min-w-[130px] px-2.5 py-1 text-xs font-medium bg-transparent hover:bg-[#F8FAFC] focus:bg-white border border-transparent focus:border-[#BAE6FD] rounded-lg focus:outline-none text-[#334155]"
                          />
                        ) : (
                          <span className="text-xs font-medium text-[#475569]">
                            {entry.note || '—'}
                          </span>
                        )}
                      </td>

                      {isAdmin && (
                        <td className="py-2.5 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => onDeleteStudent(student.id)}
                            aria-label={`${student.firstName} öğrencisini sil`}
                            title="Öğrenciyi listeden kaldır"
                            className="p-1.5 text-[#94A3B8] hover:text-[#E11D48] hover:bg-[#FFE4E6] rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
