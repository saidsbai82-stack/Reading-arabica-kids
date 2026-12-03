/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

// Diacritics regex: fatha, damma, kasra, shaddah, sukoon, tanween, superscript alif, etc.
const ARABIC_DIACRITICS = /[\u064B-\u0655\u0670]/;

// Arabic letters that do NOT connect to the following letter (Right-joining only)
const NON_CONNECTING_TO_NEXT = new Set([
  'ا', 'أ', 'إ', 'آ', 'ء', 'د', 'ذ', 'ر', 'ز', 'و', 'ؤ', 'ة', 'ى'
]);

interface GraphemeCluster {
  base: string;
  diacritics: string;
  raw: string;
  isTarget: boolean;
}

/**
 * Normalizes an Arabic letter to compare with targetLetterChar.
 * Handles Hamza variants and Alef variants.
 */
function isLetterMatch(baseChar: string, targetChar: string): boolean {
  if (!baseChar || !targetChar) return false;
  if (baseChar === targetChar) return true;

  // Alif / Hamza family
  if (
    (targetChar === 'أ' || targetChar === 'ا' || targetChar === 'إ' || targetChar === 'آ') &&
    (baseChar === 'أ' || baseChar === 'إ' || baseChar === 'آ' || baseChar === 'ا' || baseChar === 'ء' || baseChar === 'ئ' || baseChar === 'ؤ')
  ) {
    return true;
  }

  // Taa Marbuta / Taa
  if ((targetChar === 'ت' || targetChar === 'ة') && (baseChar === 'ت' || baseChar === 'ة')) {
    return true;
  }

  // Yaa / Alif Maqsura
  if ((targetChar === 'ي' || targetChar === 'ى') && (baseChar === 'ي' || baseChar === 'ى' || baseChar === 'ئ')) {
    return true;
  }

  return false;
}

/**
 * Decomposes an Arabic word into grapheme clusters (base consonant + attached diacritics).
 */
function parseArabicClusters(text: string, targetChar: string): GraphemeCluster[] {
  const clusters: GraphemeCluster[] = [];
  const chars = Array.from(text);

  let i = 0;
  while (i < chars.length) {
    const ch = chars[i];
    // If it's a space, punctuation, or zero-width joiner, treat as non-letter cluster
    if (ch === ' ' || ch === '+' || ch === '-' || ch === 'ـ' || ch === '\u200D') {
      clusters.push({
        base: ch,
        diacritics: '',
        raw: ch,
        isTarget: false,
      });
      i++;
      continue;
    }

    if (ARABIC_DIACRITICS.test(ch)) {
      // Standalone diacritic
      if (clusters.length > 0) {
        clusters[clusters.length - 1].diacritics += ch;
        clusters[clusters.length - 1].raw += ch;
      }
      i++;
      continue;
    }

    // Base consonant
    const base = ch;
    let diacritics = '';
    let j = i + 1;
    while (j < chars.length && ARABIC_DIACRITICS.test(chars[j])) {
      diacritics += chars[j];
      j++;
    }

    const isTarget = isLetterMatch(base, targetChar);
    clusters.push({
      base,
      diacritics,
      raw: base + diacritics,
      isTarget,
    });
    i = j;
  }

  return clusters;
}

/**
 * Renders Arabic text with the target letter highlighted in a distinct color,
 * injecting Unicode Zero-Width Joiners (ZWJ) at style boundaries so Arabic
 * cursive shaping remains 100% connected and beautiful.
 */
export function renderArabicHighlighted(
  text: string,
  targetChar: string,
  targetColorClass = 'text-rose-600',
  baseColorClass = 'text-blue-700 dark:text-blue-400'
): React.ReactNode {
  if (!text || !targetChar) return text;

  const clusters = parseArabicClusters(text, targetChar);
  if (clusters.length === 0) return text;

  // If no letter in the text matches target, return plain text
  const hasTarget = clusters.some((c) => c.isTarget);
  if (!hasTarget) {
    return <span className={baseColorClass}>{text}</span>;
  }

  // Group into styled spans, determining ZWJ at span boundaries
  interface SpanSegment {
    isTarget: boolean;
    text: string;
  }

  const segments: SpanSegment[] = [];

  for (let i = 0; i < clusters.length; i++) {
    const cur = clusters[i];
    const prev = i > 0 ? clusters[i - 1] : null;
    const next = i < clusters.length - 1 ? clusters[i + 1] : null;

    let segmentText = cur.raw;

    // Check if this cluster should connect to previous
    const connectsToPrev =
      prev &&
      prev.base !== ' ' &&
      !NON_CONNECTING_TO_NEXT.has(prev.base) &&
      cur.base !== ' ' &&
      cur.base !== '+';

    // Check if this cluster connects to next
    const connectsToNext =
      next &&
      cur.base !== ' ' &&
      !NON_CONNECTING_TO_NEXT.has(cur.base) &&
      next.base !== ' ' &&
      next.base !== '+';

    // If joining a boundary between different styled spans:
    if (connectsToPrev && prev && prev.isTarget !== cur.isTarget) {
      segmentText = '\u200D' + segmentText;
    }
    if (connectsToNext && next && next.isTarget !== cur.isTarget) {
      segmentText = segmentText + '\u200D';
    }

    // Append to segments (merge with previous segment if same style)
    const lastSeg = segments[segments.length - 1];
    if (lastSeg && lastSeg.isTarget === cur.isTarget) {
      lastSeg.text += segmentText;
    } else {
      segments.push({
        isTarget: cur.isTarget,
        text: segmentText,
      });
    }
  }

  return (
    <span dir="rtl" className="inline-block select-text">
      {segments.map((seg, idx) => (
        <span
          key={idx}
          className={seg.isTarget ? `${targetColorClass} drop-shadow-2xs` : baseColorClass}
        >
          {seg.text}
        </span>
      ))}
    </span>
  );
}
