import React from 'react';

export const WavingTurkishFlag: React.FC = () => {
  return (
    <div
      className="relative inline-flex items-start select-none"
      role="img"
      aria-label="Dalgalanan Türk Bayrağı"
    >
      {/* Slender metallic flagpole with finial */}
      <div className="flex flex-col items-center mr-[1px] shrink-0">
        <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#F4D078] via-[#C89B3C] to-[#8C6418] shadow-xs" />
        <div className="w-[3px] h-[68px] bg-gradient-to-r from-[#8E8A80] via-[#D9D5CB] to-[#747067] rounded-b-full" />
      </div>

      {/* Waving Flag Cloth (3:2 official proportion) */}
      <div className="turkish-flag-wave relative w-[96px] h-[64px] mt-[3px] rounded-r-[2px] overflow-hidden shadow-[0_6px_16px_rgba(200,16,46,0.22)]">
        <svg
          viewBox="0 0 300 200"
          className="w-full h-full block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Base crimson field with subtle horizontal drape gradient */}
            <linearGradient id="trFlagRed" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B80C24" />
              <stop offset="22%" stopColor="#E30A17" />
              <stop offset="48%" stopColor="#CC0918" />
              <stop offset="76%" stopColor="#E30A17" />
              <stop offset="100%" stopColor="#B40B20" />
            </linearGradient>

            {/* Subtle vertical fabric depth */}
            <linearGradient id="trFlagFolds" x1="0%" y1="0%" x2="100%" y2="12%">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
              <stop offset="18%" stopColor="#FFFFFF" stopOpacity="0.10" />
              <stop offset="38%" stopColor="#000000" stopOpacity="0.14" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.12" />
              <stop offset="82%" stopColor="#000000" stopOpacity="0.13" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Crimson background */}
          <rect width="300" height="200" fill="url(#trFlagRed)" />

          {/* Official Crescent (Ay) */}
          <circle cx="105" cy="100" r="50" fill="#FFFFFF" />
          <circle cx="117.5" cy="100" r="40" fill="url(#trFlagRed)" />

          {/* Official 5-Pointed Star (Yıldız) pointing left toward crescent */}
          <polygon
            fill="#FFFFFF"
            transform="translate(174, 100) rotate(-18) scale(0.92)"
            points="0,-25 7.3,-8 25,-8 10.6,2.8 16,20.2 0,9.8 -16,20.2 -10.6,2.8 -25,-8 -7.3,-8"
          />

          {/* Soft animated fabric fold overlay */}
          <rect
            width="300"
            height="200"
            fill="url(#trFlagFolds)"
            className="turkish-flag-fold"
          />
        </svg>

        {/* Travelling silk highlight sheen */}
        <div
          aria-hidden="true"
          className="turkish-flag-sheen pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
      </div>
    </div>
  );
};
