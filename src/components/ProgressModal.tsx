/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { X, Award, CheckCircle2, Trophy, RotateCcw, Flame, Zap, Crown } from 'lucide-react';
import { ARABIC_LETTERS } from '../data/arabicCurriculum';
import { soundManager } from '../utils/audioSystem';
import { computeEncouragementBadges, EncouragementBadge } from '../data/encouragementBadges';
import { useLanguage } from '../i18n/LanguageContext';

interface ProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  masteredLetterIds: Set<string>;
  totalSuccessCount: number;
  totalAttempts: number;
  currentStreak?: number;
  missedResolvedCount?: number;
  letterSuccessCounts?: Record<string, number>;
  onResetStats: () => void;
}

export const ProgressModal: React.FC<ProgressModalProps> = ({
  isOpen,
  onClose,
  masteredLetterIds,
  totalSuccessCount,
  totalAttempts,
  currentStreak = 0,
  missedResolvedCount = 0,
  letterSuccessCounts = {},
  onResetStats,
}) => {
  const { lang, dir, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'earned' | 'beginner' | 'skills' | 'perseverance' | 'mastery'
  >('all');

  const accuracy = totalAttempts > 0 ? Math.round((totalSuccessCount / totalAttempts) * 100) : 0;

  const allBadges = useMemo(() => {
    return computeEncouragementBadges(
      {
        totalSuccessCount,
        totalAttempts,
        masteredLetterCount: masteredLetterIds.size,
        currentStreak,
        missedResolvedCount,
      },
      lang
    );
  }, [totalSuccessCount, totalAttempts, masteredLetterIds.size, currentStreak, missedResolvedCount, lang]);

  const earnedCount = useMemo(() => allBadges.filter((b) => b.earned).length, [allBadges]);

  const filteredBadges = useMemo(() => {
    if (selectedCategory === 'all') return allBadges;
    if (selectedCategory === 'earned') return allBadges.filter((b) => b.earned);
    return allBadges.filter((b) => b.category === selectedCategory);
  }, [allBadges, selectedCategory]);

  const getTierBadge = (tier: EncouragementBadge['tier']) => {
    switch (tier) {
      case 'bronze':
        return { label: t.progressModal.tiers.bronze, color: 'bg-amber-100 text-amber-900 border-amber-300' };
      case 'silver':
        return { label: t.progressModal.tiers.silver, color: 'bg-slate-200 text-slate-800 border-slate-300' };
      case 'gold':
        return { label: t.progressModal.tiers.gold, color: 'bg-yellow-200 text-yellow-950 border-yellow-400' };
      case 'diamond':
        return { label: t.progressModal.tiers.diamond, color: 'bg-cyan-100 text-cyan-900 border-cyan-300' };
      case 'legendary':
        return { label: t.progressModal.tiers.legendary, color: 'bg-purple-100 text-purple-950 border-purple-300' };
    }
  };

  if (!isOpen) return null;

  return (
    <div
      dir={dir}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
    >
      <div className="bg-amber-50/95 border-3 border-amber-400 rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-700 via-amber-800 to-indigo-900 text-white p-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 bg-yellow-400/20 rounded-xl border border-yellow-300/40 shrink-0">
              <Trophy className="w-6 h-6 text-yellow-300 animate-bounce" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black flex items-center gap-2 flex-wrap">
                <span>{t.progressModal.title}</span>
                <span className="bg-yellow-400 text-amber-950 text-xs px-2.5 py-0.5 rounded-full font-black shadow-xs">
                  {earnedCount} / {allBadges.length} {t.progressModal.earnedCounterSuffix}
                </span>
              </h2>
              <p className="text-[11px] text-amber-200">{t.progressModal.subtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-black/20 hover:bg-black/30 transition cursor-pointer text-white shrink-0"
            aria-label={t.progressModal.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* Top KPI Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-white border-2 border-emerald-300 rounded-2xl p-3 text-center shadow-xs">
              <span className="text-[11px] font-bold text-slate-500 block">
                {t.progressModal.kpiSuccess}
              </span>
              <span className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono mt-0.5 block">
                {totalSuccessCount}
              </span>
            </div>

            <div className="bg-white border-2 border-blue-300 rounded-2xl p-3 text-center shadow-xs">
              <span className="text-[11px] font-bold text-slate-500 block">
                {t.progressModal.kpiAccuracy}
              </span>
              <span className="text-2xl sm:text-3xl font-black text-blue-600 font-mono mt-0.5 block">
                {accuracy}%
              </span>
            </div>

            <div className="bg-white border-2 border-amber-300 rounded-2xl p-3 text-center shadow-xs">
              <span className="text-[11px] font-bold text-slate-500 block">
                {t.progressModal.kpiMastered}
              </span>
              <span className="text-2xl sm:text-3xl font-black text-amber-600 font-mono mt-0.5 block">
                {masteredLetterIds.size} / 28
              </span>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-amber-100 border-2 border-yellow-400 rounded-2xl p-3 text-center shadow-xs">
              <span className="text-[11px] font-bold text-amber-900 block">
                {t.progressModal.kpiBadges}
              </span>
              <span className="text-2xl sm:text-3xl font-black text-amber-700 font-mono mt-0.5 block">
                {earnedCount} 🏆
              </span>
            </div>
          </div>

          {/* Letter Mastery Grid Map */}
          <div className="bg-white rounded-2xl p-3.5 border border-amber-200 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 className="text-xs sm:text-sm font-extrabold text-amber-950 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>
                  {t.progressModal.mapTitle} ({masteredLetterIds.size} {t.progressModal.mapOf28})
                </span>
              </h3>
              <span className="text-[10px] text-amber-900 font-bold bg-amber-100 px-2 py-0.5 rounded-lg border border-amber-200">
                {t.progressModal.mapRequirement}
              </span>
            </div>
            <div className="grid grid-cols-7 sm:grid-cols-14 gap-1.5">
              {ARABIC_LETTERS.map((l) => {
                const isMastered = masteredLetterIds.has(l.id);
                const count = letterSuccessCounts[l.id] || 0;
                const letterDisplayName = lang === 'ar' ? l.name : l.transliteration;
                return (
                  <div
                    key={l.id}
                    title={`${letterDisplayName}: ${count}/15 ${t.progressModal.itemsMasteredTooltip}`}
                    className={`aspect-square rounded-xl flex flex-col items-center justify-center border font-arabic-reading font-black transition relative ${
                      isMastered
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-700 shadow-2xs'
                        : count > 0
                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}
                  >
                    <span dir="rtl" lang="ar" className="text-lg sm:text-xl">
                      {l.isolated}
                    </span>
                    <span className="text-[8px] font-mono leading-none mt-0.5">
                      {isMastered ? t.progressModal.masteredTag : count > 0 ? `${count}/15` : '-'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Badges Section Header & Category Filter Tabs */}
          <div className="bg-white rounded-2xl p-4 border border-amber-200 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-amber-100">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-amber-500 text-white rounded-xl shadow-xs">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-amber-950">
                    {t.progressModal.badgesSectionTitle} ({allBadges.length}{' '}
                    {t.progressModal.badgesSectionSuffix})
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {t.progressModal.badgesSectionSubtitle}
                  </p>
                </div>
              </div>

              {/* Category Tabs */}
              <div className="flex items-center gap-1 flex-wrap text-xs">
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedCategory('all');
                  }}
                  className={`px-3 py-1 rounded-xl font-bold transition cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'bg-amber-100/60 hover:bg-amber-200 text-amber-900'
                  }`}
                >
                  {t.progressModal.tabAll} ({allBadges.length})
                </button>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedCategory('earned');
                  }}
                  className={`px-3 py-1 rounded-xl font-bold transition cursor-pointer flex items-center gap-1 ${
                    selectedCategory === 'earned'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-emerald-100/60 hover:bg-emerald-200 text-emerald-900'
                  }`}
                >
                  <span>
                    {t.progressModal.tabEarned} ({earnedCount})
                  </span>
                  <span>🏆</span>
                </button>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedCategory('beginner');
                  }}
                  className={`px-3 py-1 rounded-xl font-bold transition cursor-pointer flex items-center gap-1 ${
                    selectedCategory === 'beginner'
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'bg-teal-100/60 hover:bg-teal-200 text-teal-900'
                  }`}
                >
                  <span>{t.progressModal.tabBeginner}</span>
                </button>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedCategory('skills');
                  }}
                  className={`px-3 py-1 rounded-xl font-bold transition cursor-pointer flex items-center gap-1 ${
                    selectedCategory === 'skills'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-blue-100/60 hover:bg-blue-200 text-blue-900'
                  }`}
                >
                  <Zap className="w-3 h-3" />
                  <span>{t.progressModal.tabSkills}</span>
                </button>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedCategory('perseverance');
                  }}
                  className={`px-3 py-1 rounded-xl font-bold transition cursor-pointer flex items-center gap-1 ${
                    selectedCategory === 'perseverance'
                      ? 'bg-orange-600 text-white shadow-xs'
                      : 'bg-orange-100/60 hover:bg-orange-200 text-orange-900'
                  }`}
                >
                  <Flame className="w-3 h-3" />
                  <span>{t.progressModal.tabPerseverance}</span>
                </button>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedCategory('mastery');
                  }}
                  className={`px-3 py-1 rounded-xl font-bold transition cursor-pointer flex items-center gap-1 ${
                    selectedCategory === 'mastery'
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'bg-purple-100/60 hover:bg-purple-200 text-purple-900'
                  }`}
                >
                  <Crown className="w-3 h-3" />
                  <span>{t.progressModal.tabMastery}</span>
                </button>
              </div>
            </div>

            {/* Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3.5">
              {filteredBadges.map((badge) => {
                const percent = Math.min(100, Math.round((badge.currentCount / badge.targetCount) * 100));
                const tierInfo = getTierBadge(badge.tier);

                return (
                  <div
                    key={badge.id}
                    className={`relative p-3.5 rounded-2xl border-2 transition transform hover:-translate-y-0.5 shadow-xs flex flex-col justify-between ${
                      badge.earned
                        ? 'bg-gradient-to-br from-amber-50 via-yellow-50/60 to-white border-amber-400 text-amber-950 shadow-amber-100 ring-2 ring-yellow-300/40'
                        : 'bg-slate-50/90 border-slate-200 text-slate-600 opacity-80'
                    }`}
                  >
                    {/* Top Row: Icon, Tier, Status */}
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-xs border ${
                            badge.earned
                              ? 'bg-amber-100 border-amber-300 ring-2 ring-amber-200 animate-pulse'
                              : 'bg-slate-200 border-slate-300 grayscale'
                          }`}
                        >
                          {badge.icon}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span
                            className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${tierInfo.color}`}
                          >
                            {tierInfo.label}
                          </span>
                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                              badge.earned
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {badge.earned
                              ? t.progressModal.earnedBadgeStatus
                              : t.progressModal.inProgressStatus}
                          </span>
                        </div>
                      </div>

                      <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                        {badge.title}
                      </h4>
                      <p className="text-[11px] text-slate-600 font-medium mt-1 leading-relaxed">
                        {badge.desc}
                      </p>

                      {/* Effort Requirement Pill */}
                      <div className="mt-2 bg-amber-100/70 border border-amber-200/80 rounded-lg px-2 py-1 flex items-center gap-1.5 text-[10px] font-bold text-amber-900">
                        <span>{t.progressModal.requirementLabel}</span>
                        <span>{badge.effortRequirement}</span>
                      </div>
                    </div>

                    {/* Progress Bar & Counter */}
                    <div className="mt-3 pt-2.5 border-t border-amber-100/80">
                      <div className="flex items-center justify-between text-[10px] font-bold mb-1">
                        <span className="text-slate-600">
                          {badge.earned
                            ? t.progressModal.completedEffort
                            : `${t.progressModal.progressLabel} ${badge.currentCount} / ${badge.targetCount}`}
                        </span>
                        <span className={badge.earned ? 'text-amber-800' : 'text-slate-500 font-mono'}>
                          {percent}%
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 rounded-full ${
                            badge.earned
                              ? 'bg-gradient-to-r from-amber-500 to-yellow-400'
                              : 'bg-blue-500'
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-amber-100/90 p-3 border-t border-amber-200 flex items-center justify-between">
          <button
            onClick={() => {
              if (window.confirm(t.progressModal.resetConfirm)) {
                soundManager.playClick();
                onResetStats();
              }
            }}
            className="text-xs font-bold text-slate-600 hover:text-rose-700 flex items-center gap-1.5 p-2 rounded-xl hover:bg-rose-50 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.progressModal.resetStatsBtn}</span>
          </button>

          <button
            onClick={onClose}
            className="bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition cursor-pointer shadow-xs"
          >
            {t.progressModal.continueBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
