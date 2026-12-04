/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Globe, Check } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { CenteredPopup } from './CenteredPopup';

interface LanguageSwitcherProps {
  buttonClassName?: string;
  compact?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  buttonClassName,
  compact = false,
}) => {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const currentOpt = LANGUAGE_OPTIONS.find((o) => o.code === lang) || LANGUAGE_OPTIONS[0];

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={
          buttonClassName ||
          'h-11 sm:h-12 px-2.5 sm:px-3 rounded-2xl flex items-center justify-center gap-1.5 border-2 shadow-xs transition duration-150 hover:scale-105 active:scale-95 cursor-pointer bg-white/95 hover:bg-white text-amber-950 border-amber-300 hover:border-amber-400 font-black text-xs'
        }
        title={t.languageMenuTitle}
        aria-label={t.languageMenuTitle}
      >
        <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 dark:text-amber-300 stroke-[2.25] shrink-0" />
        <span className="font-mono font-black text-[11px] sm:text-xs">
          {compact ? currentOpt.shortLabel : currentOpt.nativeName}
        </span>
      </button>

      <CenteredPopup open={open} onClose={() => setOpen(false)} widthClassName="w-64">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-amber-100 dark:border-slate-800">
          <span className="text-xs font-black text-amber-950 dark:text-amber-300 flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-amber-600" />
            <span>{t.languageMenuTitle}</span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-xs text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div className="space-y-1">
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = opt.code === lang;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => {
                  setLang(opt.code);
                  setOpen(false);
                }}
                className={`w-full px-3 py-2 rounded-xl text-xs font-black flex items-center justify-between transition cursor-pointer ${
                  active
                    ? 'bg-amber-600 text-white'
                    : 'hover:bg-amber-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100'
                }`}
              >
                <span>{opt.nativeName}</span>
                <span className="flex items-center gap-1 text-[10px] font-mono opacity-80">
                  {opt.shortLabel}
                  {active && <Check className="w-3.5 h-3.5" />}
                </span>
              </button>
            );
          })}
        </div>
      </CenteredPopup>
    </div>
  );
};
