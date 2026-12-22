import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Hand,
  RotateCcw,
  Shuffle,
  Star,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { ClassroomStudent } from '../types/portal';
import { maskSurname } from '../utils/calendar';

interface SozHakkiProps {
  students: ClassroomStudent[];
  isAdmin: boolean;
  onToggleHand: (id: string) => void;
  onRecordSpoken: (id: string) => void;
  onResetSpoken: () => void;
  onSetAllHands: (raised: boolean) => void;
  onAddClassroomStudent: (firstName: string, maskedLastName: string) => void;
  onDeleteClassroomStudent: (id: string) => void;
}

const RAISED_CARD_THEMES = [
  'bg-[#FFF7ED] border-[#FDBA74] text-[#9A3412]',
  'bg-[#F0F9FF] border-[#7DD3FC] text-[#075985]',
  'bg-[#F0FDF4] border-[#86EFAC] text-[#166534]',
  'bg-[#FEFCE8] border-[#FDE047] text-[#854D0E]',
  'bg-[#FDF2F8] border-[#F9A8D4] text-[#9D174D]',
  'bg-[#FAF5FF] border-[#D8B4FE] text-[#6B21A8]',
];

export const SozHakki: React.FC<SozHakkiProps> = ({
  students,
  isAdmin,
  onToggleHand,
  onRecordSpoken,
  onResetSpoken,
  onSetAllHands,
  onAddClassroomStudent,
  onDeleteClassroomStudent,
}) => {
  const [selectionMode, setSelectionMode] = useState<'raised' | 'all'>('raised');
  const [excludeSpoken, setExcludeSpoken] = useState(false);
  const [isPicking, setIsPicking] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [winner, setWinner] = useState<ClassroomStudent | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  const [showAddForm, setShowAddForm] = useState(false);
  const [newFirstName, setNewFirstName] = useState('');
  const [newLastName, setNewLastName] = useState('');

  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const raisedCount = useMemo(
    () => students.filter((s) => s.handRaised).length,
    [students]
  );

  const eligiblePool = useMemo(() => {
    return students.filter((s) => {
      if (selectionMode === 'raised' && !s.handRaised) return false;
      if (excludeSpoken && s.spokenCount > 0) return false;
      return true;
    });
  }, [students, selectionMode, excludeSpoken]);

  const handlePickRandom = () => {
    if (isPicking) return;
    setStatusMessage('');

    if (eligiblePool.length === 0) {
      setWinner(null);
      setStatusMessage(
        selectionMode === 'raised'
          ? 'Şu an uygun parmak kaldıran öğrenci bulunmuyor. Öğrenci kartlarına tıklayarak parmak kaldıranları işaretleyebilir veya "Tüm Sınıf" moduna geçebilirsiniz.'
          : 'Tüm öğrenciler bu derste söz aldı. Yeni tur için "Sıfırla" butonunu kullanabilirsiniz.'
      );
      return;
    }

    setIsPicking(true);
    const chosenIndex = Math.floor(Math.random() * eligiblePool.length);
    const chosen = eligiblePool[chosenIndex];

    if (eligiblePool.length === 1) {
      setHighlightedId(chosen.id);
      timeoutRef.current = window.setTimeout(() => {
        setIsPicking(false);
        setWinner(chosen);
        onRecordSpoken(chosen.id);
      }, 280);
      return;
    }

    const totalSteps = 14;
    let step = 0;

    const runStep = () => {
      step += 1;
      if (step < totalSteps) {
        const randomCandidate =
          eligiblePool[Math.floor(Math.random() * eligiblePool.length)];
        setHighlightedId(randomCandidate.id);
        const delay = 55 + step * 14;
        timeoutRef.current = window.setTimeout(runStep, delay);
      } else {
        setHighlightedId(chosen.id);
        setIsPicking(false);
        setWinner(chosen);
        onRecordSpoken(chosen.id);
      }
    };

    runStep();
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFirstName.trim()) return;
    onAddClassroomStudent(newFirstName.trim(), maskSurname(newLastName));
    setNewFirstName('');
    setNewLastName('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            6 Yaş Grubu Söz Hakkı Seçici
          </h2>
          <p className="text-sm font-medium text-[#475569] mt-1">
            6 yaş sınıfımızdaki {students.length} miniğimiz arasından parmak
            kaldıranlara veya tüm sınıfa eğlenceli ve adil şekilde söz hakkı
            verin.
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#7E22CE] bg-[#F3E8FF] hover:bg-[#E9D5FF] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>{showAddForm ? 'Kapat' : 'Sınıfa Öğrenci Ekle'}</span>
          </button>
        )}
      </div>

      {/* Admin Add Classroom Student Form */}
      {isAdmin && showAddForm && (
        <form
          onSubmit={handleAddStudent}
          className="bg-[#FAF5FF] border-2 border-[#D8B4FE] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-bold text-[#6B21A8] mb-1">
              Öğrenci Adı
            </label>
            <input
              type="text"
              required
              value={newFirstName}
              onChange={(e) => setNewFirstName(e.target.value)}
              placeholder="Örn: Kuzey"
              className="w-full px-3 py-2 text-sm bg-white border border-[#C084FC] rounded-xl focus:outline-none focus:border-[#9333EA]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#6B21A8] mb-1">
              Soyadı (Gizlenir)
            </label>
            <input
              type="text"
              required
              value={newLastName}
              onChange={(e) => setNewLastName(e.target.value)}
              placeholder="Örn: Demir -> D***"
              className="w-full px-3 py-2 text-sm bg-white border border-[#C084FC] rounded-xl focus:outline-none focus:border-[#9333EA]"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2 text-xs font-bold text-white bg-[#9333EA] hover:bg-[#7E22CE] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              Listeye Ekle
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-2 text-xs font-bold text-[#6B21A8] hover:bg-[#F3E8FF] rounded-xl cursor-pointer"
            >
              İptal
            </button>
          </div>
        </form>
      )}

      {/* Festive Spotlight Control Panel */}
      <div className="bg-gradient-to-br from-[#FEFCE8] via-white to-[#FFF1F2] border-2 border-[#FDE047] rounded-2xl p-6 shadow-[0_8px_24px_rgba(245,158,11,0.12)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Result / Announcement Display */}
          <div className="space-y-1.5 min-w-0">
            <div className="text-xs font-semibold text-[#64748B] font-mono tabular-nums">
              <span>Parmak Kaldıran: {raisedCount}/{students.length}</span>
              <span aria-hidden="true" className="mx-2 text-[#CBD5E1]">
                ·
              </span>
              <span>Seçim Havuzu: {eligiblePool.length} öğrenci</span>
            </div>

            {isPicking ? (
              <div className="pt-1">
                <div className="text-xs font-bold text-[#EA580C]">
                  Şanslı yıldız seçiliyor...
                </div>
                <div className="font-playful text-3xl font-bold text-[#0F172A] mt-0.5">
                  {(() => {
                    const active = students.find((s) => s.id === highlightedId);
                    return active
                      ? `${active.firstName} ${active.maskedLastName}`
                      : '...';
                  })()}
                </div>
              </div>
            ) : winner ? (
              <div className="pt-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#059669]">
                  <Star className="w-4 h-4 fill-[#FACC15] text-[#EAB308]" />
                  <span>
                    {winner.handRaised
                      ? 'Parmak Kaldıran Öğrencimize Söz Hakkı Verildi!'
                      : 'Sınıfımızdan Rastgele Söz Hakkı Verildi!'}
                  </span>
                </div>
                <div className="font-playful text-3xl sm:text-4xl font-bold text-[#0F172A] mt-0.5">
                  {winner.firstName}{' '}
                  <span className="text-[#64748B] font-semibold">
                    {winner.maskedLastName}
                  </span>
                </div>
              </div>
            ) : (
              <div className="pt-1">
                <div className="font-playful text-2xl font-bold text-[#0F172A]">
                  Söz sırası kimde?
                </div>
                <p className="text-xs font-medium text-[#475569] mt-1">
                  Parmak kaldıran çocuklarımızı aşağıdan işaretleyip “Rastgele
                  Seç” butonuna tıklayın!
                </p>
              </div>
            )}
          </div>

          {/* Primary Pick CTA */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              disabled={isPicking}
              onClick={handlePickRandom}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 rounded-xl shadow-[0_6px_16px_rgba(249,115,22,0.28)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>{isPicking ? 'Seçiliyor...' : 'Rastgele Seç'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onResetSpoken();
                setWinner(null);
                setHighlightedId(null);
                setStatusMessage('');
              }}
              title="Bu dersteki söz alma sayaçlarını sıfırla"
              className="inline-flex items-center gap-1.5 px-3.5 py-3.5 text-xs font-bold text-[#475569] bg-white border-2 border-[#E2E8F0] hover:bg-[#F8FAFC] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sıfırla</span>
            </button>
          </div>
        </div>

        {statusMessage && (
          <p className="mt-4 text-xs font-semibold text-[#9A3412] bg-[#FFEDD5] border border-[#FDBA74] rounded-xl px-3.5 py-2.5">
            {statusMessage}
          </p>
        )}

        {/* Mode Controls */}
        <div className="mt-5 pt-4 border-t border-[#FEF08A] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 bg-white border border-[#FDE68A] rounded-xl">
            <button
              type="button"
              onClick={() => {
                setSelectionMode('raised');
                setStatusMessage('');
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                selectionMode === 'raised'
                  ? 'bg-[#F59E0B] text-white'
                  : 'text-[#92400E] hover:bg-[#FEF3C7]'
              }`}
            >
              Sadece Parmak Kaldıranlar ({raisedCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectionMode('all');
                setStatusMessage('');
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                selectionMode === 'all'
                  ? 'bg-[#F59E0B] text-white'
                  : 'text-[#92400E] hover:bg-[#FEF3C7]'
              }`}
            >
              Tüm Sınıf ({students.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <label className="inline-flex items-center gap-2 text-[#334155] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={excludeSpoken}
                onChange={(e) => setExcludeSpoken(e.target.checked)}
                className="accent-[#F97316] w-4 h-4 rounded"
              />
              <span>Söz alanları hariç tut</span>
            </label>

            <div className="flex items-center gap-2 text-[#0369A1]">
              <button
                type="button"
                onClick={() => onSetAllHands(true)}
                className="hover:text-[#0C4A6E] underline underline-offset-2 cursor-pointer whitespace-nowrap"
              >
                Tüm Parmakları Kaldır
              </button>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                ·
              </span>
              <button
                type="button"
                onClick={() => onSetAllHands(false)}
                className="hover:text-[#0C4A6E] underline underline-offset-2 cursor-pointer whitespace-nowrap"
              >
                İndir
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 20-Student Colorful Classroom Roster Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {students.map((student, index) => {
          const isHighlighted = highlightedId === student.id;
          const isWinner = !isPicking && winner?.id === student.id;
          const raisedTheme =
            RAISED_CARD_THEMES[index % RAISED_CARD_THEMES.length];

          return (
            <div
              key={student.id}
              className={`relative rounded-2xl border-2 p-3.5 transition-all ${
                isWinner
                  ? 'bg-[#FEF08A] border-[#F59E0B] ring-2 ring-[#F97316] scale-[1.02]'
                  : isHighlighted
                    ? 'bg-[#F97316] text-white border-[#EA580C]'
                    : student.handRaised
                      ? raisedTheme
                      : 'bg-white/90 border-[#E2E8F0]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onToggleHand(student.id)}
                  className="text-left flex-1 min-w-0 cursor-pointer focus:outline-none"
                  title="Parmak kaldırma durumunu değiştir"
                >
                  <div
                    className={`font-mono text-[11px] font-semibold tabular-nums ${
                      isHighlighted ? 'text-white/85' : 'text-[#64748B]'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                    {student.spokenCount > 0 && (
                      <>
                        <span aria-hidden="true" className="mx-1">
                          ·
                        </span>
                        <span>{student.spokenCount} kez</span>
                      </>
                    )}
                  </div>

                  <div
                    className={`font-playful text-[15px] font-semibold mt-1 truncate ${
                      isHighlighted ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {student.firstName}{' '}
                    <span
                      className={
                        isHighlighted
                          ? 'text-white/85 font-normal'
                          : 'text-[#64748B] font-normal'
                      }
                    >
                      {student.maskedLastName}
                    </span>
                  </div>

                  <div
                    className={`mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold ${
                      isHighlighted
                        ? 'text-white'
                        : student.handRaised
                          ? 'text-[#059669]'
                          : 'text-[#94A3B8]'
                    }`}
                  >
                    <Hand className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {student.handRaised ? 'Parmak Kaldırıyor' : 'Beklemede'}
                    </span>
                  </div>
                </button>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => onDeleteClassroomStudent(student.id)}
                    aria-label={`${student.firstName} öğrencisini sil`}
                    title="Listeden kaldır"
                    className={`p-1 rounded-lg transition-colors shrink-0 cursor-pointer ${
                      isHighlighted
                        ? 'text-white/80 hover:text-white'
                        : 'text-[#94A3B8] hover:text-[#E11D48]'
                    }`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
