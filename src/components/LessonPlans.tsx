import React, { useRef, useState } from 'react';
import {
  Download,
  FileText,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { PRESCHOOL_ACTIVITIES } from '../data/initialData';
import { LessonPlan } from '../types/portal';
import { formatTurkishDate } from '../utils/calendar';

interface LessonPlansProps {
  lessonPlans: LessonPlan[];
  isAdmin: boolean;
  onAddLessonPlan: (plan: Omit<LessonPlan, 'id' | 'uploadedAt'>) => void;
  onDeleteLessonPlan: (id: string) => void;
}

const MAX_FILE_BYTES = 1_200_000;

export const LessonPlans: React.FC<LessonPlansProps> = ({
  lessonPlans,
  isAdmin,
  onAddLessonPlan,
  onDeleteLessonPlan,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [activityFilter, setActivityFilter] = useState<string>('all');
  const [weekNumber, setWeekNumber] = useState(String(lessonPlans.length + 1));
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(PRESCHOOL_ACTIVITIES[0]);
  const [duration, setDuration] = useState('40 dk');
  const [objectives, setObjectives] = useState('');
  const [activities, setActivities] = useState('');
  const [fileName, setFileName] = useState<string | undefined>(undefined);
  const [fileContent, setFileContent] = useState<string | undefined>(undefined);
  const [fileMimeType, setFileMimeType] = useState<string | undefined>(undefined);
  const [fileDataUrl, setFileDataUrl] = useState<string | undefined>(undefined);
  const [fileError, setFileError] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError('');
    if (!file) return;

    if (file.size > MAX_FILE_BYTES) {
      setFileError(
        'Dosya boyutu 1.2 MB sınırını aşıyor. Lütfen daha küçük bir plan dosyası seçiniz.'
      );
      return;
    }

    setFileName(file.name);
    setFileMimeType(file.type || 'application/octet-stream');

    const isTextLike =
      file.type.startsWith('text/') || /\.(txt|md|csv)$/i.test(file.name);

    const reader = new FileReader();
    if (isTextLike) {
      reader.onload = () => {
        const text = typeof reader.result === 'string' ? reader.result : '';
        setFileContent(text);
        setFileDataUrl(undefined);
      };
      reader.readAsText(file, 'utf-8');
    } else {
      reader.onload = () => {
        const dataUrl = typeof reader.result === 'string' ? reader.result : '';
        setFileDataUrl(dataUrl);
        setFileContent(undefined);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const wkNum = Math.max(1, parseInt(weekNumber, 10) || lessonPlans.length + 1);

    onAddLessonPlan({
      weekNumber: wkNum,
      weekLabel: `${wkNum}. Hafta`,
      title: title.trim(),
      subject: subject.trim() || PRESCHOOL_ACTIVITIES[0],
      duration: duration.trim() || '40 dk',
      objectives: objectives.trim(),
      activities: activities.trim(),
      fileName,
      fileContent,
      fileMimeType,
      fileDataUrl,
    });

    setTitle('');
    setObjectives('');
    setActivities('');
    setFileName(undefined);
    setFileContent(undefined);
    setFileMimeType(undefined);
    setFileDataUrl(undefined);
    setFileError('');
    setWeekNumber(String(wkNum + 1));
    if (fileInputRef.current) fileInputRef.current.value = '';
    setShowForm(false);
  };

  const handleDownloadAttachment = (plan: LessonPlan) => {
    if (plan.fileDataUrl && plan.fileName) {
      const link = document.createElement('a');
      link.href = plan.fileDataUrl;
      link.download = plan.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    if (plan.fileContent && plan.fileName) {
      const blob = new Blob([plan.fileContent], {
        type: plan.fileMimeType || 'text/plain;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = plan.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  const sortedPlans = [...lessonPlans]
    .filter((p) => activityFilter === 'all' || p.subject === activityFilter)
    .sort((a, b) => a.weekNumber - b.weekNumber);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            6 Yaş Okul Öncesi Etkinlik &amp; Ders Planları
          </h2>
          <p className="text-sm font-medium text-[#475569] mt-1">
            Matematik, fen, sanat, drama ve hareket etkinliklerine ait haftalık
            kazanımlar ve yüklenen plan dosyaları.
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#10B981] hover:bg-[#059669] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showForm ? 'Formu Kapat' : 'Etkinlik Planı Ekle / Yükle'}</span>
          </button>
        )}
      </div>

      {/* Preschool Activity Type Filter */}
      <div className="flex items-center gap-1 p-1.5 bg-[#DCFCE7]/80 border border-[#BBF7D0] rounded-xl overflow-x-auto">
        {['all', 'Matematik Etkinliği', 'Fen Etkinliği', 'Sanat Etkinliği', 'Drama Etkinliği'].map(
          (act) => (
            <button
              key={act}
              type="button"
              onClick={() => setActivityFilter(act)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activityFilter === act
                  ? 'bg-[#10B981] text-white shadow-xs'
                  : 'text-[#065F46] hover:bg-white/70'
              }`}
            >
              {act === 'all' ? 'Tümü' : act}
            </button>
          )
        )}
      </div>

      {/* Admin Add/Upload Lesson Plan Form */}
      {isAdmin && showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-[#ECFDF5] border-2 border-[#A7F3D0] rounded-2xl p-5 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#065F46] mb-1">
                Hafta Numarası
              </label>
              <input
                type="number"
                min={1}
                max={40}
                value={weekNumber}
                onChange={(e) => setWeekNumber(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono bg-white border border-[#6EE7B7] rounded-xl focus:outline-none focus:border-[#059669]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#065F46] mb-1">
                Etkinlik Türü (6 Yaş)
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#6EE7B7] rounded-xl focus:outline-none focus:border-[#059669]"
              >
                {PRESCHOOL_ACTIVITIES.map((act) => (
                  <option key={act} value={act}>
                    {act}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#065F46] mb-1">
                Süre
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="Örn: 40 + 40 dk"
                className="w-full px-3 py-2 text-sm bg-white border border-[#6EE7B7] rounded-xl focus:outline-none focus:border-[#059669]"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-[#065F46] mb-1">
                Plan Başlığı
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Örn: Mevsimler, Renkler ve Ritim Atölyesi"
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#6EE7B7] rounded-xl focus:outline-none focus:border-[#059669]"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-[#065F46] mb-1">
                Kazanımlar / Hedefler
              </label>
              <textarea
                rows={2}
                value={objectives}
                onChange={(e) => setObjectives(e.target.value)}
                placeholder="Bu haftanın öğrenme kazanımlarını yazınız..."
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#6EE7B7] rounded-xl focus:outline-none focus:border-[#059669]"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-[#065F46] mb-1">
                Sınıf İçi Etkinlik Akışı
              </label>
              <textarea
                rows={3}
                value={activities}
                onChange={(e) => setActivities(e.target.value)}
                placeholder="Adım adım ders planı ve uygulama süresi..."
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#6EE7B7] rounded-xl focus:outline-none focus:border-[#059669]"
              />
            </div>

            {/* File Upload Area */}
            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-[#065F46] mb-1.5">
                Ders Planı Dosyası Yükle (İsteğe Bağlı — PDF, TXT, MD, DOCX)
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.md,.pdf,.doc,.docx,.csv"
                  onChange={handleFileChange}
                  className="hidden"
                  id="lesson-plan-file"
                />
                <label
                  htmlFor="lesson-plan-file"
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-[#065F46] bg-white border border-[#6EE7B7] hover:bg-[#D1FAE5] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Dosya Seç</span>
                </label>

                {fileName && (
                  <span className="text-xs text-[#047857] font-bold">
                    Seçilen dosya: {fileName}
                  </span>
                )}
              </div>
              {fileError && (
                <p className="text-xs font-semibold text-[#E11D48] mt-1.5">
                  {fileError}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#A7F3D0]">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs font-bold text-[#065F46] hover:bg-[#D1FAE5] rounded-xl cursor-pointer"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              Planı Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Lesson Plan List */}
      {sortedPlans.length === 0 ? (
        <div className="bg-white border-2 border-[#A7F3D0] rounded-2xl p-10 text-center">
          <p className="text-sm font-medium text-[#64748B]">
            Henüz yüklenmiş haftalık ders planı bulunmuyor.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedPlans.map((plan) => (
            <article
              key={plan.id}
              className="bg-gradient-to-br from-[#F0FDF4]/70 to-white border-2 border-[#BBF7D0] rounded-2xl p-5 sm:p-6 shadow-[0_4px_16px_rgba(16,185,129,0.06)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[#475569] mb-1.5">
                    <span className="font-bold text-[#059669]">
                      {plan.weekLabel}
                    </span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                    <span className="text-[#0284C7]">{plan.subject}</span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">{plan.duration}</span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                    <span>Yüklenme: {formatTurkishDate(plan.uploadedAt)}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0F172A]">
                    {plan.title}
                  </h3>
                </div>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => onDeleteLessonPlan(plan.id)}
                    aria-label={`${plan.title} ders planını sil`}
                    title="Planı sil"
                    className="p-2 text-[#94A3B8] hover:text-[#E11D48] hover:bg-[#FFE4E6] rounded-xl transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5">
                {plan.objectives && (
                  <div className="bg-white/80 border border-[#DCFCE7] rounded-xl p-4">
                    <h4 className="text-xs font-bold text-[#047857] mb-1.5">
                      Kazanımlar
                    </h4>
                    <p className="text-sm font-medium text-[#334155] leading-relaxed whitespace-pre-line">
                      {plan.objectives}
                    </p>
                  </div>
                )}

                {plan.activities && (
                  <div className="bg-white/80 border border-[#DCFCE7] rounded-xl p-4">
                    <h4 className="text-xs font-bold text-[#0369A1] mb-1.5">
                      Etkinlik Akışı
                    </h4>
                    <p className="text-sm font-medium text-[#334155] leading-relaxed whitespace-pre-line">
                      {plan.activities}
                    </p>
                  </div>
                )}
              </div>

              {/* Inline Text Preview or File Attachment Download */}
              {plan.fileName && (
                <div className="mt-4 pt-4 border-t border-[#DCFCE7] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 text-xs text-[#0F172A]">
                      <FileText className="w-4 h-4 text-[#059669] shrink-0" />
                      <span className="font-bold">{plan.fileName}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDownloadAttachment(plan)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-[#065F46] bg-[#D1FAE5] hover:bg-[#A7F3D0] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Dosyayı İndir</span>
                    </button>
                  </div>

                  {plan.fileContent && (
                    <pre className="p-3.5 bg-white border border-[#DCFCE7] rounded-xl text-xs text-[#334155] font-mono whitespace-pre-wrap max-h-48 overflow-y-auto">
                      {plan.fileContent}
                    </pre>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
