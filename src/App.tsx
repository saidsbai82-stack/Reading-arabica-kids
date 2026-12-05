/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { ARABIC_LETTERS, LetterData, LearningMode, ReadingItem, getAllOrderedItemsForLetter } from './data/arabicCurriculum';
import { ARABIC_FONTS, ArabicFontOption } from './data/arabicFonts';
import { HeaderBanner } from './components/HeaderBanner';
import { KidsBackground } from './components/KidsBackground';
import { LetterSideSelector } from './components/LetterSideSelector';
import { ReadingFlashcard } from './components/ReadingFlashcard';
import { PlaybackTimerControls } from './components/PlaybackTimerControls';
import { EvaluationBar } from './components/EvaluationBar';
import { MissedItemsModal } from './components/MissedItemsModal';
import { ProgressModal } from './components/ProgressModal';
import { SettingsModal } from './components/SettingsModal';
import { FontPickerModal } from './components/FontPickerModal';
import { StudentProfileModal } from './components/StudentProfileModal';
import { HelpGuideModal } from './components/HelpGuideModal';
import { ElevenLabsStudioModal } from './components/ElevenLabsStudioModal';
import { Student, loadStudents, saveStudents, loadActiveStudentId, saveActiveStudentId } from './data/studentStorage';
import {
  soundManager,
  triggerCelebrationConfetti,
  refreshOfflineAudioManifest,
  speakArabic,
  stopActiveAudio,
  hasArabicMadd,
} from './utils/audioSystem';
import { computeEncouragementBadges } from './data/encouragementBadges';
import { Sparkles, Lock, KeyRound, X } from 'lucide-react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth, testConnection } from './firebase';
import {
  AccessGrantRecord,
  checkUserIsAdmin,
  claimPreapprovedEmailIfAny,
  GUEST_ALLOWED_LETTER_IDS,
  InviteCodeRecord,
  isGuestLetterAllowed,
  PreapprovedEmailRecord,
  subscribeToAdminCollections,
  subscribeToMyAccessGrant,
} from './services/accessControl';
import { AuthAccessGate } from './components/AuthAccessGate';
import { AdminAccessModal } from './components/AdminAccessModal';
import { useLanguage } from './i18n/LanguageContext';

interface StudentProgressStats {
  totalSuccessCount: number;
  totalAttempts: number;
  currentStreak: number;
  masteredLetterIds: string[];
  letterSuccessCounts: Record<string, number>;
  missedResolvedCount: number;
}

const loadStatsForStudent = (studentId: string): StudentProgressStats => {
  try {
    const key = `arabic_reading_stats_v3_${studentId}`;
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.totalSuccessCount === 'number') {
        return parsed;
      }
    }
  } catch {
    // Fallback
  }
  return {
    totalSuccessCount: 0,
    totalAttempts: 0,
    currentStreak: 0,
    masteredLetterIds: [],
    letterSuccessCounts: {},
    missedResolvedCount: 0,
  };
};

const saveStatsForStudent = (studentId: string, stats: StudentProgressStats) => {
  try {
    const key = `arabic_reading_stats_v3_${studentId}`;
    localStorage.setItem(key, JSON.stringify(stats));
  } catch {
    // Silent catch
  }
};

interface ReadingGameWorkspaceProps {
  authUser: User | null;
  isAdmin: boolean;
  isGuestMode: boolean;
  pendingRequestsCount: number;
  onOpenAdminModal: () => void;
  onSignOut: () => void;
  onRequestFullAccess: () => void;
}

