/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Volume2, Gauge, Palette, Check, ShieldCheck, LogOut, KeyRound, Globe } from 'lucide-react';
import { soundManager } from '../utils/audioSystem';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  autoSpeak?: boolean;
  onToggleAutoSpeak?: () => void;
  speechRate: number;
  onSpeechRateChange: (rate: number) => void;
  colorCoded: boolean;
  onToggleColorCoded: () => void;
  durationSeconds: number;
  onDurationChange: (duration: number) => void;
  teacherTitle?: string;
  onTeacherTitleChange?: (title: string) => void;
  selectedFontId?: string;
  onOpenFontPicker?: () => void;
  onOpenVoiceStudio?: () => void;
  userEmail?: string | null;
  isAdmin?: boolean;
  onOpenAdminModal?: () => void;
  onSignOut?: () => void;
  isGuestMode?: boolean;
  onRequestFullAccess?: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  isMuted,
  onToggleMute,
  autoSpeak = true,
  onToggleAutoSpeak,
  speechRate,
  onSpeechRateChange,
  colorCoded,
  onToggleColorCoded,
  onOpenFontPicker,
  userEmail,
  isAdmin = false,
  onOpenAdminModal,
  onSignOut,
  isGuestMode = false,
  onRequestFullAccess,
}) => {
  const { lang, setLang, dir, isRtl, t } = useLanguage();

  if (!isOpen) return null;

  const activeKnobClass = isRtl ? '-translate-x-6' : 'translate-x-6';

  return (
    <div
      dir={dir}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-amber-50 border-3 border-amber-400 rounded-3xl w-full max-w-lg max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-700 to-amber-900 text-white p-4 flex items-center justify-between">
          <h2 className="text-lg font-black flex items-center gap-2">
            <span>⚙️</span>
            <span>{t.settingsModal.title}</span>
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-xl bg-black/20 hover:bg-black/30 transition cursor-pointer"
            aria-label={t.adminModal.closeAria}
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Settings Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* UI Language Switcher Card */}
          <div className="bg-white p-3.5 rounded-2xl border border-amber-200">
            <div className="flex items-center gap-3 mb-2.5">
              <div className="p-2 bg-amber-100 text-amber-800 rounded-xl">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 block">
                  {t.settingsModal.languageLabel}
                </span>
                <span className="text-xs text-slate-500">{t.settingsModal.languageDesc}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {LANGUAGE_OPTIONS.map((opt) => {
                const isSelected = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setLang(opt.code);
                    }}
                    className={`py-2 px-2.5 rounded-xl text-xs font-black transition cursor-pointer border flex items-center justify-center gap-1.5 ${
                      isSelected
                        ? 'bg-amber-700 text-white border-amber-800 shadow-xs'
                        : 'bg-slate-50 hover:bg-amber-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span>{opt.nativeName}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Audio Effects Toggle */}
          <div className="bg-white p-3.5 rounded-2xl border border-amber-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 text-amber-800 rounded-xl shrink-0">
                <Volume2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 block">
                  {t.settingsModal.soundEffectsTitle}
                </span>
                <span className="text-xs text-slate-500">{t.settingsModal.soundEffectsDesc}</span>
              </div>
            </div>

            <button
              onClick={() => {
                soundManager.playClick();
                onToggleMute();
              }}
              className={`w-12 h-6 rounded-full p-1 transition cursor-pointer shrink-0 ${
                !isMuted ? 'bg-emerald-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                  !isMuted ? activeKnobClass : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Interactive Auto-Pronunciation Toggle */}
          {onToggleAutoSpeak && (
            <div className="bg-white p-3.5 rounded-2xl border border-amber-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl shrink-0">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-bold text-slate-900 block">
                    {t.settingsModal.autoSpeakTitle}
                  </span>
                  <span className="text-xs text-slate-500">{t.settingsModal.autoSpeakDesc}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  soundManager.playClick();
                  onToggleAutoSpeak();
                }}
                className={`w-12 h-6 rounded-full p-1 transition cursor-pointer shrink-0 ${
                  autoSpeak ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                    autoSpeak ? activeKnobClass : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          )}

          {/* Voice Speech Speed */}
          <div className="bg-white p-3.5 rounded-2xl border border-amber-200">
            <div className="flex items-center gap-3 mb-2.5">
              <div className="p-2 bg-blue-100 text-blue-800 rounded-xl">
                <Gauge className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 block">
                  {t.settingsModal.speechSpeedTitle}
                </span>
                <span className="text-xs text-slate-500">{t.settingsModal.speechSpeedDesc}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: t.settingsModal.speedSlow, val: 0.7 },
                { label: t.settingsModal.speedNormal, val: 0.85 },
                { label: t.settingsModal.speedFast, val: 1.0 },
              ].map((opt) => (
                <button
                  key={opt.val}
                  onClick={() => {
                    soundManager.playClick();
                    onSpeechRateChange(opt.val);
                  }}
                  className={`py-1.5 px-2 rounded-xl text-xs font-black transition cursor-pointer border ${
                    speechRate === opt.val
                      ? 'bg-blue-600 text-white border-blue-700 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tashkeel & Target Letter Coloring */}
          <div className="bg-white p-3.5 rounded-2xl border border-amber-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-rose-100 text-rose-800 rounded-xl shrink-0">
                <Palette className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 block">
                  {t.settingsModal.colorCodingTitle}
                </span>
                <span className="text-xs text-slate-500">{t.settingsModal.colorCodingDesc}</span>
              </div>
            </div>

            <button
              onClick={() => {
                soundManager.playClick();
                onToggleColorCoded();
              }}
              className={`w-12 h-6 rounded-full p-1 transition cursor-pointer shrink-0 ${
                colorCoded ? 'bg-blue-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                  colorCoded ? activeKnobClass : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Arabic Font Selection */}
          <div className="bg-white p-3.5 rounded-2xl border border-amber-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 text-amber-800 rounded-xl shrink-0">
                <span className="text-base">🔤</span>
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 block">
                  {t.settingsModal.fontTitle}
                </span>
                <span className="text-xs text-slate-500">{t.settingsModal.fontDesc}</span>
              </div>
            </div>

            {onOpenFontPicker && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  onOpenFontPicker();
                }}
                className="bg-amber-100 hover:bg-amber-200 text-amber-950 font-black text-xs px-3.5 py-1.5 rounded-xl border border-amber-300 transition cursor-pointer shrink-0"
              >
                {t.settingsModal.changeFontBtn}
              </button>
            )}
          </div>

          {/* Guest Mode Unlock Card or Google Account Controls */}
          {isGuestMode && onRequestFullAccess ? (
            <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-300 flex flex-wrap items-center justify-between gap-2.5">
              <div>
                <span className="text-sm font-black text-emerald-950 block">
                  {t.settingsModal.guestModeTitle}
                </span>
                <span className="text-xs text-emerald-800 font-bold block">
                  {t.settingsModal.guestModeDesc}
                </span>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onRequestFullAccess();
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-3.5 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>{t.settingsModal.unlockAllBtn}</span>
              </button>
            </div>
          ) : (
            onSignOut && (
              <div className="bg-white p-3.5 rounded-2xl border border-amber-200 flex flex-wrap items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <span className="text-sm font-bold text-slate-900 block">
                    {t.settingsModal.connectedGoogleTitle}
                  </span>
                  {userEmail && (
                    <span dir="ltr" className="text-xs text-slate-500 font-bold block truncate text-start">
                      {userEmail}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {isAdmin && onOpenAdminModal && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenAdminModal();
                      }}
                      className="bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-black text-xs px-3 py-1.5 rounded-xl border border-emerald-300 transition cursor-pointer flex items-center gap-1"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{t.settingsModal.codesApprovalsBtn}</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      onClose();
                      onSignOut();
                    }}
                    className="bg-rose-50 hover:bg-rose-100 text-rose-700 font-black text-xs px-3 py-1.5 rounded-xl border border-rose-200 transition cursor-pointer flex items-center gap-1"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t.settingsModal.signOutShortBtn}</span>
                  </button>
                </div>
              </div>
            )
          )}
        </div>

        {/* Footer */}
        <div className="bg-amber-100/80 p-3 border-t border-amber-200 flex justify-end">
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs sm:text-sm px-6 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            <span>{t.settingsModal.saveAndCloseBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
