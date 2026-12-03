/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface KidsBackgroundProps {
  isDarkMode?: boolean;
}

const CLOUDS = [
  { top: '7%', size: 150, duration: 70, delay: -10, opacity: 0.95 },
  { top: '20%', size: 110, duration: 95, delay: -55, opacity: 0.8 },
  { top: '38%', size: 190, duration: 120, delay: -30, opacity: 0.7 },
  { top: '55%', size: 120, duration: 85, delay: -75, opacity: 0.6 },
];

const FLOATING_LETTERS = [
  { ch: 'أ', left: '6%', size: 54, duration: 22, delay: 0 },
  { ch: 'ب', left: '22%', size: 40, duration: 28, delay: -8 },
  { ch: 'ج', left: '40%', size: 62, duration: 26, delay: -14 },
  { ch: 'د', left: '58%', size: 44, duration: 30, delay: -4 },
  { ch: 'م', left: '74%', size: 56, duration: 24, delay: -18 },
  { ch: 'ن', left: '90%', size: 42, duration: 27, delay: -11 },
];

const FLOWERS = [
  { x: 6, color: '#ff5fa2', h: 54, delay: 0 },
  { x: 20, color: '#ffd23f', h: 70, delay: -0.8 },
  { x: 36, color: '#ff8a3d', h: 48, delay: -1.6 },
  { x: 52, color: '#a66cff', h: 64, delay: -0.4 },
  { x: 68, color: '#ff5fa2', h: 52, delay: -2.1 },
  { x: 84, color: '#ffd23f', h: 66, delay: -1.2 },
];

const STARS = [
  { left: '12%', top: '12%', size: 18, delay: 0 },
  { left: '82%', top: '9%', size: 24, delay: -1 },
  { left: '66%', top: '28%', size: 14, delay: -2 },
  { left: '28%', top: '30%', size: 16, delay: -0.5 },
  { left: '92%', top: '44%', size: 20, delay: -1.5 },
  { left: '8%', top: '48%', size: 14, delay: -2.5 },
];

const Cloud: React.FC<{ size: number; dark: boolean }> = ({ size, dark }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 200 120" aria-hidden="true">
    <g fill={dark ? '#3b4f94' : '#ffffff'}>
      <ellipse cx="100" cy="82" rx="88" ry="30" />
      <circle cx="62" cy="62" r="34" />
      <circle cx="108" cy="46" r="42" />
      <circle cx="150" cy="68" r="28" />
    </g>
    <ellipse cx="100" cy="106" rx="80" ry="8" fill={dark ? '#2a3a74' : '#cfe8fa'} opacity="0.7" />
  </svg>
);

const StarShape: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z"
      fill={color}
    />
  </svg>
);

export const KidsBackground: React.FC<KidsBackgroundProps> = ({ isDarkMode = false }) => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden transition-colors duration-700"
      style={{
        background: isDarkMode
          ? 'linear-gradient(180deg, #121c4a 0%, #1c2b66 55%, #243679 100%)'
          : 'linear-gradient(180deg, #a9ddfb 0%, #c7ecfd 45%, #eaf7ef 80%, #fdf6d8 100%)',
      }}
    >
      {/* Sun (or moon at night) with slowly rotating rays */}
      <div className="absolute -top-16 -start-16 w-64 h-64 sm:w-80 sm:h-80">
        {!isDarkMode && (
          <svg className="scene-rays absolute inset-0 w-full h-full" viewBox="0 0 200 200">
            {Array.from({ length: 12 }).map((_, i) => (
              <rect
                key={i}
                x="94"
                y="6"
                width="12"
                height="38"
                rx="6"
                fill="#ffe66d"
                opacity="0.55"
                transform={`rotate(${i * 30} 100 100)`}
              />
            ))}
          </svg>
        )}
        <div
          className="absolute inset-[22%] rounded-full anim-breathe"
          style={{
            background: isDarkMode
              ? 'radial-gradient(circle at 35% 35%, #fffbe6, #e9e3b8)'
              : 'radial-gradient(circle at 35% 35%, #fff3a6, #ffd23f)',
            boxShadow: isDarkMode
              ? '0 0 50px rgba(255, 250, 210, 0.45)'
              : '0 0 60px rgba(255, 210, 63, 0.7)',
          }}
        />
      </div>

      {/* Twinkling stars */}
      {STARS.map((s, i) => (
        <span
          key={i}
          className="scene-star absolute"
          style={{ left: s.left, top: s.top, animationDelay: `${s.delay}s` }}
        >
          <StarShape size={s.size} color={isDarkMode ? '#fff3a6' : '#ffd23f'} />
        </span>
      ))}

      {/* Drifting clouds */}
      {CLOUDS.map((c, i) => (
        <div
          key={i}
          className="scene-cloud"
          style={{
            top: c.top,
            opacity: isDarkMode ? c.opacity * 0.5 : c.opacity,
            animationDuration: `${c.duration}s`,
            animationDelay: `${c.delay}s`,
          }}
        >
          <Cloud size={c.size} dark={isDarkMode} />
        </div>
      ))}

      {/* Floating letters rising like bubbles */}
      {FLOATING_LETTERS.map((l, i) => (
        <span
          key={i}
          lang="ar"
          className="scene-letter font-arabic-reading"
          style={{
            left: l.left,
            fontSize: l.size,
            animationDuration: `${l.duration}s`,
            animationDelay: `${l.delay}s`,
            color: isDarkMode ? 'rgba(160, 190, 255, 0.28)' : undefined,
          }}
        >
          {l.ch}
        </span>
      ))}

      {/* Rolling hills + swaying flowers */}
      <svg
        className="absolute bottom-0 inset-x-0 w-full h-[26vh] sm:h-[30vh]"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0,200 C180,110 340,120 520,190 C720,270 860,90 1060,130 C1230,165 1340,210 1440,150 L1440,320 L0,320 Z"
          fill={isDarkMode ? '#1f6b52' : '#86efac'}
        />
        <path
          d="M0,250 C200,190 360,230 560,255 C780,282 940,190 1140,210 C1290,225 1380,260 1440,240 L1440,320 L0,320 Z"
          fill={isDarkMode ? '#17563f' : '#4ade80'}
        />
        <path
          d="M0,292 C260,262 480,300 720,288 C980,274 1180,300 1440,278 L1440,320 L0,320 Z"
          fill={isDarkMode ? '#0f4431' : '#22c55e'}
        />
      </svg>

      <div className="absolute bottom-0 inset-x-0 h-[14vh]">
        {FLOWERS.map((f, i) => (
          <div
            key={i}
            className="scene-flower-stem absolute bottom-[2vh]"
            style={{ left: `${f.x}%`, animationDelay: `${f.delay}s` }}
          >
            <div className="flex flex-col items-center">
              <span
                className="block rounded-full"
                style={{
                  width: 14,
                  height: 20,
                  background: f.color,
                  boxShadow: 'inset 0 -4px 0 rgba(0,0,0,0.12)',
                }}
              />
              <span className="block" style={{ width: 3, height: f.h * 0.6, background: '#15803d' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
