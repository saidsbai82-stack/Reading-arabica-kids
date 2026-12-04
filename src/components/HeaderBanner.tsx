/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Type,
  HelpCircle,
  Sun,
  Moon,
  Gauge,
  Check,
  ShieldCheck,
  LogOut,
  UserCheck,
  KeyRound,
} from 'lucide-react';
import { LearningMode, LetterData } from '../data/arabicCurriculum';
import { Student, isPhotoUrl } from '../data/studentStorage';
import { soundManager } from '../utils/audioSystem';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeaderBannerProps {
  currentLetter: LetterData;
  currentMode: LearningMode;
  onSelectMode: (mode: LearningMode) => void;
  currentIndex: number;
  totalItems: number;
  isMuted: boolean;
  onToggleMute: () => void;
  speechRate?: number;
  onSpeechRateChange?: (rate: number) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenLetterDrawer: () => void;
  onOpenFontPicker: () => void;
  currentFontName?: string;
  syllableFilter?: 'all' | 'sakina' | 'mushaddada' | 'al';
  onSelectSyllableFilter?: (filter: 'all' | 'sakina' | 'mushaddada' | 'al') => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenStudentModal: () => void;
  onOpenHelpModal: () => void;
  activeStudent?: Student;
  userEmail?: string | null;
  userDisplayName?: string | null;
  isAdmin?: boolean;
  pendingRequestsCount?: number;
  onOpenAdminModal?: () => void;
  onSignOut?: () => void;
  isGuestMode?: boolean;
  onRequestFullAccess?: () => void;
}