function ReadingGameWorkspace({
  authUser,
  isAdmin,
  isGuestMode,
  pendingRequestsCount,
  onOpenAdminModal,
  onSignOut,
  onRequestFullAccess,
}: ReadingGameWorkspaceProps) {
  const { lang, dir, t } = useLanguage();
  const [currentLetter, setCurrentLetter] = useState<LetterData>(ARABIC_LETTERS[0]); // Default 'د' (first letter in new order)
  const [lockedLetterPrompt, setLockedLetterPrompt] = useState<LetterData | null>(null);
  const [syllableFilter, setSyllableFilter] = useState<'all' | 'sakina' | 'mushaddada' | 'al'>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Enforce Dal/Meem restriction whenever in guest mode
  useEffect(() => {
    if (isGuestMode && !isGuestLetterAllowed(currentLetter.id)) {
      const dalLetter = ARABIC_LETTERS.find((l) => l.id === 'daal') || ARABIC_LETTERS[0];
      setCustomItems(null);
      setCurrentLetter(dalLetter);
      setCurrentIndex(0);
    }
  }, [isGuestMode, currentLetter.id]);

  // Registered Students State
  const [students, setStudents] = useState<Student[]>(() => loadStudents());
  const [activeStudentId, setActiveStudentId] = useState<string>(() => loadActiveStudentId(students));
  const activeStudent = useMemo(
    () => students.find((s) => s.id === activeStudentId) || students[0],
    [students, activeStudentId]
  );

  // Initial persistent stats for current active student
  const initialStats = useMemo(() => loadStatsForStudent(activeStudentId), [activeStudentId]);

  // Appearance & Theme State (Day / Night Mode)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Font Selection State (Defaults to Sakkal Majalla as requested!)
  const [selectedFont, setSelectedFont] = useState<ArabicFontOption>(ARABIC_FONTS[0]);
  const [isFontModalOpen, setIsFontModalOpen] = useState<boolean>(false);

  // Focused practice mode (for missed words)
  const [customItems, setCustomItems] = useState<ReadingItem[] | null>(null);

  // Timer & Slideshow Playback State
  const [durationSeconds, setDurationSeconds] = useState<number>(5);
  const [remainingTime, setRemainingTime] = useState<number>(5);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isTextsView, setIsTextsView] = useState<boolean>(false);

  // Settings State
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [autoSpeak, setAutoSpeak] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('baraem_auto_speak_v1');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [speechRate, setSpeechRate] = useState<number>(0.85);
  const [colorCoded, setColorCoded] = useState<boolean>(true);

  const handleToggleAutoSpeak = useCallback(() => {
    setAutoSpeak((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('baraem_auto_speak_v1', String(next));
      } catch {
        // Ignore storage errors
      }
      if (!next) {
        stopActiveAudio();
      }
      return next;
    });
  }, []);

  // Student Authentic Practice Progress (Earned strictly through real effort)
  const [masteredLetterIds, setMasteredLetterIds] = useState<Set<string>>(
    () => new Set(initialStats.masteredLetterIds)
  );
  const [letterSuccessCounts, setLetterSuccessCounts] = useState<Record<string, number>>(
    () => initialStats.letterSuccessCounts
  );
  const [missedItems, setMissedItems] = useState<ReadingItem[]>([]);
  const [totalSuccessCount, setTotalSuccessCount] = useState<number>(() => initialStats.totalSuccessCount);
  const [totalAttempts, setTotalAttempts] = useState<number>(() => initialStats.totalAttempts);
  const [currentStreak, setCurrentStreak] = useState<number>(() => initialStats.currentStreak);
  const [missedResolvedCount, setMissedResolvedCount] = useState<number>(() => initialStats.missedResolvedCount);
  const [unlockedBadgeToast, setUnlockedBadgeToast] = useState<{ id: string; title: string; icon: string } | null>(null);

  // Sync state if active student changes
  useEffect(() => {
    const loaded = loadStatsForStudent(activeStudentId);
    setTotalSuccessCount(loaded.totalSuccessCount);
    setTotalAttempts(loaded.totalAttempts);
    setCurrentStreak(loaded.currentStreak);
    setMasteredLetterIds(new Set(loaded.masteredLetterIds));
    setLetterSuccessCounts(loaded.letterSuccessCounts);
    setMissedResolvedCount(loaded.missedResolvedCount);
  }, [activeStudentId]);

  // Compute total earned badges based on authentic challenging criteria
  const earnedBadgesCount = useMemo(() => {
    const badges = computeEncouragementBadges(
      {
        totalSuccessCount,
        totalAttempts,
        masteredLetterCount: masteredLetterIds.size,
        currentStreak,
        missedResolvedCount,
      },
      lang
    );
    return badges.filter((b) => b.earned).length;
  }, [totalSuccessCount, totalAttempts, masteredLetterIds.size, currentStreak, missedResolvedCount, lang]);

  // Modals & Drawers
  const [isLetterDrawerOpen, setIsLetterDrawerOpen] = useState<boolean>(false);
  const [isMissedModalOpen, setIsMissedModalOpen] = useState<boolean>(false);
  const [isProgressModalOpen, setIsProgressModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState<boolean>(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState<boolean>(false);
  const [isVoiceStudioOpen, setIsVoiceStudioOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Register offline service worker automatically when offline audio integration is active
  useEffect(() => {
    void refreshOfflineAudioManifest().then((status) => {
      if (status.offlineIntegrated && typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      }
    });
  }, []);

  // Compute active item list in automatic sequential order:
  // 1. الحركة -> 2. المد -> 3. التنوين -> 4. قراءة مقاطع -> 5. قراءة كلمات (20+ كلمة)
  const activeItems: ReadingItem[] = useMemo(() => {
    if (customItems && customItems.length > 0) {
      return customItems;
    }
    return getAllOrderedItemsForLetter(currentLetter, syllableFilter);
  }, [currentLetter, syllableFilter, customItems]);

  // Ensure current index is valid
  const currentItem: ReadingItem = useMemo(() => {
    if (activeItems.length === 0) {
      return {
        id: 'fallback',
        type: 'word',
        categoryTitle: 'قراءة',
        text: currentLetter.isolated,
        targetLetter: currentLetter.isolated,
      };
    }
    const safeIdx = Math.min(currentIndex, activeItems.length - 1);
    return activeItems[safeIdx];
  }, [activeItems, currentIndex, currentLetter]);

  // Automatically derive current stage from the active item being read
  const currentStage: LearningMode = currentItem ? currentItem.type : 'haraka';

  // Refs to ensure synchronous, race-free interactive pronunciation on navigation and slideshow ticks
  const activeItemsRef = useRef<ReadingItem[]>(activeItems);
  activeItemsRef.current = activeItems;
  const currentIndexRef = useRef<number>(currentIndex);
  currentIndexRef.current = Math.min(currentIndex, Math.max(0, activeItems.length - 1));
  const speakDelayTimerRef = useRef<number | null>(null);

  const clearScheduledSpeech = useCallback(() => {
    if (speakDelayTimerRef.current !== null) {
      window.clearTimeout(speakDelayTimerRef.current);
      speakDelayTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearScheduledSpeech();
  }, [clearScheduledSpeech]);

  const pronounceItem = useCallback(
    (targetItem: ReadingItem | undefined, delayMs = 0) => {
      clearScheduledSpeech();
      if (!targetItem || !autoSpeak || soundManager.muted) {
        stopActiveAudio();
        return;
      }

      const isExplicitMadd =
        targetItem.type === 'madd' ||
        Boolean(targetItem.categoryTitle?.includes('مد')) ||
        hasArabicMadd(targetItem.text);
      const textToSpeak = targetItem.audioPrompt || targetItem.text;

      if (delayMs > 0) {
        speakDelayTimerRef.current = window.setTimeout(() => {
          speakDelayTimerRef.current = null;
          if (!autoSpeak || soundManager.muted) return;
          speakArabic(textToSpeak, speechRate, undefined, isExplicitMadd, { sourceTag: 'card' });
        }, delayMs);
      } else {
        speakArabic(textToSpeak, speechRate, undefined, isExplicitMadd, { sourceTag: 'card' });
      }
    },
    [autoSpeak, speechRate, clearScheduledSpeech]
  );

  // Reset timer whenever item changes
  const resetTimer = useCallback(() => {
    setRemainingTime(durationSeconds);
  }, [durationSeconds]);

  // Navigation handlers
  const handleNext = useCallback(
    (delayMs: number | unknown = 0) => {
      const items = activeItemsRef.current;
      if (items.length === 0) return;
      const nextIdx = (currentIndexRef.current + 1) % items.length;
      currentIndexRef.current = nextIdx;
      setCurrentIndex(nextIdx);
      resetTimer();
      const resolvedDelay = typeof delayMs === 'number' ? delayMs : 0;
      pronounceItem(items[nextIdx], resolvedDelay);
    },
    [resetTimer, pronounceItem]
  );

  const handlePrev = useCallback(() => {
    const items = activeItemsRef.current;
    if (items.length === 0) return;
    const prevIdx = (currentIndexRef.current - 1 + items.length) % items.length;
    currentIndexRef.current = prevIdx;
    setCurrentIndex(prevIdx);
    resetTimer();
    pronounceItem(items[prevIdx], 0);
  }, [resetTimer, pronounceItem]);

  // Evaluation actions
  const handleSuccess = () => {
    const nextSuccess = totalSuccessCount + 1;
    const nextAttempts = totalAttempts + 1;
    const nextStreak = currentStreak + 1;

    setTotalSuccessCount(nextSuccess);
    setTotalAttempts(nextAttempts);
    setCurrentStreak(nextStreak);

    // Track stumbled words resolved
    const wasStumbled = missedItems.some((item) => item.id === currentItem.id);
    const nextMissedResolved = wasStumbled ? missedResolvedCount + 1 : missedResolvedCount;
    if (wasStumbled) {
      setMissedResolvedCount(nextMissedResolved);
    }

    // If item was in missed list, remove it
    setMissedItems((prev) => prev.filter((item) => item.id !== currentItem.id));

    // Update letter success counts (requires 15 successes per letter to master it!)
    const currentLetterSuccess = (letterSuccessCounts[currentLetter.id] || 0) + 1;
    const nextLetterCounts = {
      ...letterSuccessCounts,
      [currentLetter.id]: currentLetterSuccess,
    };
    setLetterSuccessCounts(nextLetterCounts);

    // Check if current letter should be marked as mastered (only after 15 correct readings!)
    const nextMasteredSet = new Set(masteredLetterIds);
    if (currentLetterSuccess >= 15 && !nextMasteredSet.has(currentLetter.id)) {
      nextMasteredSet.add(currentLetter.id);
      setMasteredLetterIds(nextMasteredSet);
    }
    const nextMasteredCount = nextMasteredSet.size;

    // Check if a new encouragement badge is earned!
    try {
      const prevBadges = computeEncouragementBadges(
        {
          totalSuccessCount,
          totalAttempts,
          masteredLetterCount: masteredLetterIds.size,
          currentStreak,
          missedResolvedCount,
        },
        lang
      );
      const newBadges = computeEncouragementBadges(
        {
          totalSuccessCount: nextSuccess,
          totalAttempts: nextAttempts,
          masteredLetterCount: nextMasteredCount,
          currentStreak: nextStreak,
          missedResolvedCount: nextMissedResolved,
        },
        lang
      );

      const newlyUnlocked = newBadges.find(
        (nb) => nb.earned && !prevBadges.find((ob) => ob.id === nb.id && ob.earned)
      );

      if (newlyUnlocked) {
        soundManager.playFanfare();
        triggerCelebrationConfetti();
        setUnlockedBadgeToast({
          id: newlyUnlocked.id,
          title: newlyUnlocked.title,
          icon: newlyUnlocked.icon,
        });
      }
    } catch {
      // Non-blocking fallback
    }

    // Persist updated stats
    saveStatsForStudent(activeStudentId, {
      totalSuccessCount: nextSuccess,
      totalAttempts: nextAttempts,
      currentStreak: nextStreak,
      masteredLetterIds: Array.from(nextMasteredSet),
      letterSuccessCounts: nextLetterCounts,
      missedResolvedCount: nextMissedResolved,
    });

    handleNext(420);
  };

  const handleFailure = () => {
    const nextAttempts = totalAttempts + 1;
    setTotalAttempts(nextAttempts);
    setCurrentStreak(0); // Reset streak on mistake

    // Add to missed list if not already present
    if (!missedItems.some((item) => item.id === currentItem.id)) {
      setMissedItems((prev) => [...prev, currentItem]);
    }

    // Persist updated attempts and reset streak
    saveStatsForStudent(activeStudentId, {
      totalSuccessCount,
      totalAttempts: nextAttempts,
      currentStreak: 0,
      masteredLetterIds: Array.from(masteredLetterIds),
      letterSuccessCounts,
      missedResolvedCount,
    });

    handleNext(360);
  };

  // Letter & Stage selection:
  // Jumps directly to the selected stage while maintaining the complete automatic sequence and pronouncing immediately!
  const handleSelectLetter = (letter: LetterData) => {
    if (isGuestMode && !isGuestLetterAllowed(letter.id)) {
      setLockedLetterPrompt(letter);
      return;
    }
    const nextItems = getAllOrderedItemsForLetter(letter, syllableFilter);
    setIsTextsView(false);
    setCustomItems(null);
    setCurrentLetter(letter);
    currentIndexRef.current = 0;
    setCurrentIndex(0);
    resetTimer();
    pronounceItem(nextItems[0], 0);
  };

  const handleSelectStage = (stage: LearningMode) => {
    const baseItems = getAllOrderedItemsForLetter(currentLetter, syllableFilter);
    setIsTextsView(false);
    setCustomItems(null);
    const targetIdx = baseItems.findIndex((item) => item.type === stage);
    const resolvedIdx = targetIdx !== -1 ? targetIdx : 0;
    currentIndexRef.current = resolvedIdx;
    setCurrentIndex(resolvedIdx);
    resetTimer();
    pronounceItem(baseItems[resolvedIdx], 0);
  };

  const handleSelectSyllableFilter = (filter: 'all' | 'sakina' | 'mushaddada' | 'al') => {
    const filteredItems = getAllOrderedItemsForLetter(currentLetter, filter);
    setIsTextsView(false);
    setCustomItems(null);
    setSyllableFilter(filter);
    const targetIdx = filteredItems.findIndex((item) => item.type === 'syllable');
    const resolvedIdx = targetIdx !== -1 ? targetIdx : 0;
    currentIndexRef.current = resolvedIdx;
    setCurrentIndex(resolvedIdx);
    resetTimer();
    pronounceItem(filteredItems[resolvedIdx], 0);
  };

  // Student Profile Management Handlers
  const handleAddStudent = (name: string, school: string, avatar: string) => {
    const newStudent: Student = {
      id: `student-${Date.now()}`,
      name,
      school,
      avatar,
      createdAt: Date.now(),
    };
    const updated = [...students, newStudent];
    setStudents(updated);
    saveStudents(updated);
    setActiveStudentId(newStudent.id);
    saveActiveStudentId(newStudent.id);
  };

  const handleUpdateStudent = (id: string, name: string, school: string, avatar: string) => {
    const updated = students.map((s) => (s.id === id ? { ...s, name, school, avatar } : s));
    setStudents(updated);
    saveStudents(updated);
  };

  const handleDeleteStudent = (id: string) => {
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
    saveStudents(updated);
    if (activeStudentId === id && updated.length > 0) {
      setActiveStudentId(updated[0].id);
      saveActiveStudentId(updated[0].id);
    }
  };

  const handleSelectStudent = (id: string) => {
    setActiveStudentId(id);
    saveActiveStudentId(id);
  };

  // Start focused practice on missed items
  const handleStartFocusedPractice = () => {
    if (missedItems.length > 0) {
      setCustomItems(missedItems);
      currentIndexRef.current = 0;
      setCurrentIndex(0);
      resetTimer();
      pronounceItem(missedItems[0], 0);
    }
  };

  const isPlayingRef = useRef<boolean>(isPlaying);
  isPlayingRef.current = isPlaying;

  // Open the texts-reading view inside the app (header and side panel stay visible)
  const openTexts = () => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    clearScheduledSpeech();
    try {
      window.speechSynthesis?.cancel();
    } catch {
      /* ignore */
    }
    setIsTextsView(true);
  };

  const handleTogglePlay = useCallback(() => {
    const next = !isPlayingRef.current;
    isPlayingRef.current = next;
    setIsPlaying(next);
    if (next) {
      pronounceItem(currentItem, 0);
    }
  }, [currentItem, pronounceItem]);

  const remainingTimeRef = useRef<number>(remainingTime);
  remainingTimeRef.current = remainingTime;

  // Slideshow Timer Countdown loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const nextRemaining = remainingTimeRef.current - 0.1;
      if (nextRemaining <= 0.05) {
        remainingTimeRef.current = durationSeconds;
        setRemainingTime(durationSeconds);
        handleNext(0);
      } else {
        remainingTimeRef.current = nextRemaining;
        setRemainingTime(nextRemaining);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, durationSeconds, handleNext]);

  // Sync remaining time if duration changes
  useEffect(() => {
    setRemainingTime(durationSeconds);
  }, [durationSeconds]);

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Auto-dismiss unlocked badge toast
  useEffect(() => {
    if (!unlockedBadgeToast) return;
    const timer = setTimeout(() => {
      setUnlockedBadgeToast(null);
    }, 4500);
    return () => clearTimeout(timer);
  }, [unlockedBadgeToast]);

  // Escape closes whichever window is open
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setIsLetterDrawerOpen(false);
      setIsMissedModalOpen(false);
      setIsProgressModalOpen(false);
      setIsSettingsModalOpen(false);
      setIsStudentModalOpen(false);
      setIsHelpModalOpen(false);
      setIsVoiceStudioOpen(false);
      setIsFontModalOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, []);

  // Keyboard accessibility shortcuts (Right/Left arrows, Space)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (isTextsView) return;

      if (e.key === 'ArrowLeft') {
        handleNext(); // التالي (تقدم لليسار باتجاه القراءة العربية)
      } else if (e.key === 'ArrowRight') {
        handlePrev(); // السابق (رجوع لليمين)
      } else if (e.key === ' ') {
        e.preventDefault();
        handleTogglePlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, handleTogglePlay, isTextsView]);

  return (
    <div
      dir={dir}
      className={`relative min-h-screen flex flex-col justify-between overflow-x-hidden transition-colors duration-500 ${
        isDarkMode ? 'dark text-slate-100' : 'text-slate-900'
      }`}
    >
      {/* Animated kids scene: sky, sun, drifting clouds, hills & flowers */}
      <KidsBackground isDarkMode={isDarkMode} />

      {/* Header Bar */}
      <HeaderBanner
        currentLetter={currentLetter}
        currentMode={currentStage}
        onSelectMode={handleSelectStage}
        currentIndex={currentIndex}
        totalItems={activeItems.length}
        isMuted={isMuted}
        onToggleMute={() => {
          clearScheduledSpeech();
          setIsMuted(soundManager.toggleMute());
        }}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        onOpenLetterDrawer={() => setIsLetterDrawerOpen(true)}
        onOpenFontPicker={() => setIsFontModalOpen(true)}
        currentFontName={lang === 'ar' ? selectedFont.name : selectedFont.enName}
        syllableFilter={syllableFilter}
        onSelectSyllableFilter={handleSelectSyllableFilter}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        onOpenStudentModal={() => setIsStudentModalOpen(true)}
        onOpenHelpModal={() => setIsHelpModalOpen(true)}
        activeStudent={activeStudent}
        speechRate={speechRate}
        onSpeechRateChange={setSpeechRate}
        userEmail={authUser?.email || null}
        userDisplayName={authUser?.displayName || null}
        isAdmin={isAdmin}
        pendingRequestsCount={pendingRequestsCount}
        onOpenAdminModal={onOpenAdminModal}
        onSignOut={onSignOut}
        isGuestMode={isGuestMode}
        onRequestFullAccess={onRequestFullAccess}
      />

      {/* Main Game Arena */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-2 sm:px-4 py-2 pb-4 flex items-center justify-center">
        <div className="w-full flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-3 sm:gap-6">
          {/* Side Alphabet Selector (On the RIGHT in RTL, matching the screenshot!) */}
          <LetterSideSelector
            currentLetter={currentLetter}
            onSelectLetter={handleSelectLetter}
            masteredLetterIds={masteredLetterIds}
            isOpen={isLetterDrawerOpen}
            onClose={() => setIsLetterDrawerOpen(false)}
            currentMode={currentStage}
            onSelectMode={handleSelectStage}
            syllableFilter={syllableFilter}
            onSelectSyllableFilter={handleSelectSyllableFilter}
            isGuestMode={isGuestMode}
            allowedLetterIds={GUEST_ALLOWED_LETTER_IDS}
            onLockedLetterClick={(letter) => setLockedLetterPrompt(letter)}
            onOpenTexts={openTexts}
            isTextsView={isTextsView}
          />

          {/* Texts reading view (inside the app, header and side panel stay) */}
          {isTextsView && (
            <div className="flex-1 w-full h-[78vh] lg:h-[calc(100vh-140px)] lg:min-h-[600px] lg:my-auto rounded-[2rem] overflow-hidden border-4 border-white bg-white/60 shadow-[0_10px_0_#b9dcf5,0_20px_34px_rgba(70,130,190,0.28)]">
              <iframe
                src="/nqra-wa-nafham.html?embed=1"
                title={t.letterSelector.skillTexts}
                className="w-full h-full border-0"
              />
            </div>
          )}

          {/* Main Flashcard & Timer Column (In the center/left) */}
          <div
            className="flex-1 w-full flex flex-col justify-center items-center"
            style={isTextsView ? { display: 'none' } : undefined}
          >
            {/* Custom practice alert banner */}
            {customItems && (
              <div className="w-full max-w-xl bg-rose-100 border border-rose-300 text-rose-900 rounded-2xl px-4 py-1.5 mb-2 text-xs font-black flex items-center justify-between gap-2 shadow-xs">
                <span>
                  {t.workspace.focusedPracticeBannerPrefix}
                  {customItems.length} {t.workspace.focusedPracticeBannerSuffix}
                </span>
                <button
                  onClick={() => {
                    const baseItems = getAllOrderedItemsForLetter(currentLetter, syllableFilter);
                    setCustomItems(null);
                    currentIndexRef.current = 0;
                    setCurrentIndex(0);
                    resetTimer();
                    pronounceItem(baseItems[0], 0);
                  }}
                  className="bg-white hover:bg-rose-50 text-rose-700 px-2 py-0.5 rounded-lg border border-rose-200 transition cursor-pointer shrink-0"
                >
                  {t.workspace.returnToLessonBtn}
                </button>
              </div>
            )}

            {/* Flashcard Component */}
            <ReadingFlashcard
              item={currentItem}
              targetLetterChar={currentLetter.isolated}
              onNext={handleNext}
              onPrev={handlePrev}
              onSuccess={handleSuccess}
              onFailure={handleFailure}
              speechRate={speechRate}
              colorCoded={colorCoded}
              fontClass={selectedFont.cssClass}
              fontName={lang === 'ar' ? selectedFont.name : selectedFont.enName}
              onOpenFontPicker={() => setIsFontModalOpen(true)}
            />

            {/* Timer & Play/Pause Controls */}
            <PlaybackTimerControls
              durationSeconds={durationSeconds}
              onDurationChange={setDurationSeconds}
              isPlaying={isPlaying}
              onTogglePlay={handleTogglePlay}
              remainingTime={remainingTime}
              onResetTimer={resetTimer}
            />
          </div>
        </div>
      </main>

      {/* Newly Earned Encouragement Badge Celebration Toast */}
      {unlockedBadgeToast && (
        <div className="fixed top-18 sm:top-20 left-1/2 -translate-x-1/2 z-50 anim-float max-w-sm sm:max-w-md w-full px-4">
          <button
            onClick={() => {
              soundManager.playClick();
              setUnlockedBadgeToast(null);
              setIsProgressModalOpen(true);
            }}
            className="w-full bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-amber-950 font-black px-4 py-3 rounded-2xl shadow-2xl border-2 border-yellow-200 flex items-center justify-between gap-3 cursor-pointer hover:scale-102 active:scale-98 transition ring-4 ring-yellow-400/40"
          >
            <div className="flex items-center gap-2.5">
              <span className="text-3xl filter drop-shadow-sm">{unlockedBadgeToast.icon}</span>
              <div className="text-start">
                <div className="text-[10px] text-amber-900 font-extrabold flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-900 animate-spin" />
                  <span>{t.workspace.newBadgeToastHeader}</span>
                </div>
                <div className="text-sm sm:text-base font-black text-slate-950 leading-tight">
                  {unlockedBadgeToast.title}
                </div>
              </div>
            </div>
            <span className="text-xs bg-amber-950 text-yellow-300 px-3 py-1 rounded-xl font-bold shrink-0 shadow-xs">
              {t.workspace.viewBadgesBtn}
            </span>
          </button>
        </div>
      )}

      {/* Bottom Evaluation Bar */}
      <EvaluationBar
        missedCount={missedItems.length}
        earnedBadgesCount={earnedBadgesCount}
        onOpenMissedModal={() => setIsMissedModalOpen(true)}
        onOpenProgressModal={() => setIsProgressModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
      />

      {/* Modals */}
      <MissedItemsModal
        isOpen={isMissedModalOpen}
        onClose={() => setIsMissedModalOpen(false)}
        missedItems={missedItems}
        onRemoveMissedItem={(id) => setMissedItems((prev) => prev.filter((i) => i.id !== id))}
        onClearAllMissed={() => setMissedItems([])}
        onStartFocusedPractice={handleStartFocusedPractice}
        speechRate={speechRate}
      />

      <ProgressModal
        isOpen={isProgressModalOpen}
        onClose={() => setIsProgressModalOpen(false)}
        masteredLetterIds={masteredLetterIds}
        totalSuccessCount={totalSuccessCount}
        totalAttempts={totalAttempts}
        currentStreak={currentStreak}
        missedResolvedCount={missedResolvedCount}
        letterSuccessCounts={letterSuccessCounts}
        onResetStats={() => {
          setTotalSuccessCount(0);
          setTotalAttempts(0);
          setCurrentStreak(0);
          setMissedResolvedCount(0);
          setMasteredLetterIds(new Set());
          setLetterSuccessCounts({});
          saveStatsForStudent(activeStudentId, {
            totalSuccessCount: 0,
            totalAttempts: 0,
            currentStreak: 0,
            masteredLetterIds: [],
            letterSuccessCounts: {},
            missedResolvedCount: 0,
          });
        }}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        isMuted={isMuted}
        onToggleMute={() => {
          clearScheduledSpeech();
          setIsMuted(soundManager.toggleMute());
        }}
        autoSpeak={autoSpeak}
        onToggleAutoSpeak={handleToggleAutoSpeak}
        speechRate={speechRate}
        onSpeechRateChange={setSpeechRate}
        colorCoded={colorCoded}
        onToggleColorCoded={() => setColorCoded(!colorCoded)}
        durationSeconds={durationSeconds}
        onDurationChange={setDurationSeconds}
        selectedFontId={selectedFont.id}
        onOpenFontPicker={() => setIsFontModalOpen(true)}
        onOpenVoiceStudio={() => setIsVoiceStudioOpen(true)}
        userEmail={authUser?.email || null}
        isAdmin={isAdmin}
        onOpenAdminModal={onOpenAdminModal}
        onSignOut={onSignOut}
        isGuestMode={isGuestMode}
        onRequestFullAccess={onRequestFullAccess}
      />

      <FontPickerModal
        isOpen={isFontModalOpen}
        onClose={() => setIsFontModalOpen(false)}
        selectedFontId={selectedFont.id}
        onSelectFont={(font) => setSelectedFont(font)}
        sampleText={currentItem.text}
      />

      {/* Student Profile Registration & Management Modal */}
      <StudentProfileModal
        isOpen={isStudentModalOpen}
        onClose={() => setIsStudentModalOpen(false)}
        students={students}
        activeStudentId={activeStudentId}
        onSelectStudent={handleSelectStudent}
        onAddStudent={handleAddStudent}
        onUpdateStudent={handleUpdateStudent}
        onDeleteStudent={handleDeleteStudent}
      />

      {/* App Guide & Instructions Modal */}
      <HelpGuideModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
      />

      {/* ElevenLabs Voice Studio Modal */}
      <ElevenLabsStudioModal
        isOpen={isVoiceStudioOpen}
        onClose={() => setIsVoiceStudioOpen(false)}
      />

      {/* Locked Letter Upgrade Prompt for Guest Visitors */}
      {isGuestMode && lockedLetterPrompt && (
        <div
          dir={dir}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-amber-50 border-3 border-amber-400 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-fadeIn">
            <div className="bg-gradient-to-r from-amber-700 to-amber-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-black text-base">
                <Lock className="w-5 h-5 text-yellow-200" />
                <span>
                  {t.letterSelector.letterPrefix}{' '}
                  {lang === 'ar' ? lockedLetterPrompt.name : lockedLetterPrompt.transliteration} (
                  {lockedLetterPrompt.isolated})
                </span>
              </div>
              <button
                onClick={() => setLockedLetterPrompt(null)}
                className="p-1 rounded-xl bg-black/20 hover:bg-black/35 transition cursor-pointer"
                aria-label={t.adminModal.closeAria}
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center">
                <span dir="rtl" lang="ar" className="font-arabic-reading text-4xl font-black text-amber-900">
                  {lockedLetterPrompt.isolated}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-700 leading-relaxed">
                {t.workspace.lockedLetterFullNoticePrefix}{' '}
                <span className="text-emerald-700 font-black">{t.workspace.guestFreeLabel}</span>{' '}
                {t.workspace.lockedLetterFullNoticeMiddle}{' '}
                <span className="font-black text-amber-950">{t.workspace.lockedLetterDal}</span>{' '}
                {t.workspace.lockedLetterAnd}{' '}
                <span className="font-black text-amber-950">{t.workspace.lockedLetterMeem}</span>{' '}
                {t.workspace.lockedLetterFullNoticeEnd}
              </p>

              <div className="flex flex-col gap-2.5 pt-1">
                <button
                  onClick={() => {
                    setLockedLetterPrompt(null);
                    onRequestFullAccess();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-xs transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>{t.workspace.unlockAllFullBtn}</span>
                </button>
                <button
                  onClick={() => setLockedLetterPrompt(null)}
                  className="w-full py-2 px-4 rounded-xl bg-white hover:bg-amber-100 text-amber-950 border border-amber-300 font-bold text-xs transition cursor-pointer"
                >
                  {t.workspace.continueGuestBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const { t } = useLanguage();
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState<boolean>(true);
  const [isCheckingGrant, setIsCheckingGrant] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [accessGrant, setAccessGrant] = useState<AccessGrantRecord | null>(null);
  const [isUnverifiedEmail, setIsUnverifiedEmail] = useState<boolean>(false);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [adminGrants, setAdminGrants] = useState<AccessGrantRecord[]>([]);
  const [adminCodes, setAdminCodes] = useState<InviteCodeRecord[]>([]);
  const [adminPreapprovals, setAdminPreapprovals] = useState<PreapprovedEmailRecord[]>([]);
  const [isGuestTrial, setIsGuestTrial] = useState<boolean>(false);

  useEffect(() => {
    void testConnection();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      setIsLoadingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let unsubGrant: (() => void) | null = null;
    let unsubAdmin: (() => void) | null = null;

    if (!authUser) {
      setIsAdmin(false);
      setAccessGrant(null);
      setIsCheckingGrant(false);
      setIsUnverifiedEmail(false);
      setAdminGrants([]);
      setAdminCodes([]);
      setAdminPreapprovals([]);
      setIsAdminModalOpen(false);
      stopActiveAudio();
      return () => {};
    }

    if (!authUser.emailVerified) {
      setIsAdmin(false);
      setAccessGrant(null);
      setIsCheckingGrant(false);
      setIsUnverifiedEmail(true);
      stopActiveAudio();
      return () => {};
    }

    setIsUnverifiedEmail(false);
    setIsCheckingGrant(true);

    const bootstrapUserAccess = async () => {
      try {
        const adminFlag = await checkUserIsAdmin(authUser);
        if (cancelled) return;
        setIsAdmin(adminFlag);

        let initialGrantLoaded = adminFlag;
        if (adminFlag) {
          setIsCheckingGrant(false);
          unsubAdmin = subscribeToAdminCollections(
            (grants) => setAdminGrants(grants),
            (codes) => setAdminCodes(codes),
            (preapprovals) => setAdminPreapprovals(preapprovals),
            (err) => setFatalError(err)
          );
        }

        unsubGrant = subscribeToMyAccessGrant(
          authUser.uid,
          (grant) => {
            if (cancelled) return;
            setAccessGrant(grant);
            if (!initialGrantLoaded) {
              initialGrantLoaded = true;
              setIsCheckingGrant(false);
            }
          },
          (err) => {
            if (!cancelled) {
              setFatalError(err);
            }
          }
        );

        if (!adminFlag) {
          await claimPreapprovedEmailIfAny(authUser);
        }
      } catch (err) {
        if (!cancelled) {
          setFatalError(err instanceof Error ? err : new Error(String(err)));
          setIsCheckingGrant(false);
        }
      }
    };

    void bootstrapUserAccess();

    return () => {
      cancelled = true;
      if (unsubGrant) unsubGrant();
      if (unsubAdmin) unsubAdmin();
    };
  }, [authUser]);

  const isAuthorized = Boolean(
    authUser && authUser.emailVerified && (isAdmin || accessGrant?.status === 'approved')
  );

  useEffect(() => {
    if (isAuthorized && isGuestTrial) {
      setIsGuestTrial(false);
    }
  }, [isAuthorized, isGuestTrial]);

  const handleSignOut = useCallback(async () => {
    stopActiveAudio();
    setIsAdminModalOpen(false);
    setIsGuestTrial(false);
    try {
      await signOut(auth);
    } catch {
      // Ignore sign-out errors
    }
  }, []);

  if (fatalError) {
    throw fatalError;
  }

  const isGuestMode = !isAuthorized && isGuestTrial;
  const showWorkspace = isAuthorized || isGuestMode;

  if (!showWorkspace) {
    return (
      <AuthAccessGate
        user={authUser}
        isLoadingAuth={isLoadingAuth}
        isCheckingGrant={isCheckingGrant}
        grant={accessGrant}
        authNotice={isUnverifiedEmail ? t.authGate.verifiedEmailNotice : null}
        onEnterGuestTrial={() => {
          stopActiveAudio();
          setIsGuestTrial(true);
        }}
      />
    );
  }

  const pendingRequestsCount = adminGrants.filter((g) => g.status === 'pending').length;

  return (
    <>
      <ReadingGameWorkspace
        authUser={authUser}
        isAdmin={isAdmin}
        isGuestMode={isGuestMode}
        pendingRequestsCount={pendingRequestsCount}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
        onSignOut={handleSignOut}
        onRequestFullAccess={() => {
          stopActiveAudio();
          setIsGuestTrial(false);
        }}
      />

      {isAdmin && authUser && (
        <AdminAccessModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          adminUid={authUser.uid}
          adminEmail={authUser.email || ''}
          grants={adminGrants}
          codes={adminCodes}
          preapprovals={adminPreapprovals}
        />
      )}
    </>
  );
}
