import React, { useState } from 'react';
import { BookOpen, RefreshCw } from 'lucide-react';
import { TURKISH_LITERARY_QUOTES } from '../data/initialData';

const LAST_QUOTE_KEY = 'burak_portal_last_quote_idx';

function pickInitialQuoteIndex(): number {
  const total = TURKISH_LITERARY_QUOTES.length;
  let lastIdx = -1;
  try {
    const saved = sessionStorage.getItem(LAST_QUOTE_KEY);
    if (saved !== null) lastIdx = parseInt(saved, 10);
  } catch {
    // ignore storage errors
  }

  let nextIdx = Math.floor(Math.random() * total);
  if (total > 1 && nextIdx === lastIdx) {
    nextIdx = (nextIdx + 1 + Math.floor(Math.random() * (total - 1))) % total;
  }

  try {
    sessionStorage.setItem(LAST_QUOTE_KEY, String(nextIdx));
  } catch {
    // ignore storage errors
  }
  return nextIdx;
}

export const LiteraryQuotes: React.FC = () => {
  const [quoteIdx, setQuoteIdx] = useState<number>(() => pickInitialQuoteIndex());
  const quote = TURKISH_LITERARY_QUOTES[quoteIdx];

  const handleNextQuote = () => {
    const total = TURKISH_LITERARY_QUOTES.length;
    let next = Math.floor(Math.random() * total);
    if (next === quoteIdx) {
      next = (quoteIdx + 1) % total;
    }
    setQuoteIdx(next);
    try {
      sessionStorage.setItem(LAST_QUOTE_KEY, String(next));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <section
      aria-label="Türk Edebiyatından Alıntı"
      className="bg-gradient-to-b from-[#FEFCE8] to-white border-2 border-[#FDE047] rounded-2xl p-5 shadow-[0_6px_20px_rgba(234,179,8,0.12)]"
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-7 h-7 rounded-xl bg-[#F59E0B] text-white inline-flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4" />
          </span>
          <h2 className="text-base font-semibold text-[#78350F] tracking-tight truncate">
            Günün Sözü
          </h2>
        </div>

        <button
          type="button"
          onClick={handleNextQuote}
          title="Yeni alıntı göster"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-[#B45309] bg-[#FEF3C7] hover:bg-[#FDE68A] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Yeni Söz</span>
        </button>
      </div>

      <blockquote className="space-y-4">
        <p className="text-[15px] font-semibold leading-relaxed text-[#451A03]">
          “{quote.text}”
        </p>

        <footer className="pt-3 border-t border-[#FEF08A]">
          <div className="font-playful text-sm font-semibold text-[#92400E]">
            {quote.author}
          </div>
          <div className="text-xs font-medium text-[#B45309] mt-0.5">
            {quote.work}
          </div>
        </footer>
      </blockquote>
    </section>
  );
};
