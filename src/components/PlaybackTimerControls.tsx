/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Play, Pause, Clock, Plus, Minus, RotateCcw } from 'lucide-react';
import { soundManager } from '../utils/audioSystem';
import { useLanguage } from '../i18n/LanguageContext';

interface PlaybackTimerControlsProps {
  durationSeconds: number;
  onDurationChange: (newDuration: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  remainingTime: number; // in seconds
  onResetTimer: () => void;
}

export const PlaybackTimerControls: React.FC<PlaybackTimerControlsProps> = ({
  durationSeconds,
  onDurationChange,
  isPlaying,
  onTogglePlay,
  remainingTime,
  onResetTimer,
}) => {
  const { t } = useLanguage();
  const percent = Math.min(100, Math.max(0, (remainingTime / durationSeconds) * 100));

  const handleDecrease = () => {
    soundManager.playClick();
    if (durationSeconds > 1) {
      onDurationChange(durationSeconds - 1);
    }
  };

  const handleIncrease = () => {
    soundManager.playClick();
    if (durationSeconds < 20) {
      onDurationChange(durationSeconds + 1);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-2 px-3 flex flex-col gap-2">
      {/* Top Countdown Bar & Digital Display */}
      <div className="kid-chip flex items-center gap-3 rounded-full px-4 py-2.5">
        {/* Stopwatch icon + numbers */}
        <div className="flex items-center gap-1.5 shrink-0 bg-rose-50 border-2 border-rose-200 text-rose-700 px-3 py-1 rounded-full font-mono font-black text-base">
          <Clock className="w-4 h-4 text-rose-600" />
          <span>{remainingTime.toFixed(1)}</span>
          <span className="text-[10px] font-sans">{t.timer.secShort}</span>
        </div>

        {/* Dynamic Countdown Bar */}
        <div className="flex-1 h-4 bg-sky-100 rounded-full overflow-hidden p-0.5 border-2 border-sky-200">
          <div
            className={`kid-progress-fill h-full rounded-full transition-all duration-100 ${
              percent > 30 ? 'bg-emerald-400' : 'bg-rose-400 animate-pulse'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>

        <button
          onClick={() => {
            soundManager.playClick();
            onResetTimer();
          }}
          className="p-1.5 rounded-full hover:bg-sky-100 hover:rotate-180 text-slate-500 transition duration-500 cursor-pointer"
          title={t.timer.resetTitle}
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Speed Selector & Play/Pause Button Controls */}
      <div className="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
        {/* Duration Controller with - and + */}
        <div className="kid-chip flex items-center gap-2 rounded-full px-4 py-2">
          <span className="text-xs font-bold text-amber-900">{t.timer.displayDuration}</span>
          <div className="flex items-center gap-1">
            <button
              onClick={handleDecrease}
              disabled={durationSeconds <= 1}
              className="w-8 h-8 bg-amber-200 hover:bg-amber-300 hover:scale-110 active:scale-90 text-amber-950 disabled:opacity-40 rounded-full flex items-center justify-center font-black transition cursor-pointer shadow-[0_3px_0_#e0b100]"
              title={t.timer.decreaseTime}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="min-w-14 px-1 text-center font-black text-sm text-slate-800">
              {durationSeconds} {t.timer.secondsUnit}
            </span>
            <button
              onClick={handleIncrease}
              disabled={durationSeconds >= 20}
              className="w-8 h-8 bg-amber-200 hover:bg-amber-300 hover:scale-110 active:scale-90 text-amber-950 disabled:opacity-40 rounded-full flex items-center justify-center font-black transition cursor-pointer shadow-[0_3px_0_#e0b100]"
              title={t.timer.increaseTime}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Play/Pause Slideshow Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              soundManager.playClick();
              onTogglePlay();
            }}
            className={`flex items-center gap-2 px-7 py-3 rounded-full font-black text-sm sm:text-base cursor-pointer border-[3px] border-white ${
              isPlaying
                ? 'btn-tactile-yellow text-amber-950'
                : 'btn-tactile-green text-white anim-breathe'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-white" />
                <span>{t.timer.pause}</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>{t.timer.autoPlay}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
