import React, { useState } from 'react';
import { ExternalLink, Gamepad2, Plus, Trash2 } from 'lucide-react';
import { GameItem } from '../types/portal';
import { normalizeUrl } from '../utils/calendar';

interface GameSidebarProps {
  games: GameItem[];
  isAdmin: boolean;
  onAddGame: (name: string, url: string, category: string) => void;
  onDeleteGame: (id: string) => void;
}

const GAME_TILE_COLORS = [
  'bg-[#FFEDD5] text-[#C2410C]',
  'bg-[#E0F2FE] text-[#0369A1]',
  'bg-[#DCFCE7] text-[#15803D]',
  'bg-[#FCE7F3] text-[#BE185D]',
  'bg-[#FEF3C7] text-[#B45309]',
];

export const GameSidebar: React.FC<GameSidebarProps> = ({
  games,
  isAdmin,
  onAddGame,
  onDeleteGame,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const normalized = normalizeUrl(url);

    if (!trimmedName) {
      setError('Lütfen oyun adını yazınız.');
      return;
    }
    if (!normalized) {
      setError('Lütfen geçerli bir oyun linki giriniz.');
      return;
    }

    onAddGame(trimmedName, normalized, category.trim() || 'Eğitici Oyun');
    setName('');
    setUrl('');
    setCategory('');
    setError('');
    setIsAdding(false);
  };

  return (
    <section
      aria-label="Oyun Alanım"
      className="bg-gradient-to-b from-[#FFF7ED] to-white border-2 border-[#FED7AA] rounded-2xl p-5 shadow-[0_6px_20px_rgba(249,115,22,0.10)]"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-7 h-7 rounded-xl bg-[#F97316] text-white inline-flex items-center justify-center shrink-0">
            <Gamepad2 className="w-4 h-4" />
          </span>
          <h2 className="text-base font-semibold text-[#9A3412] tracking-tight truncate">
            Oyun Alanım
          </h2>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => {
              setIsAdding((prev) => !prev);
              setError('');
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-[#C2410C] bg-[#FFEDD5] hover:bg-[#FED7AA] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isAdding ? 'Kapat' : 'Ekle'}</span>
          </button>
        )}
      </div>

      <p className="text-xs font-medium text-[#9A3412]/80 leading-relaxed mb-4">
        Miniklerimiz için eğlenceli, öğretici ve renkli oyun köşesi!
      </p>

      {/* Admin Add Game Form */}
      {isAdmin && isAdding && (
        <form
          onSubmit={handleSubmit}
          className="mb-4 pb-4 border-b border-[#FED7AA] space-y-2.5"
        >
          <div>
            <label
              htmlFor="game-name"
              className="block text-xs font-bold text-[#7C2D12] mb-1"
            >
              Oyun Adı
            </label>
            <input
              id="game-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn: Renkler ve Şekiller"
              className="w-full px-3 py-2 text-xs bg-white border border-[#FDBA74] rounded-xl focus:outline-none focus:border-[#F97316] text-[#1E293B]"
            />
          </div>

          <div>
            <label
              htmlFor="game-url"
              className="block text-xs font-bold text-[#7C2D12] mb-1"
            >
              Oyun Linki (URL)
            </label>
            <input
              id="game-url"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 text-xs bg-white border border-[#FDBA74] rounded-xl focus:outline-none focus:border-[#F97316] text-[#1E293B]"
            />
          </div>

          <div>
            <label
              htmlFor="game-cat"
              className="block text-xs font-bold text-[#7C2D12] mb-1"
            >
              Kategori (İsteğe Bağlı)
            </label>
            <input
              id="game-cat"
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Örn: Dikkat, Sayılar"
              className="w-full px-3 py-2 text-xs bg-white border border-[#FDBA74] rounded-xl focus:outline-none focus:border-[#F97316] text-[#1E293B]"
            />
          </div>

          {error && <p className="text-xs font-semibold text-[#E11D48]">{error}</p>}

          <button
            type="submit"
            className="w-full py-2.5 px-4 text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
          >
            Oyunu Kaydet
          </button>
        </form>
      )}

      {/* Game List */}
      {games.length === 0 ? (
        <div className="py-6 text-center border-t border-[#FFEDD5]">
          <p className="text-xs text-[#9A3412]/70">
            Henüz oyun eklenmemiş.
          </p>
        </div>
      ) : (
        <ul className="space-y-2.5 pt-2 border-t border-[#FFEDD5]">
          {games.map((game, idx) => {
            const tileStyle = GAME_TILE_COLORS[idx % GAME_TILE_COLORS.length];
            return (
              <li
                key={game.id}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-[#FFEDD5] hover:border-[#FDBA74] hover:-translate-y-0.5 transition-all group"
              >
                <a
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 flex-1 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-lg"
                >
                  <span
                    className={`w-8 h-8 rounded-xl font-playful text-xs font-bold inline-flex items-center justify-center shrink-0 ${tileStyle}`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1 text-[13px] font-bold text-[#1E293B] group-hover:text-[#EA580C] transition-colors">
                      <span className="truncate">{game.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#94A3B8] group-hover:text-[#EA580C]" />
                    </div>
                    <div className="text-[11px] font-semibold text-[#64748B] truncate">
                      <span>{game.category}</span>
                      <span aria-hidden="true" className="mx-1 text-[#CBD5E1]">
                        ·
                      </span>
                      <span className="text-[#EA580C]">Oyna</span>
                    </div>
                  </div>
                </a>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => onDeleteGame(game.id)}
                    aria-label={`${game.name} oyununu sil`}
                    title="Oyunu kaldır"
                    className="p-1.5 text-[#94A3B8] hover:text-[#E11D48] hover:bg-[#FFE4E6] rounded-lg transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
