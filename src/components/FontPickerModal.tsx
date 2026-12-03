/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Check, Type, Sparkles } from 'lucide-react';
import { ARABIC_FONTS, ArabicFontOption } from '../data/arabicFonts';
import { soundManager } from '../utils/audioSystem';
import { useLanguage } from '../i18n/LanguageContext';

interface FontPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedFontId: string;
  onSelectFont: (font: ArabicFontOption) => void;
  sampleText?: string;
}

export const FontPickerModal: React.FC<FontPickerModalProps> = ({
  isOpen,
  onClose,
  selectedFontId,
  onSelectFont,
  sampleText = 'بَابٌ',
}) => {
  const { lang, dir, t } = useLanguage();

  if (!isOpen) return null;

  const selectedFont = ARABIC_FONTS.find((f) => f.id === selectedFontId);

  return (
    <div
      dir={dir}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
    >
      <div className="bg-amber-50 border-3 border-amber-400 rounded-3xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-800 to-amber-950 text-white p-4 flex items-center justify-between border-b-2 border-amber-600">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-700/80 rounded-xl">
              <Type className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black">{t.fontModal.title}</h2>
              <p className="text-xs text-amber-200 font-medium">{t.fontModal.subtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition cursor-pointer"
            aria-label={t.fontModal.closeAria}
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Live Preview Box */}
        <div className="bg-white p-4 border-b-2 border-amber-200 flex flex-col items-center justify-center text-center shadow-xs">
          <span className="text-xs font-bold text-slate-500 mb-1 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{t.fontModal.previewLabel}</span>
          </span>
          <div
            dir="rtl"
            lang="ar"
            className={`text-5xl sm:text-6xl font-black text-blue-700 my-1 py-1 ${
              selectedFont?.cssClass || 'font-sakkal'
            }`}
          >
            {sampleText}
          </div>
          <span className="text-xs font-bold text-amber-900 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300">
            {lang === 'ar' ? `${selectedFont?.name} (${selectedFont?.enName})` : `${selectedFont?.enName} (${selectedFont?.name})`}
          </span>
        </div>

        {/* Fonts List */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2.5 scrollbar-thin scrollbar-thumb-amber-300">
          {ARABIC_FONTS.map((font) => {
            const isSelected = selectedFontId === font.id;
            const localizedMeta = t.fontModal.fonts[font.id];

            return (
              <button
                key={font.id}
                onClick={() => {
                  soundManager.playClick();
                  onSelectFont(font);
                }}
                className={`w-full text-start p-3.5 rounded-2xl border-2 transition duration-150 flex items-center justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-amber-100/90 border-amber-500 shadow-md scale-101'
                    : 'bg-white hover:bg-amber-50/80 border-slate-200/90 shadow-2xs hover:border-amber-300'
                }`}
              >
                {/* Font info and Sample */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-sm sm:text-base font-black text-slate-900">
                      {lang === 'ar' ? font.name : font.enName}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 font-sans">
                      ({lang === 'ar' ? font.enName : font.name})
                    </span>
                    <span className="text-[10px] font-extrabold bg-amber-200/80 text-amber-950 px-2 py-0.5 rounded-md">
                      {localizedMeta?.badge || font.badge}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 font-medium mb-1.5 leading-relaxed">
                    {localizedMeta?.description || font.description}
                  </p>

                  {/* Word Sample rendered in this specific font */}
                  <div
                    dir="rtl"
                    lang="ar"
                    className={`text-2xl sm:text-3xl font-extrabold text-blue-700 inline-block bg-blue-50/60 border border-blue-100 px-3 py-1 rounded-xl ${font.cssClass}`}
                  >
                    بَابٌ مَفْتُوحٌ · قَلَمٌ جَمِيلٌ
                  </div>
                </div>

                {/* Selection Radio / Checkmark */}
                <div className="shrink-0">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition ${
                      isSelected
                        ? 'bg-emerald-500 border-emerald-600 text-white shadow-xs'
                        : 'border-slate-300 bg-slate-50'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="bg-amber-100/80 p-3 border-t border-amber-200 flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-amber-900">{t.fontModal.appliedNote}</span>
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="btn-tactile-yellow text-white font-black text-xs sm:text-sm px-6 py-2 rounded-xl border border-amber-600 cursor-pointer shrink-0"
          >
            {t.fontModal.confirmBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
