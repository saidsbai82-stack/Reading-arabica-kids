/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { ChevronRight, ChevronLeft, Volume2, Sparkles, Layers, Check, X } from 'lucide-react';
import { ReadingItem } from '../data/arabicCurriculum';
import {
  speakArabic,
  speakSyllable,
  hasArabicMadd,
  soundManager,
  triggerCelebrationConfetti,
  subscribeAudioPlayback,
  getAudioPlaybackState,
} from '../utils/audioSystem';
import { renderArabicHighlighted } from '../utils/arabicHighlighter';
import { WordCartoonIllustration } from './WordCartoonIllustration';
import { useLanguage } from '../i18n/LanguageContext';

interface ReadingFlashcardProps {
  item: ReadingItem;
  targetLetterChar: string;
  onNext: () => void;
  onPrev: () => void;
  onSuccess: () => void;
  onFailure: () => void;
  speechRate?: number;
  colorCoded?: boolean;
  fontClass?: string;
  fontName?: string;
  onOpenFontPicker?: () => void;
}

export const ReadingFlashcard: React.FC<ReadingFlashcardProps> = ({
  item,
  targetLetterChar,
  onNext,
  onPrev,
  onSuccess,
  onFailure,
  speechRate = 0.85,
  fontClass = 'font-sakkal',
}) => {
  const { t } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(() => {
    const state = getAudioPlaybackState();
    return state.isPlaying && state.sourceTag !== 'syllable';
  });
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [speakingSyllableIndex, setSpeakingSyllableIndex] = useState<number | null>(null);
  const playbackTokenRef = useRef(0);

  const isWordWithMadd =
    item.type === 'madd' ||
    item.categoryTitle?.includes('مد') ||
    hasArabicMadd(item.text);

  // Sync visual speaking state across all interactive triggers
  React.useEffect(() => {
    return subscribeAudioPlayback((state) => {
      if (!state.isPlaying) {
        setIsSpeaking(false);
        return;
      }
      if (state.sourceTag === 'syllable') {
        setIsSpeaking(false);
      } else {
        setIsSpeaking(true);
      }
    });
  }, []);

  // Reset breakdown when switching to a new card
  React.useEffect(() => {
    playbackTokenRef.current += 1;
    setShowBreakdown(false);
    setSpeakingSyllableIndex(null);
  }, [item.id]);

  const handleSpeak = () => {
    const token = ++playbackTokenRef.current;
    setSpeakingSyllableIndex(null);
    setIsSpeaking(true);
    speakArabic(
      item.audioPrompt || item.text,
      speechRate,
      () => {
        if (playbackTokenRef.current === token) {
          setIsSpeaking(false);
        }
      },
      isWordWithMadd,
      { sourceTag: 'card' }
    );
  };

  const handleSyllableClick = (syl: string, index: number) => {
    const token = ++playbackTokenRef.current;
    setIsSpeaking(false);
    setSpeakingSyllableIndex(index);
    speakSyllable(syl, speechRate, () => {
      if (playbackTokenRef.current === token) {
        setSpeakingSyllableIndex(null);
      }
    });
  };

  const handleSuccessClick = () => {
    soundManager.playSuccess();
    triggerCelebrationConfetti();
    onSuccess();
  };

  const handleFailureClick = () => {
    soundManager.playEncourage();
    onFailure();
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6 py-2 px-2 sm:px-4">
      {/* Main Flashcard Column with Right & Left Navigation Arrows and Action Icons below */}
      <div className="relative flex-1 w-full flex flex-col items-center gap-3 order-1 md:order-1">
        {/* Keep stage arrows physically oriented for Arabic reading progression (Right = Prev, Left = Next) */}
        <div dir="rtl" className="relative w-full flex items-center justify-between gap-1 sm:gap-3">
          {/* Right Arrow (Previous) */}
          <button
            onClick={onPrev}
            className="btn-tactile-yellow shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white border-[3px] border-white cursor-pointer z-10 hover:scale-110"
            title={t.flashcard.prevTitle}
            aria-label={t.flashcard.prevTitle}
          >
            <ChevronRight className="w-7 h-7 sm:w-8 sm:h-8 stroke-[3]" />
          </button>

          {/* The Orange Card Board - Arabic reading content always stays dir="rtl" lang="ar" */}
          <div className="card-stage relative flex-1 min-h-[220px] sm:min-h-[260px] md:min-h-[290px] rounded-3xl p-5 sm:p-8 flex flex-col items-center justify-center overflow-hidden">
            <div
              key={item.id || item.text}
              dir="rtl"
              lang="ar"
              className="text-center select-text my-auto animate-slide-rtl w-full"
            >
              {!showBreakdown ? (
                <div className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={handleSpeak}
                    className={`group rounded-3xl px-4 py-2 transition duration-200 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 active:scale-95 ${
                      isSpeaking
                        ? 'scale-110 bg-amber-100/50 dark:bg-amber-900/20 anim-breathe'
                        : 'hover:scale-103 hover:bg-amber-50/40 dark:hover:bg-slate-800/30'
                    }`}
                    title={t.flashcard.tapToListen}
                    aria-label={`${t.flashcard.tapToListen}: ${item.text}`}
                  >
                    <div
                      className={`${fontClass} text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black leading-tight text-center tracking-normal drop-shadow-xs transition duration-200`}
                    >
                      {renderArabicHighlighted(
                        item.text,
                        targetLetterChar,
                        'text-rose-600 dark:text-rose-400 font-black',
                        'text-blue-700 dark:text-blue-300'
                      )}
                    </div>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center my-auto w-full gap-4 sm:gap-5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSpeak();
                    }}
                    className={`${fontClass} inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl border-2 text-2xl sm:text-3xl font-black transition cursor-pointer shadow-xs ${
                      isSpeaking
                        ? 'bg-amber-100 dark:bg-amber-900/60 border-amber-500 ring-2 ring-amber-300'
                        : 'bg-white/80 hover:bg-amber-50 dark:bg-slate-800/80 border-amber-200 dark:border-slate-600'
                    }`}
                    title={t.flashcard.listenFullWord}
                    aria-label={`${t.flashcard.listenFullWord} ${item.text}`}
                  >
                    {renderArabicHighlighted(
                      item.text,
                      targetLetterChar,
                      'text-rose-600 dark:text-rose-400 font-black',
                      'text-blue-800 dark:text-blue-200'
                    )}
                    <Volume2
                      className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        isSpeaking ? 'text-amber-600 animate-bounce' : 'text-amber-500'
                      }`}
                    />
                  </button>

                  {item.breakdown && item.breakdown.length > 0 && (
                    <div className="flex items-center justify-center gap-2.5 sm:gap-4 flex-wrap select-text">
                      {item.breakdown.map((syl, i) => (
                        <React.Fragment key={`${syl}-${i}`}>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSyllableClick(syl, i);
                            }}
                            className={`${fontClass} text-4xl sm:text-5xl md:text-6xl font-black rounded-2xl px-4 py-2.5 sm:px-6 sm:py-3.5 shadow-md transition transform hover:scale-108 active:scale-95 cursor-pointer border-4 shadow-[0_6px_0_#9fc9ee] ${
                              speakingSyllableIndex === i
                                ? 'bg-amber-100 dark:bg-amber-900/60 border-amber-400 ring-4 ring-amber-200 scale-110 anim-breathe text-amber-950'
                                : 'bg-white hover:bg-sky-50 dark:bg-slate-800 dark:hover:bg-slate-700 border-sky-300 dark:border-blue-500'
                            }`}
                            title={`${t.flashcard.listenSyllablePrefix} ${syl}`}
                            aria-label={`${t.flashcard.listenSyllablePrefix} ${syl}`}
                          >
                            <span className="inline-flex items-center gap-2">
                              {renderArabicHighlighted(
                                syl,
                                targetLetterChar,
                                'text-rose-600 dark:text-rose-400 font-black',
                                'text-blue-900 dark:text-blue-100'
                              )}
                              <Volume2
                                className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 ${
                                  speakingSyllableIndex === i
                                    ? 'text-amber-600 animate-bounce'
                                    : 'text-blue-500'
                                }`}
                              />
                            </span>
                          </button>
                          {i < item.breakdown!.length - 1 && (
                            <span className="text-amber-500 font-black text-2xl sm:text-4xl select-none">
                              +
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Left Arrow (Next) */}
          <button
            onClick={onNext}
            className="btn-tactile-yellow shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white border-[3px] border-white cursor-pointer z-10 hover:scale-110"
            title={t.flashcard.nextTitle}
            aria-label={t.flashcard.nextTitle}
          >
            <ChevronLeft className="w-7 h-7 sm:w-8 sm:h-8 stroke-[3]" />
          </button>
        </div>

        {/* Action Row Underneath the Orange Frame */}
        <div className="w-full max-w-md flex items-center justify-center gap-3 sm:gap-4 px-1">
          {/* Correct */}
          <button
            onClick={handleSuccessClick}
            className="btn-tactile-green w-14 h-14 sm:w-16 sm:h-16 rounded-3xl flex items-center justify-center text-white border-[3px] border-white hover:scale-110 cursor-pointer shrink-0"
            title={t.flashcard.correctTitle}
            aria-label={t.flashcard.correctTitle}
          >
            <Check className="w-7 h-7 sm:w-8 sm:h-8 stroke-[3.5]" />
          </button>

          {/* Toggle Syllable Breakdown */}
          {item.type === 'word' && (
            <button
              onClick={() => {
                setShowBreakdown(!showBreakdown);
              }}
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-3xl flex items-center justify-center hover:scale-110 cursor-pointer shrink-0 ${
                showBreakdown
                  ? 'btn-tactile-blue text-white border-[3px] border-white'
                  : 'kid-icon-btn text-blue-800'
              }`}
              title={showBreakdown ? t.flashcard.hideBreakdown : t.flashcard.showBreakdown}
              aria-label={showBreakdown ? t.flashcard.hideBreakdown : t.flashcard.showBreakdown}
            >
              <Layers className="w-6 h-6 sm:w-7 sm:h-7 text-current stroke-[2.5]" />
            </button>
          )}

          {/* Read / Speak */}
          <button
            onClick={handleSpeak}
            className={`btn-tactile-yellow w-14 h-14 sm:w-16 sm:h-16 rounded-3xl flex items-center justify-center text-white border-[3px] border-white hover:scale-110 cursor-pointer shrink-0 ${
              isSpeaking ? 'anim-ring scale-110' : ''
            }`}
            title={t.flashcard.speakTitle}
            aria-label={t.flashcard.speakTitle}
          >
            <Volume2
              className={`w-6 h-6 sm:w-7 sm:h-7 ${
                isSpeaking ? 'animate-bounce text-amber-950' : 'text-white'
              } stroke-[2.5]`}
            />
          </button>

          {/* Incorrect */}
          <button
            onClick={handleFailureClick}
            className="btn-tactile-red w-14 h-14 sm:w-16 sm:h-16 rounded-3xl flex items-center justify-center text-white border-[3px] border-white hover:scale-110 cursor-pointer shrink-0"
            title={t.flashcard.incorrectTitle}
            aria-label={t.flashcard.incorrectTitle}
          >
            <X className="w-7 h-7 sm:w-8 sm:h-8 stroke-[3.5]" />
          </button>
        </div>
      </div>

      {/* Cartoon illustration for children:
          ONLY appears when reaching word reading stage (item.type === 'word')!
          Pure image only, without any helper textual explanations or captions! */}
      {item.type === 'word' && (
        <div className="flex flex-col items-center shrink-0 w-36 sm:w-44 md:w-52 relative order-2 md:order-2 my-2 sm:my-0 animate-fadeIn">
          <div className="relative group">
            <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-[2rem] overflow-hidden border-[6px] border-white dark:border-slate-600 shadow-[0_10px_0_#9fc9ee,0_20px_30px_rgba(70,120,180,0.3)] bg-gradient-to-b from-amber-50 to-sky-50 dark:from-slate-800 dark:to-slate-900 transition transform hover:scale-110 hover:-rotate-3 flex items-center justify-center p-2 anim-float">
              <WordCartoonIllustration
                wordText={item.text}
                wordMeaning={item.meaning}
                icon={item.icon}
                imageUrl={item.imageUrl}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
