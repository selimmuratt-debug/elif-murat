import React, { useState } from 'react';
import {
  Bell,
  CalendarPlus,
  Download,
  Plus,
  Trash2,
} from 'lucide-react';
import { PRESCHOOL_ACTIVITIES } from '../data/initialData';
import { HomeworkAssignment } from '../types/portal';
import {
  buildGoogleCalendarUrl,
  downloadAssignmentIcs,
  formatTurkishDate,
} from '../utils/calendar';

interface HomeworkBoardProps {
  assignments: HomeworkAssignment[];
  isAdmin: boolean;
  onAddAssignment: (
    assignment: Omit<HomeworkAssignment, 'id' | 'createdAt'>
  ) => void;
  onDeleteAssignment: (id: string) => void;
}

const CARD_TOP_ACCENTS = [
  'border-[#FED7AA] bg-gradient-to-br from-[#FFF7ED]/70 to-white',
  'border-[#BAE6FD] bg-gradient-to-br from-[#F0F9FF]/70 to-white',
  'border-[#BBF7D0] bg-gradient-to-br from-[#F0FDF4]/70 to-white',
  'border-[#FBCFE8] bg-gradient-to-br from-[#FDF2F8]/70 to-white',
];

export const HomeworkBoard: React.FC<HomeworkBoardProps> = ({
  assignments,
  isAdmin,
  onAddAssignment,
  onDeleteAssignment,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [activityFilter, setActivityFilter] = useState<string>('all');
  const [title, setTitle] = useState('');
  const [weekLabel, setWeekLabel] = useState('3. Hafta');
  const [subject, setSubject] = useState(PRESCHOOL_ACTIVITIES[0]);
  const [dueDate, setDueDate] = useState('2026-12-29');
  const [dueTime, setDueTime] = useState('18:00');
  const [description, setDescription] = useState('');

  const filteredAssignments =
    activityFilter === 'all'
      ? assignments
      : assignments.filter((a) => a.subject === activityFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dueDate) return;

    onAddAssignment({
      title: title.trim(),
      weekLabel: weekLabel.trim() || 'Genel',
      subject: subject.trim() || PRESCHOOL_ACTIVITIES[0],
      description: description.trim(),
      dueDate,
      dueTime: dueTime || '18:00',
    });

    setTitle('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            6 Yaş Haftalık Ev Etkinlikleri &amp; Ödevler
          </h2>
          <p className="text-sm font-medium text-[#475569] mt-1">
            Matematik, fen, sanat ve drama etkinliklerini tek tıkla Google
            Takvimine ekleyip otomatik bildirim alabilirsiniz.
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showForm ? 'Formu Kapat' : 'Yeni Etkinlik Ekle'}</span>
          </button>
        )}
      </div>

      {/* Activity Filter Tabs */}
      <div className="flex items-center gap-1 p-1.5 bg-[#FFEDD5]/75 border border-[#FED7AA] rounded-xl overflow-x-auto">
        {['all', 'Matematik Etkinliği', 'Fen Etkinliği', 'Sanat Etkinliği', 'Drama Etkinliği'].map(
          (act) => (
            <button
              key={act}
              type="button"
              onClick={() => setActivityFilter(act)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activityFilter === act
                  ? 'bg-[#F97316] text-white shadow-xs'
                  : 'text-[#9A3412] hover:bg-white/70'
              }`}
            >
              {act === 'all' ? 'Tümü' : act}
            </button>
          )
        )}
      </div>

      {/* Admin Create Assignment Form */}
      {isAdmin && showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-[#FFF7ED] border-2 border-[#FED7AA] rounded-2xl p-5 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#9A3412] mb-1">
                Etkinlik / Ödev Başlığı
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Örn: Renkli Yaprak Kolajı veya Sayı Eşleştirme"
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#FDBA74] rounded-xl focus:outline-none focus:border-[#F97316]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#9A3412] mb-1">
                Okul Öncesi Etkinlik Türü
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#FDBA74] rounded-xl focus:outline-none focus:border-[#F97316]"
              >
                {PRESCHOOL_ACTIVITIES.map((act) => (
                  <option key={act} value={act}>
                    {act}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#9A3412] mb-1">
                Hafta
              </label>
              <input
                type="text"
                value={weekLabel}
                onChange={(e) => setWeekLabel(e.target.value)}
                placeholder="Örn: 3. Hafta"
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#FDBA74] rounded-xl focus:outline-none focus:border-[#F97316]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#9A3412] mb-1">
                Son Teslim Tarihi
              </label>
              <input
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-[#FDBA74] rounded-xl focus:outline-none focus:border-[#F97316]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#9A3412] mb-1">
                Son Teslim Saati
              </label>
              <input
                type="time"
                required
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-[#FDBA74] rounded-xl focus:outline-none focus:border-[#F97316]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#9A3412] mb-1">
                Ödev Açıklaması
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Etkinlik adımlarını ve gerekli malzemeleri yazınız..."
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#FDBA74] rounded-xl focus:outline-none focus:border-[#F97316]"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#FED7AA]">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs font-bold text-[#9A3412] hover:bg-[#FFEDD5] rounded-xl cursor-pointer"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              Ödevi Yayınla
            </button>
          </div>
        </form>
      )}

      {/* Assignment Feed */}
      {filteredAssignments.length === 0 ? (
        <div className="bg-white border-2 border-[#FED7AA] rounded-2xl p-10 text-center">
          <p className="text-sm font-medium text-[#64748B]">
            Bu etkinlik türünde henüz yayınlanmış çalışma bulunmuyor.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAssignments.map((hw, idx) => {
            const googleCalUrl = buildGoogleCalendarUrl(hw);
            const cardAccent = CARD_TOP_ACCENTS[idx % CARD_TOP_ACCENTS.length];
            return (
              <article
                key={hw.id}
                className={`border-2 rounded-2xl p-5 sm:p-6 shadow-[0_4px_16px_rgba(15,23,42,0.04)] ${cardAccent}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[#475569] mb-1.5">
                      <span className="font-bold text-[#EA580C]">
                        {hw.weekLabel}
                      </span>
                      <span aria-hidden="true" className="text-[#CBD5E1]">
                        ·
                      </span>
                      <span className="text-[#0369A1]">{hw.subject}</span>
                      <span aria-hidden="true" className="text-[#CBD5E1]">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-[#334155]">
                        Son Teslim: {formatTurkishDate(hw.dueDate)}, {hw.dueTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0F172A]">
                      {hw.title}
                    </h3>

                    <p className="text-sm font-medium text-[#475569] leading-relaxed mt-2 max-w-[68ch]">
                      {hw.description}
                    </p>
                  </div>

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => onDeleteAssignment(hw.id)}
                      aria-label={`${hw.title} ödevini sil`}
                      title="Ödevi kaldır"
                      className="p-2 text-[#94A3B8] hover:text-[#E11D48] hover:bg-[#FFE4E6] rounded-xl transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Google Calendar & Notification Actions */}
                <div className="mt-4 pt-4 border-t border-black/6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={googleCalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-[#0EA5E9] hover:bg-[#0284C7] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      <span>Google Takvime Ekle</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => downloadAssignmentIcs(hw)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#9A3412] bg-[#FFEDD5] hover:bg-[#FED7AA] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Hatırlatıcı İndir (.ics)</span>
                    </button>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#64748B]">
                    <Bell className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>1 gün ve 2 saat önce bildirim içerir</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
