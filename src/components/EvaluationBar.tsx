/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Settings, BookmarkX, Trophy } from 'lucide-react';
import { soundManager } from '../utils/audioSystem';
import { useLanguage } from '../i18n/LanguageContext';

interface EvaluationBarProps {
  onSuccess?: () => void;
  onFailure?: () => void;
  missedCount: number;
  earnedBadgesCount?: number;
  onOpenMissedModal: () => void;
  onOpenProgressModal: () => void;
  onOpenSettingsModal: () => void;
}

export const EvaluationBar: React.FC<EvaluationBarProps> = ({
  missedCount,
  earnedBadgesCount = 0,
  onOpenMissedModal,
  onOpenProgressModal,
  onOpenSettingsModal,
}) => {
  const { t } = useLanguage();

  const itemBase =
    'group relative flex flex-col items-center gap-1 px-2 sm:px-4 pt-1 pb-0.5 cursor-pointer transition-transform duration-200 hover:-translate-y-1.5 active:scale-90';
  const tileBase =
    'relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center border-[3px] border-white transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6';
  const labelBase = 'text-[11px] sm:text-sm font-black leading-none whitespace-nowrap';

  return (
    <footer className="sticky bottom-3 z-30 w-full px-3 pb-[env(safe-area-inset-bottom)] pointer-events-none">
      <div className="kid-panel pointer-events-auto max-w-md sm:max-w-xl mx-auto rounded-[2.25rem] px-3 sm:px-5 py-2.5 flex items-end justify-around gap-1 anim-pop">
        {/* Review Stumbled / Missed Words Button */}
        <button
          onClick={() => {
            soundManager.playClick();
            onOpenMissedModal();
          }}
          className={itemBase}
        >
          <span className={`${tileBase} btn-tactile-red ${missedCount > 0 ? 'anim-wiggle' : 'opacity-90'}`}>
            <BookmarkX className="w-6 h-6 sm:w-7 sm:h-7 text-white stroke-[2.75]" />
            <span
              className={`absolute -top-2 -end-2 min-w-6 h-6 px-1.5 rounded-full text-xs font-black flex items-center justify-center border-2 border-white shadow-sm ${
                missedCount > 0 ? 'bg-amber-300 text-amber-950 anim-ring' : 'bg-white text-rose-500'
              }`}
            >
              {missedCount}
            </span>
          </span>
          <span className={`${labelBase} ${missedCount > 0 ? 'text-rose-600' : 'text-slate-600 dark:text-slate-300'}`}>
            {t.evalBar.reviewMissed}
          </span>
        </button>

        {/* Progress & Encouragement Badges Button (raised "hero" tile like the reference nav) */}
        <button
          onClick={() => {
            soundManager.playClick();
            onOpenProgressModal();
          }}
          className={`${itemBase} -mt-6`}
        >
          <span
            className={`${tileBase} btn-tactile-yellow !w-16 !h-16 sm:!w-[4.5rem] sm:!h-[4.5rem] !rounded-[1.6rem] anim-float`}
          >
            <Trophy className="w-8 h-8 sm:w-9 sm:h-9 text-amber-950 stroke-[2.5]" />
            <span className="absolute -top-2 -end-2 min-w-6 h-6 px-1.5 rounded-full bg-rose-500 text-white text-xs font-black flex items-center justify-center border-2 border-white shadow-sm">
              {earnedBadgesCount}
            </span>
          </span>
          <span className={`${labelBase} text-blue-700 dark:text-amber-300`}>{t.evalBar.progressBadges}</span>
        </button>

        {/* Settings Button */}
        <button
          onClick={() => {
            soundManager.playClick();
            onOpenSettingsModal();
          }}
          className={itemBase}
        >
          <span className={`${tileBase} btn-tactile-purple`}>
            <Settings className="w-6 h-6 sm:w-7 sm:h-7 text-white stroke-[2.75] transition-transform duration-500 group-hover:rotate-180" />
          </span>
          <span className={`${labelBase} text-slate-600 dark:text-slate-300`}>{t.evalBar.settings}</span>
        </button>
      </div>
    </footer>
  );
};
