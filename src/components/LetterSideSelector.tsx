/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ARABIC_LETTERS, LetterData, LearningMode } from '../data/arabicCurriculum';
import { Check, Lock, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LetterBoardButton } from './LetterBoardButton';
import { ChallengeButton } from './ChallengeButton';

interface LetterSideSelectorProps {
  currentLetter: LetterData;
  onSelectLetter: (letter: LetterData) => void;
  masteredLetterIds: Set<string>;
  isOpen: boolean;
  onClose: () => void;
  currentMode: LearningMode;
  onSelectMode: (mode: LearningMode) => void;
  syllableFilter?: 'all' | 'sakina' | 'mushaddada' | 'al';
  onSelectSyllableFilter?: (filter: 'all' | 'sakina' | 'mushaddada' | 'al') => void;
  isGuestMode?: boolean;
  allowedLetterIds?: ReadonlySet<string>;
  onLockedLetterClick?: (letter: LetterData) => void;
}

export const LetterSideSelector: React.FC<LetterSideSelectorProps> = ({
  currentLetter,
  onSelectLetter,
  masteredLetterIds,
  isOpen,
  onClose,
  currentMode,
  onSelectMode,
  isGuestMode = false,
  allowedLetterIds,
  onLockedLetterClick,
}) => {
  const { lang, t } = useLanguage();

  return (
    <>
      {/* Mobile Backdrop overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-2xs transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer / Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 right-0 z-50 w-72 sm:w-80 bg-white/95 backdrop-blur-md border-s-4 border-white shadow-2xl p-4 flex flex-col transition-transform duration-300 lg:static lg:w-72 xl:w-80 lg:shadow-[0_10px_0_#b9dcf5,0_20px_34px_rgba(70,130,190,0.28)] lg:rounded-[2rem] lg:border-4 lg:my-auto lg:h-auto overflow-y-auto lg:overflow-visible ${
          isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b-2 border-amber-200">
          <div className="flex items-center gap-2">
            <span className="text-2xl anim-wiggle inline-block">🎯</span>
            <h2 className="text-base sm:text-lg font-black text-amber-900">
              {t.letterSelector.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-amber-200 transition cursor-pointer"
            aria-label={t.letterSelector.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Core Quick Filters + Sub-options */}
        <div className="pt-2 pb-3 border-b border-amber-200">
          <span className="text-xs font-bold text-amber-800 block mb-1.5">
            {t.letterSelector.targetSkill}
          </span>
          <div className="grid grid-cols-3 gap-1.5 mb-2">
            <button
              onClick={() => {
                onSelectMode('haraka');
              }}
              className={`py-2 px-2 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer text-center ${
                currentMode === 'haraka'
                  ? 'btn-tactile-blue text-white'
                  : 'bg-sky-50 hover:bg-amber-100 text-slate-700 border-2 border-sky-100 shadow-[0_3px_0_#cfe8fa] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none'
              }`}
            >
              {t.letterSelector.skillHaraka}
            </button>
            <button
              onClick={() => {
                onSelectMode('madd');
              }}
              className={`py-2 px-2 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer text-center ${
                currentMode === 'madd'
                  ? 'btn-tactile-green text-white'
                  : 'bg-sky-50 hover:bg-amber-100 text-slate-700 border-2 border-sky-100 shadow-[0_3px_0_#cfe8fa] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none'
              }`}
            >
              {t.letterSelector.skillMadd}
            </button>
            <button
              onClick={() => {
                onSelectMode('tanween');
              }}
              className={`py-2 px-2 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer text-center ${
                currentMode === 'tanween'
                  ? 'btn-tactile-purple text-white'
                  : 'bg-sky-50 hover:bg-amber-100 text-slate-700 border-2 border-sky-100 shadow-[0_3px_0_#cfe8fa] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none'
              }`}
            >
              {t.letterSelector.skillTanween}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <button
              onClick={() => {
                onSelectMode('syllable');
              }}
              className={`py-2 px-1 rounded-2xl text-[11px] sm:text-xs leading-tight font-extrabold flex items-center justify-center min-h-[44px] transition cursor-pointer text-center ${
                currentMode === 'syllable'
                  ? 'btn-tactile-yellow text-amber-950'
                  : 'bg-sky-50 hover:bg-amber-100 text-slate-700 border-2 border-sky-100 shadow-[0_3px_0_#cfe8fa] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none'
              }`}
            >
              {t.letterSelector.skillSyllable}
            </button>
            <button
              onClick={() => {
                onSelectMode('word');
              }}
              className={`py-2 px-1 rounded-2xl text-[11px] sm:text-xs leading-tight font-extrabold flex items-center justify-center min-h-[44px] transition cursor-pointer text-center ${
                currentMode === 'word'
                  ? 'btn-tactile-red text-white'
                  : 'bg-sky-50 hover:bg-amber-100 text-slate-700 border-2 border-sky-100 shadow-[0_3px_0_#cfe8fa] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none'
              }`}
            >
              {t.letterSelector.skillWord}
            </button>
            <a
              href="/nqra-wa-nafham.html"
              className="py-2 px-1 rounded-2xl text-[11px] sm:text-xs leading-tight font-extrabold flex items-center justify-center min-h-[44px] text-center transition cursor-pointer bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-2 border-emerald-100 shadow-[0_3px_0_#bfe8d2] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
            >
              {t.letterSelector.skillTexts}
            </a>
          </div>

          {/* زر قراءة لوحة الحروف (المشروع الثاني) */}
          <LetterBoardButton
            fullAccess={!isGuestMode}
            onOpen={() => {
              if (window.innerWidth < 1024) onClose();
            }}
          />

          {/* زر التحدي (المشروع الثاني) */}
          <ChallengeButton
            letter={currentLetter.isolated}
            fullAccess={!isGuestMode}
            onOpen={() => {
              if (window.innerWidth < 1024) onClose();
            }}
          />
        </div>

        {/* Selected letter classification banner */}
        <div className="py-2 flex items-center justify-between text-xs font-bold text-amber-950 gap-1">
          <span>{t.letterSelector.alphabetHeading}</span>
          <span
            className={`text-[11px] px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0 ${
              currentLetter.isSun
                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                : 'bg-teal-100 text-teal-900 border border-teal-300'
            }`}
          >
            <span>
              {currentLetter.isSun ? t.letterSelector.sunLetter : t.letterSelector.moonLetter}
            </span>
          </span>
        </div>

        <div className="flex-1 min-h-[300px] overflow-y-auto lg:overflow-visible lg:flex-none py-3 px-1 scrollbar-thin scrollbar-thumb-amber-300">
          <div className="grid grid-cols-4 sm:grid-cols-4 gap-2">
            {ARABIC_LETTERS.map((letter) => {
              const isSelected = currentLetter.id === letter.id;
              const isMastered = masteredLetterIds.has(letter.id);
              const isLocked = Boolean(
                isGuestMode && allowedLetterIds && !allowedLetterIds.has(letter.id)
              );
              const displayLetterName = lang === 'ar' ? letter.name : letter.transliteration;

              return (
                <button
                  key={letter.id}
                  onClick={() => {
                    if (isLocked) {
                      if (window.innerWidth < 1024) onClose();
                      onLockedLetterClick?.(letter);
                      return;
                    }
                    onSelectLetter(letter);
                    if (window.innerWidth < 1024) onClose();
                  }}
                  className={`relative aspect-square flex flex-col items-center justify-center rounded-3xl transition duration-200 cursor-pointer ${
                    isLocked
                      ? 'bg-slate-100/80 border-2 border-slate-200 opacity-65 hover:opacity-90 hover:border-amber-300'
                      : isSelected
                      ? 'btn-tactile-yellow border-[3px] border-white scale-110 anim-breathe'
                      : 'bg-white hover:bg-amber-50 border-[3px] border-sky-100 shadow-[0_4px_0_#cfe8fa] hover:-translate-y-1 hover:rotate-3 active:translate-y-1 active:shadow-none'
                  }`}
                  title={
                    isLocked
                      ? `${t.letterSelector.letterPrefix} ${displayLetterName} ${t.letterSelector.fullVersionOnlySuffix}`
                      : `${t.letterSelector.letterPrefix} ${displayLetterName}`
                  }
                >
                  {/* Mastered checkmark badge */}
                  {isMastered && !isLocked && (
                    <span className="absolute -top-1.5 -left-1.5 bg-emerald-500 text-white rounded-full p-0.5 shadow-sm border-2 border-white z-10">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}

                  {/* Lock badge for restricted letters in guest mode */}
                  {isLocked && (
                    <span className="absolute -top-1.5 -left-1.5 bg-amber-600 text-white rounded-full p-1 shadow-xs border border-white">
                      <Lock className="w-2.5 h-2.5 stroke-[2.75]" />
                    </span>
                  )}

                  {/* Free badge for Dal and Meem in guest mode */}
                  {isGuestMode && !isLocked && (
                    <span className="absolute -top-1.5 -right-1 bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-xs border border-white leading-none">
                      {t.letterSelector.freeBadge}
                    </span>
                  )}

                  {/* Letter Character with large calligraphic font */}
                  <span
                    dir="rtl"
                    lang="ar"
                    className={`font-arabic-reading text-2xl sm:text-3xl font-extrabold leading-none ${
                      isLocked
                        ? 'text-slate-400'
                        : isSelected
                        ? 'text-blue-800'
                        : 'text-slate-800'
                    }`}
                  >
                    {letter.isolated}
                  </span>

                  <span
                    className={`text-[10px] mt-1 font-bold leading-none ${
                      isLocked ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {displayLetterName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer info: Letter stats */}
        <div className="pt-2 border-t border-amber-200 text-center text-xs font-semibold text-amber-800">
          {isGuestMode ? (
            <span>
              {t.letterSelector.guestFooterPrefix}{' '}
              <span className="text-emerald-700 font-black">{t.letterSelector.guestFooterDal}</span>{' '}
              {t.letterSelector.guestFooterAnd}{' '}
              <span className="text-emerald-700 font-black">{t.letterSelector.guestFooterMeem}</span>{' '}
              {t.letterSelector.guestFooterOnly}
            </span>
          ) : (
            <>
              {t.letterSelector.masteredFooterPrefix}{' '}
              <span className="text-emerald-700 font-black">{masteredLetterIds.size}</span>{' '}
              {t.letterSelector.masteredFooterOf} 28 {t.letterSelector.masteredFooterLetters}
            </>
          )}
        </div>

      </aside>
    </>
  );
};