export const HeaderBanner: React.FC<HeaderBannerProps> = ({
  currentLetter,
  currentMode,
  currentIndex,
  totalItems,
  isMuted,
  onToggleMute,
  speechRate = 0.85,
  onSpeechRateChange,
  isFullscreen,
  onToggleFullscreen,
  onOpenLetterDrawer,
  onOpenFontPicker,
  currentFontName,
  isDarkMode,
  onToggleDarkMode,
  onOpenStudentModal,
  onOpenHelpModal,
  activeStudent,
  userEmail,
  userDisplayName,
  isAdmin = false,
  pendingRequestsCount = 0,
  onOpenAdminModal,
  onSignOut,
  isGuestMode = false,
  onRequestFullAccess,
}) => {
  const { t } = useLanguage();
  const [isAudioMenuOpen, setIsAudioMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const audioMenuRef = useRef<HTMLDivElement>(null);
  const accountMenuRef = useRef<HTMLDivElement>(null);

  // Close popovers on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (audioMenuRef.current && !audioMenuRef.current.contains(e.target as Node)) {
        setIsAudioMenuOpen(false);
      }
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target as Node)) {
        setIsAccountMenuOpen(false);
      }
    };
    if (isAudioMenuOpen || isAccountMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isAudioMenuOpen, isAccountMenuOpen]);

  const progressPercent = totalItems > 0 ? Math.round(((currentIndex + 1) / totalItems) * 100) : 0;

  // Uniform "bubble" styling for ALL top icons (white, glossy, thick ledge)
  const topIconBtnClass = `
    kid-icon-btn w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center
    text-blue-800 dark:text-amber-300 cursor-pointer shrink-0
  `;

  const languageSwitcherBtnClass = `
    kid-icon-btn h-12 sm:h-14 px-3.5 rounded-full flex items-center justify-center gap-1.5
    cursor-pointer shrink-0 font-black text-sm text-blue-800 dark:text-amber-300
  `;

  return (
    <header className="relative z-40 w-full pt-3 pb-2 px-3 sm:px-6 flex flex-col items-center">
      {/* TOP ROW: Pure Icons Only */}
      <div className="kid-panel relative z-20 w-full max-w-4xl rounded-[2.25rem] px-3 sm:px-5 py-3 flex items-center justify-center gap-2.5 sm:gap-3.5 mb-4 flex-wrap anim-pop">
        {/* 1. Target Letter */}
        <button
          onClick={() => {
            soundManager.playClick();
            onOpenLetterDrawer();
          }}
          className="btn-tactile-yellow w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-[3px] border-white cursor-pointer shrink-0 anim-wiggle"
          title={`${t.header.letterTooltip}: ${currentLetter.isolated}`}
          aria-label={`${t.header.letterTooltip} ${currentLetter.isolated}`}
        >
          <span
            dir="rtl"
            lang="ar"
            className="font-arabic-reading text-3xl sm:text-4xl font-black text-amber-950 leading-none select-none drop-shadow-[0_2px_0_rgba(255,255,255,0.6)]"
          >
            {currentLetter.isolated}
          </span>
        </button>

        {/* 2. Student Profile */}
        <button
          onClick={() => {
            soundManager.playClick();
            onOpenStudentModal();
          }}
          className={`${topIconBtnClass} relative group overflow-hidden`}
          title={
            activeStudent
              ? `${t.header.profileNameTooltip} ${activeStudent.name}`
              : t.header.profileTooltip
          }
          aria-label={t.header.profileTooltip}
        >
          {activeStudent && isPhotoUrl(activeStudent.avatar) ? (
            <img
              src={activeStudent.avatar}
              alt={activeStudent.name}
              className="w-full h-full object-cover rounded-full"
            />
          ) : (
            <span className="text-2xl sm:text-3xl leading-none select-none">
              {activeStudent?.avatar === '👧' ? '👧' : '👦'}
            </span>
          )}
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full shadow-xs anim-ring" />
        </button>

        {/* 3. Font Style */}
        <button
          onClick={() => {
            soundManager.playClick();
            onOpenFontPicker();
          }}
          className={topIconBtnClass}
          title={currentFontName ? `${t.header.fontTooltip} (${currentFontName})` : t.header.fontTooltip}
          aria-label={t.header.fontTooltip}
        >
          <Type className="w-5 h-5 sm:w-6 sm:h-6 text-amber-800 dark:text-amber-300 stroke-[2.5]" />
        </button>

        {/* 4. Day/Night Mode */}
        <button
          onClick={() => {
            soundManager.playClick();
            onToggleDarkMode();
          }}
          className={topIconBtnClass}
          title={isDarkMode ? t.header.darkModeToDay : t.header.darkModeToNight}
          aria-label={isDarkMode ? t.header.darkModeToDay : t.header.darkModeToNight}
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 stroke-[2.5]" />
          ) : (
            <Moon className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-700 stroke-[2.5]" />
          )}
        </button>

        {/* 5. Fullscreen */}
        <button
          onClick={() => {
            soundManager.playClick();
            onToggleFullscreen();
          }}
          className={topIconBtnClass}
          title={isFullscreen ? t.header.fullscreenExit : t.header.fullscreenEnter}
          aria-label={isFullscreen ? t.header.fullscreenExit : t.header.fullscreenEnter}
        >
          {isFullscreen ? (
            <Minimize2 className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 stroke-[2.5]" />
          ) : (
            <Maximize2 className="w-5 h-5 sm:w-6 sm:h-6 text-slate-700 dark:text-slate-200 stroke-[2.5]" />
          )}
        </button>

        {/* 6. Audio & Speed */}
        <div className="sm:relative" ref={audioMenuRef}>
          <button
            onClick={() => {
              soundManager.playClick();
              setIsAudioMenuOpen((prev) => !prev);
            }}
            className={topIconBtnClass}
            title={t.header.audioTooltip}
            aria-label={t.header.audioTooltip}
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 text-rose-500 stroke-[2.5]" />
            ) : (
              <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 stroke-[2.5]" />
            )}
          </button>

          {isAudioMenuOpen && (
            <div className="absolute top-full max-sm:top-auto mt-2 left-1/2 -translate-x-1/2 z-50 w-64 max-w-[calc(100vw-1.5rem)] bg-white dark:bg-slate-900 border-4 border-white dark:border-slate-600 rounded-3xl p-4 shadow-2xl animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-amber-100 dark:border-slate-800">
                <span className="text-xs font-black text-amber-950 dark:text-amber-300 flex items-center gap-1.5">
                  <Gauge className="w-4 h-4 text-amber-600" />
                  <span>{t.header.audioPanelTitle}</span>
                </span>
                <button
                  onClick={() => setIsAudioMenuOpen(false)}
                  className="text-xs text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="pt-2 pb-2">
                <button
                  onClick={() => {
                    onToggleMute();
                    soundManager.playClick();
                  }}
                  className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer ${
                    isMuted
                      ? 'bg-rose-100 text-rose-800 border border-rose-300'
                      : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                  }`}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isMuted ? t.header.audioMutedBtn : t.header.audioActiveBtn}</span>
                </button>
              </div>

              {onSpeechRateChange && (
                <div className="pt-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    <span>{t.header.speechRateLabel}</span>
                    <span className="text-amber-700 dark:text-amber-400 font-mono font-black">
                      {speechRate.toFixed(2)}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="1.3"
                    step="0.05"
                    value={speechRate}
                    onChange={(e) => onSpeechRateChange(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-bold mt-1 gap-1">
                    <span>{t.header.speechRateSlow}</span>
                    <span>{t.header.speechRateNormal}</span>
                    <span>{t.header.speechRateFast}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 7. Help */}
        <button
          onClick={() => {
            soundManager.playClick();
            onOpenHelpModal();
          }}
          className={topIconBtnClass}
          title={t.header.helpTooltip}
          aria-label={t.header.helpTooltip}
        >
          <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-amber-700 dark:text-amber-300 stroke-[2.5]" />
        </button>

        {/* 8. UI Language Switcher */}
        <LanguageSwitcher buttonClassName={languageSwitcherBtnClass} compact />

        {/* 9. Admin Access Manager */}
        {isAdmin && onOpenAdminModal && (
          <button
            onClick={() => {
              soundManager.playClick();
              onOpenAdminModal();
            }}
            className={`${topIconBtnClass} relative`}
            title={t.header.adminTooltip}
            aria-label={t.header.adminTooltip}
          >
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-700 dark:text-emerald-400 stroke-[2.5]" />
            {pendingRequestsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 bg-rose-600 text-white text-[10px] font-black rounded-full border-2 border-white flex items-center justify-center shadow-xs">
                {pendingRequestsCount}
              </span>
            )}
          </button>
        )}

        {/* 10. Google Account / Full Version Unlock */}
        {isGuestMode && onRequestFullAccess ? (
          <button
            onClick={() => {
              soundManager.playClick();
              onRequestFullAccess();
            }}
            className={topIconBtnClass}
            title={t.header.unlockFullTooltip}
            aria-label={t.header.unlockAllLettersBtn}
          >
            <KeyRound className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-700 dark:text-emerald-400 stroke-[2.5]" />
          </button>
        ) : (
          onSignOut && (
            <div className="sm:relative" ref={accountMenuRef}>
              <button
                onClick={() => {
                  soundManager.playClick();
                  setIsAccountMenuOpen((prev) => !prev);
                }}
                className={topIconBtnClass}
                title={userEmail ? `${t.header.accountTooltip}: ${userEmail}` : t.header.accountTooltip}
                aria-label={t.header.accountTooltip}
              >
                <UserCheck className="w-5 h-5 sm:w-6 sm:h-6 text-blue-700 dark:text-blue-400 stroke-[2.5]" />
              </button>

              {isAccountMenuOpen && (
                <div className="absolute top-full max-sm:top-auto mt-2 left-1/2 -translate-x-1/2 z-50 w-64 max-w-[calc(100vw-1.5rem)] bg-white dark:bg-slate-900 border-4 border-white dark:border-slate-600 rounded-3xl p-4 shadow-2xl animate-fadeIn space-y-2.5">
                  <div className="border-b border-amber-100 dark:border-slate-800 pb-2 text-start">
                    <div className="text-xs font-black text-amber-950 dark:text-amber-300 truncate">
                      {userDisplayName || t.header.googleAccountFallback}
                    </div>
                    {userEmail && (
                      <div dir="ltr" className="text-[11px] font-bold text-slate-500 dark:text-slate-400 truncate text-start">
                        {userEmail}
                      </div>
                    )}
                  </div>

                  {isAdmin && onOpenAdminModal && (
                    <button
                      onClick={() => {
                        setIsAccountMenuOpen(false);
                        onOpenAdminModal();
                      }}
                      className="w-full py-2 px-3 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-black text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-emerald-700" />
                      <span>{t.header.manageAccessBtn}</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setIsAccountMenuOpen(false);
                      onSignOut();
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-black text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t.header.signOutBtn}</span>
                  </button>
                </div>
              )}
            </div>
          )
        )}
      </div>

      {/* Progress & Item Counter strip */}
      <div className="kid-chip w-full max-w-xl flex items-center justify-between gap-3 rounded-full px-5 py-2.5 mb-3 anim-pop">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200">
          <span className="p-1.5 bg-amber-100 dark:bg-slate-800 rounded-full text-base anim-wiggle">
            {currentMode === 'word' ? '📖' : currentMode === 'syllable' ? '🧩' : '✨'}
          </span>
          <span>
            {t.stages[currentMode]}{' '}
            <span className="text-blue-700 dark:text-blue-400 font-extrabold">{currentIndex + 1}</span>{' '}
            {t.ofLabel}{' '}
            <span className="text-slate-600 dark:text-slate-400 font-extrabold">{totalItems}</span>
          </span>
        </div>

        <div className="flex-1 max-w-xs">
          <div className="w-full h-4 bg-sky-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border-2 border-sky-200 dark:border-slate-700">
            <div
              className="kid-progress-fill h-full bg-emerald-400 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <span className="text-sm font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-slate-800 px-2.5 py-0.5 rounded-full">{progressPercent}%</span>
      </div>

      {isGuestMode && onRequestFullAccess && (
        <div className="kid-chip w-full max-w-xl flex flex-wrap items-center justify-between gap-2 rounded-3xl px-4 py-2 text-xs">
          <span className="font-bold text-emerald-950 dark:text-emerald-200">
            {t.header.guestBannerPrefix}{' '}
            <span className="font-black">{t.header.guestBannerLetters}</span>{' '}
            {t.header.guestBannerSuffix}
          </span>
          <button
            onClick={onRequestFullAccess}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[11px] px-3 py-1 rounded-lg transition cursor-pointer flex items-center gap-1 shadow-2xs"
          >
            <KeyRound className="w-3 h-3" />
            <span>{t.header.unlockAllLettersBtn}</span>
          </button>
        </div>
      )}
    </header>
  );
};
