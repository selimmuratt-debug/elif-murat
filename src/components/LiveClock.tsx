import React, { useEffect, useState } from 'react';
import { Sun } from 'lucide-react';

const TICK_COLORS = [
  '#EF4444',
  '#F97316',
  '#EAB308',
  '#10B981',
  '#0EA5E9',
  '#EC4899',
];

export const LiveClock: React.FC = () => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours() % 12;

  const secondAngle = seconds * 6;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const hourAngle = hours * 30 + minutes * 0.5;

  const timeString = now.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const dayName = now.toLocaleDateString('tr-TR', { weekday: 'long' });
  const dateString = now.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const hourTicks = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <section
      aria-label="Canlı Saat"
      className="bg-gradient-to-b from-[#F0F9FF] to-white border-2 border-[#BAE6FD] rounded-2xl p-5 shadow-[0_6px_20px_rgba(14,165,233,0.10)]"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0EA5E9] text-white inline-flex items-center justify-center shrink-0">
            <Sun className="w-4 h-4" />
          </span>
          <h2 className="text-base font-semibold text-[#0C4A6E] tracking-tight">
            Sınıf Saati
          </h2>
        </div>
        <span className="text-xs font-semibold text-[#0369A1]">İstanbul</span>
      </div>

      {/* Colorful Classroom Analog Clock Face */}
      <div className="flex justify-center my-2">
        <svg
          viewBox="0 0 160 160"
          className="w-40 h-40 drop-shadow-[0_4px_10px_rgba(14,165,233,0.14)]"
          role="img"
          aria-label={`Saat ${timeString}`}
        >
          {/* Cheerful Sky Ring */}
          <circle
            cx="80"
            cy="80"
            r="75"
            fill="#FFFFFF"
            stroke="#38BDF8"
            strokeWidth="4"
          />
          <circle
            cx="80"
            cy="80"
            r="67"
            fill="#FFFDF7"
            stroke="#FDE68A"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* 12 Colorful Hour Markers */}
          {hourTicks.map((deg, idx) => {
            const isQuarter = idx % 3 === 0;
            const color = TICK_COLORS[idx % TICK_COLORS.length];
            return (
              <line
                key={deg}
                x1="80"
                y1={isQuarter ? 13 : 16}
                x2="80"
                y2={isQuarter ? 24 : 22}
                stroke={color}
                strokeWidth={isQuarter ? '3.2' : '2'}
                strokeLinecap="round"
                transform={`rotate(${deg} 80 80)`}
              />
            );
          })}

          {/* Quarter Numerals in Classroom Primary Colors */}
          <text
            x="80"
            y="38"
            textAnchor="middle"
            className="fill-[#EF4444] text-[12px] font-bold"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            12
          </text>
          <text
            x="126"
            y="84"
            textAnchor="middle"
            className="fill-[#10B981] text-[12px] font-bold"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            3
          </text>
          <text
            x="80"
            y="132"
            textAnchor="middle"
            className="fill-[#0EA5E9] text-[12px] font-bold"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            6
          </text>
          <text
            x="34"
            y="84"
            textAnchor="middle"
            className="fill-[#F59E0B] text-[12px] font-bold"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            9
          </text>

          {/* Hour Hand */}
          <line
            x1="80"
            y1="86"
            x2="80"
            y2="47"
            stroke="#0F172A"
            strokeWidth="4.2"
            strokeLinecap="round"
            transform={`rotate(${hourAngle} 80 80)`}
          />

          {/* Minute Hand */}
          <line
            x1="80"
            y1="88"
            x2="80"
            y2="31"
            stroke="#0284C7"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${minuteAngle} 80 80)`}
          />

          {/* Bright Coral-Red Second Hand */}
          <line
            x1="80"
            y1="94"
            x2="80"
            y2="23"
            stroke="#EF4444"
            strokeWidth="1.8"
            strokeLinecap="round"
            transform={`rotate(${secondAngle} 80 80)`}
          />

          {/* Center Pin */}
          <circle cx="80" cy="80" r="5" fill="#F59E0B" />
          <circle cx="80" cy="80" r="2.2" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Digital Tabular Readout */}
      <div className="mt-3 pt-3.5 border-t border-[#E0F2FE] text-center">
        <div className="font-mono text-2xl font-semibold tracking-tight text-[#0C4A6E] tabular-nums">
          {timeString}
        </div>
        <div className="mt-1 text-xs font-semibold text-[#0369A1] capitalize">
          <span>{dateString}</span>
          <span aria-hidden="true" className="mx-1.5 text-[#7DD3FC]">
            ·
          </span>
          <span>{dayName}</span>
        </div>
      </div>
    </section>
  );
};
