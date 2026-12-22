import React, { useMemo, useState } from 'react';
import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import { NoteResource, ResourceCategory } from '../types/portal';
import { formatTurkishDate, normalizeUrl } from '../utils/calendar';

interface NotesResourcesProps {
  resources: NoteResource[];
  isAdmin: boolean;
  onAddResource: (item: Omit<NoteResource, 'id' | 'createdAt'>) => void;
  onDeleteResource: (id: string) => void;
}

const CATEGORY_LABELS: Record<ResourceCategory, string> = {
  duyuru: 'Duyuru / Mesaj',
  not: 'Ders Notu',
  kaynak: 'Kaynak',
};

const CATEGORY_CARD_STYLE: Record<
  ResourceCategory,
  { border: string; label: string; link: string }
> = {
  duyuru: {
    border: 'border-[#FECDD3] bg-gradient-to-br from-[#FFF1F2]/75 to-white',
    label: 'text-[#E11D48]',
    link: 'text-[#E11D48] hover:text-[#BE123C]',
  },
  not: {
    border: 'border-[#FDE68A] bg-gradient-to-br from-[#FEFCE8]/80 to-white',
    label: 'text-[#D97706]',
    link: 'text-[#D97706] hover:text-[#B45309]',
  },
  kaynak: {
    border: 'border-[#BAE6FD] bg-gradient-to-br from-[#F0F9FF]/80 to-white',
    label: 'text-[#0284C7]',
    link: 'text-[#0284C7] hover:text-[#0369A1]',
  },
};

export const NotesResources: React.FC<NotesResourcesProps> = ({
  resources,
  isAdmin,
  onAddResource,
  onDeleteResource,
}) => {
  const [filter, setFilter] = useState<'all' | ResourceCategory>('all');
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ResourceCategory>('duyuru');
  const [content, setContent] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkLabel, setLinkLabel] = useState('');

  const filteredItems = useMemo(() => {
    if (filter === 'all') return resources;
    return resources.filter((item) => item.category === filter);
  }, [resources, filter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const normalizedLink = normalizeUrl(linkUrl);

    onAddResource({
      title: title.trim(),
      category,
      content: content.trim(),
      linkUrl: normalizedLink || undefined,
      linkLabel: linkLabel.trim() || (normalizedLink ? 'Kaynağa Git' : undefined),
    });

    setTitle('');
    setContent('');
    setLinkUrl('');
    setLinkLabel('');
    setShowForm(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            Sınıf Panosu: Notlar &amp; Kaynaklar
          </h2>
          <p className="text-sm font-medium text-[#475569] mt-1">
            Öğretmen mesajları, veli bilgilendirmeleri, ders notları ve faydalı
            kaynaklar.
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#EC4899] hover:bg-[#DB2777] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showForm ? 'Formu Kapat' : 'Not / Kaynak Ekle'}</span>
          </button>
        )}
      </div>

      {/* Category Filter Segmented Control */}
      <div className="flex items-center gap-1 p-1.5 bg-[#FCE7F3]/75 border border-[#FBCFE8] rounded-xl w-fit max-w-full overflow-x-auto">
        {(
          [
            { key: 'all', label: 'Tümü' },
            { key: 'duyuru', label: 'Duyuru / Mesaj' },
            { key: 'not', label: 'Ders Notu' },
            { key: 'kaynak', label: 'Kaynaklar' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === tab.key
                ? 'bg-[#EC4899] text-white shadow-xs'
                : 'text-[#9D174D] hover:bg-white/70'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Admin Add Resource / Message Form */}
      {isAdmin && showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-[#FDF2F8] border-2 border-[#FBCFE8] rounded-2xl p-5 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#9D174D] mb-1">
                Başlık
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Örn: Veli ve Öğrenci Bilgilendirmesi"
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#F9A8D4] rounded-xl focus:outline-none focus:border-[#EC4899]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#9D174D] mb-1">
                Tür
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ResourceCategory)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#F9A8D4] rounded-xl focus:outline-none focus:border-[#EC4899]"
              >
                <option value="duyuru">Duyuru / Mesaj</option>
                <option value="not">Ders Notu</option>
                <option value="kaynak">Kaynak</option>
              </select>
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-[#9D174D] mb-1">
                Mesaj / İçerik
              </label>
              <textarea
                rows={3}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Öğrencilere ve velilere iletmek istediğiniz mesajı veya kaynak açıklamasını yazınız..."
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#F9A8D4] rounded-xl focus:outline-none focus:border-[#EC4899]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#9D174D] mb-1">
                Bağlantı Linki (İsteğe Bağlı)
              </label>
              <input
                type="text"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#F9A8D4] rounded-xl focus:outline-none focus:border-[#EC4899]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#9D174D] mb-1">
                Link Metni (İsteğe Bağlı)
              </label>
              <input
                type="text"
                value={linkLabel}
                onChange={(e) => setLinkLabel(e.target.value)}
                placeholder="Örn: Etkinliği Aç"
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#F9A8D4] rounded-xl focus:outline-none focus:border-[#EC4899]"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#FBCFE8]">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs font-bold text-[#9D174D] hover:bg-[#FCE7F3] rounded-xl cursor-pointer"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-[#EC4899] hover:bg-[#DB2777] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              Yayınla
            </button>
          </div>
        </form>
      )}

      {/* Feed */}
      {filteredItems.length === 0 ? (
        <div className="bg-white border-2 border-[#FBCFE8] rounded-2xl p-10 text-center">
          <p className="text-sm font-medium text-[#64748B]">
            Bu kategoride henüz paylaşım bulunmuyor.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const style = CATEGORY_CARD_STYLE[item.category];
            return (
              <article
                key={item.id}
                className={`border-2 rounded-2xl p-5 sm:p-6 shadow-[0_4px_16px_rgba(15,23,42,0.04)] ${style.border}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[#64748B] mb-1.5">
                      <span className={`font-bold ${style.label}`}>
                        {CATEGORY_LABELS[item.category]}
                      </span>
                      <span aria-hidden="true" className="text-[#CBD5E1]">
                        ·
                      </span>
                      <span>{formatTurkishDate(item.createdAt)}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0F172A]">
                      {item.title}
                    </h3>

                    <p className="text-sm font-medium text-[#475569] leading-relaxed mt-2 whitespace-pre-line max-w-[68ch]">
                      {item.content}
                    </p>

                    {item.linkUrl && (
                      <div className="mt-3">
                        <a
                          href={item.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 ${style.link}`}
                        >
                          <span>{item.linkLabel || 'Kaynağı Aç'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => onDeleteResource(item.id)}
                      aria-label={`${item.title} kaydını sil`}
                      title="Kaldır"
                      className="p-2 text-[#94A3B8] hover:text-[#E11D48] hover:bg-[#FFE4E6] rounded-xl transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
