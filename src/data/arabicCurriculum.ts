/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BAA_WORDS, ALIF_WORDS, TAA_WORDS, DAAL_WORDS, MEEM_WORDS, RAA_WORDS, getCuratedWordsForLetter } from './letterWordsBank';
import { getUserWordsForLetter } from './userCurriculumWords';

export interface ReadingItem {
  id: string;
  type: 'haraka' | 'madd' | 'tanween' | 'syllable' | 'word';
  subType?: 'sakina' | 'mushaddada' | 'qamariyya' | 'shamsiyya' | 'madd' | 'short';
  categoryTitle: string; // e.g. "حركة الفتحة", "مقطع ساكن", "مقطع مشدد", "ال القمرية", "ال الشمسية"
  text: string;          // Main displayed text with full tashkeel
  targetLetter: string;  // The current letter
  audioPrompt?: string;  // Explicit text to be spoken
  breakdown?: string[];  // Syllabic decomposition e.g. ['بَا', 'بٌ']
  meaning?: string;      // Meaning or illustration emoji
  icon?: string;         // Emojis for kid engagement
  imageUrl?: string;     // High quality photograph for the word
  explanation?: string;  // e.g. "باء مفتوحة: بَ" or "مقطع ساكن: كَبْ"
}

export interface LetterData {
  id: string;
  name: string;
  isolated: string;
  transliteration: string;
  isSun: boolean;        // true = شمسية, false = قمرية
  harakat: ReadingItem[];
  madd: ReadingItem[];
  tanween: ReadingItem[];
  syllables: ReadingItem[];
  words: ReadingItem[];
}

export type StageType = 'haraka' | 'madd' | 'tanween' | 'syllable' | 'word';
export type LearningMode = StageType;

export const CURRICULUM_STAGES = [
  { id: 'haraka' as const, title: 'الحركة', subtitle: 'الحركات القصيرة', icon: '🔹' },
  { id: 'madd' as const, title: 'المد', subtitle: 'المدود الطويلة', icon: '〰️' },
  { id: 'tanween' as const, title: 'التنوين', subtitle: 'تنوين الفتح والضم والكسر', icon: '✨' },
  { id: 'syllable' as const, title: 'قراءة مقاطع', subtitle: 'المقاطع الصوتية', icon: '🧩' },
  { id: 'word' as const, title: 'قراءة كلمات', subtitle: 'أكثر من 20 كلمة مع الصور', icon: '📖' },
];

export const LEARNING_MODES = CURRICULUM_STAGES;

const RAW_ARABIC_LETTERS: LetterData[] = [
  {
    id: 'alif',
    name: 'ألف / همزة',
    isolated: 'أ',
    transliteration: 'Alif',
    isSun: false, // قمرية
    harakat: [
      { id: 'alif-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'أَ', targetLetter: 'أ', explanation: 'همزة مفتوحة', meaning: 'أَ' },
      { id: 'alif-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'أُ', targetLetter: 'أ', explanation: 'همزة مضمومة', meaning: 'أُ' },
      { id: 'alif-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'إِ', targetLetter: 'أ', explanation: 'همزة مكسورة', meaning: 'إِ' },
    ],
    madd: [
      { id: 'alif-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'آ', targetLetter: 'أ', explanation: 'ألف مد ممدودة', meaning: 'آ' },
      { id: 'alif-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'أُو', targetLetter: 'أ', explanation: 'همزة ممدودة بالواو', meaning: 'أُو' },
      { id: 'alif-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'إِي', targetLetter: 'أ', explanation: 'همزة ممدودة بالياء', meaning: 'إِي' },
    ],
    tanween: [
      { id: 'alif-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'ءًا', targetLetter: 'أ', explanation: 'تنوين فتح', meaning: 'ءًا' },
      { id: 'alif-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'ءٌ', targetLetter: 'أ', explanation: 'تنوين ضم', meaning: 'ءٌ' },
      { id: 'alif-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'ءٍ', targetLetter: 'أ', explanation: 'تنوين كسر', meaning: 'ءٍ' },
    ],
    syllables: [
      { id: 'alif-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَمْ', targetLetter: 'أ', breakdown: ['أَمْ'], explanation: 'همزة مفتوحة + ميم ساكنة' },
      { id: 'alif-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَنْ', targetLetter: 'أ', breakdown: ['أَنْ'], explanation: 'همزة مفتوحة + نون ساكنة' },
      { id: 'alif-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَبْ', targetLetter: 'أ', breakdown: ['أَبْ'], explanation: 'همزة مفتوحة + باء ساكنة' },
      { id: 'alif-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'كَأْ', targetLetter: 'أ', breakdown: ['كَأْ'], explanation: 'كاف مفتوحة + همزة ساكنة' },
      { id: 'alif-syl-s5', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'رَأْ', targetLetter: 'أ', breakdown: ['رَأْ'], explanation: 'راء مفتوحة + همزة ساكنة' },
      { id: 'alif-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَنَّ', targetLetter: 'أ', breakdown: ['أَنْ', 'نَ'], explanation: 'حرف مشدد = ساكن + متحرك' },
      { id: 'alif-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أُمُّ', targetLetter: 'أ', breakdown: ['أُمْ', 'مُ'], explanation: 'حرف مشدد مضموم' },
      { id: 'alif-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'إِنَّ', targetLetter: 'أ', breakdown: ['إِنْ', 'نَ'], explanation: 'حرف مشدد' },
      { id: 'alif-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الأَ', targetLetter: 'أ', breakdown: ['الْ', 'أَ'], explanation: 'لام قمرية مظهَرة + همزة مفتوحة' },
      { id: 'alif-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الأُ', targetLetter: 'أ', breakdown: ['الْ', 'أُ'], explanation: 'لام قمرية مظهَرة + همزة مضمومة' },
      { id: 'alif-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الإِ', targetLetter: 'أ', breakdown: ['الْ', 'إِ'], explanation: 'لام قمرية مظهَرة + همزة مكسورة' },
    ],
    words: ALIF_WORDS,
  },
  {
    id: 'baa',
    name: 'باء',
    isolated: 'ب',
    transliteration: 'Baa',
    isSun: false, // قمرية
    harakat: [
      { id: 'baa-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'بَ', targetLetter: 'ب', explanation: 'باء مفتوحة' },
      { id: 'baa-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'بُ', targetLetter: 'ب', explanation: 'باء مضمومة' },
      { id: 'baa-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'بِ', targetLetter: 'ب', explanation: 'باء مكسورة' },
    ],
    madd: [
      { id: 'baa-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'بَا', targetLetter: 'ب', explanation: 'باء ممدودة بالألف' },
      { id: 'baa-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'بُو', targetLetter: 'ب', explanation: 'باء ممدودة بالواو' },
      { id: 'baa-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'بِي', targetLetter: 'ب', explanation: 'باء ممدودة بالياء' },
    ],
    tanween: [
      { id: 'baa-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'بًا', targetLetter: 'ب', explanation: 'تنوين فتح' },
      { id: 'baa-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'بٌ', targetLetter: 'ب', explanation: 'تنوين ضم' },
      { id: 'baa-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'بٍ', targetLetter: 'ب', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'baa-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَبْ', targetLetter: 'ب', breakdown: ['أَبْ'], explanation: 'همزة مفتوحة + باء ساكنة' },
      { id: 'baa-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'بَبْ', targetLetter: 'ب', breakdown: ['بَبْ'], explanation: 'باء مفتوحة + باء ساكنة' },
      { id: 'baa-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'بَتْ', targetLetter: 'ب', breakdown: ['بَتْ'], explanation: 'باء مفتوحة + تاء ساكنة' },
      { id: 'baa-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'حَبْ', targetLetter: 'ب', breakdown: ['حَبْ'], explanation: 'حاء مفتوحة + باء ساكنة' },
      { id: 'baa-syl-s5', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'كَبْ', targetLetter: 'ب', breakdown: ['كَبْ'], explanation: 'كاف مفتوحة + باء ساكنة' },
      { id: 'baa-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَبَّ', targetLetter: 'ب', breakdown: ['أَبْ', 'بَ'], explanation: 'باء مشددة مفتوحة (أَبْ + بَ)' },
      { id: 'baa-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَبُّ', targetLetter: 'ب', breakdown: ['أَبْ', 'بُ'], explanation: 'باء مشددة مضمومة (أَبْ + بُ)' },
      { id: 'baa-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَبِّ', targetLetter: 'ب', breakdown: ['أَبْ', 'بِ'], explanation: 'باء مشددة مكسورة (أَبْ + بِ)' },
      { id: 'baa-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'رَبَّ', targetLetter: 'ب', breakdown: ['رَبْ', 'بَ'], explanation: 'راء مفتوحة + باء مشددة' },
      { id: 'baa-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْبَ', targetLetter: 'ب', breakdown: ['الْ', 'بَ'], explanation: 'لام قمرية مظهَرة + باء مفتوحة' },
      { id: 'baa-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْبُ', targetLetter: 'ب', breakdown: ['الْ', 'بُ'], explanation: 'لام قمرية مظهَرة + باء مضمومة' },
      { id: 'baa-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْبِ', targetLetter: 'ب', breakdown: ['الْ', 'بِ'], explanation: 'لام قمرية مظهَرة + باء مكسورة' },
    ],
    words: BAA_WORDS,
  },
  {
    id: 'taa',
    name: 'تاء',
    isolated: 'ت',
    transliteration: 'Taa',
    isSun: true, // شمسية
    harakat: [
      { id: 'taa-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'تَ', targetLetter: 'ت', explanation: 'تاء مفتوحة' },
      { id: 'taa-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'تُ', targetLetter: 'ت', explanation: 'تاء مضمومة' },
      { id: 'taa-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'تِ', targetLetter: 'ت', explanation: 'تاء مكسورة' },
    ],
    madd: [
      { id: 'taa-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'تَا', targetLetter: 'ت', explanation: 'تاء ممدودة بالألف' },
      { id: 'taa-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'تُو', targetLetter: 'ت', explanation: 'تاء ممدودة بالواو' },
      { id: 'taa-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'تِي', targetLetter: 'ت', explanation: 'تاء ممدودة بالياء' },
    ],
    tanween: [
      { id: 'taa-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'تًا', targetLetter: 'ت', explanation: 'تنوين فتح' },
      { id: 'taa-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'تٌ', targetLetter: 'ت', explanation: 'تنوين ضم' },
      { id: 'taa-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'تٍ', targetLetter: 'ت', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'taa-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَتْ', targetLetter: 'ت', breakdown: ['أَتْ'], explanation: 'همزة مفتوحة + تاء ساكنة' },
      { id: 'taa-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'كَتْ', targetLetter: 'ت', breakdown: ['كَتْ'], explanation: 'كاف مفتوحة + تاء ساكنة' },
      { id: 'taa-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'فَتْ', targetLetter: 'ت', breakdown: ['فَتْ'], explanation: 'فاء مفتوحة + تاء ساكنة' },
      { id: 'taa-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'تَمْ', targetLetter: 'ت', breakdown: ['تَمْ'], explanation: 'تاء مفتوحة + ميم ساكنة' },
      { id: 'taa-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَتَّ', targetLetter: 'ت', breakdown: ['أَتْ', 'تَ'], explanation: 'تاء مشددة مفتوحة (أَتْ + تَ)' },
      { id: 'taa-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَتُّ', targetLetter: 'ت', breakdown: ['أَتْ', 'تُ'], explanation: 'تاء مشددة مضمومة (أَتْ + تُ)' },
      { id: 'taa-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَتِّ', targetLetter: 'ت', breakdown: ['أَتْ', 'تِ'], explanation: 'تاء مشددة مكسورة (أَتْ + تِ)' },
      { id: 'taa-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'حَتَّى', targetLetter: 'ت', breakdown: ['حَتْ', 'تَى'], explanation: 'حاء مفتوحة + تاء مشددة' },
      { id: 'taa-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'التَّ', targetLetter: 'ت', breakdown: ['اتْ', 'تَ'], explanation: 'لام شمسية مدغمة + تاء مشددة مفتوحة' },
      { id: 'taa-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'التُّ', targetLetter: 'ت', breakdown: ['اتْ', 'تُ'], explanation: 'لام شمسية مدغمة + تاء مشددة مضمومة' },
      { id: 'taa-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'التِّ', targetLetter: 'ت', breakdown: ['اتْ', 'تِ'], explanation: 'لام شمسية مدغمة + تاء مشددة مكسورة' },
    ],
    words: TAA_WORDS,
  },
  {
    id: 'thaa',
    name: 'ثاء',
    isolated: 'ث',
    transliteration: 'Thaa',
    isSun: true, // شمسية
    harakat: [
      { id: 'thaa-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'ثَ', targetLetter: 'ث', explanation: 'ثاء مفتوحة' },
      { id: 'thaa-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'ثُ', targetLetter: 'ث', explanation: 'ثاء مضمومة' },
      { id: 'thaa-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'ثِ', targetLetter: 'ث', explanation: 'ثاء مكسورة' },
    ],
    madd: [
      { id: 'thaa-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'ثَا', targetLetter: 'ث', explanation: 'ثاء ممدودة بالألف' },
      { id: 'thaa-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'ثُو', targetLetter: 'ث', explanation: 'ثاء ممدودة بالواو' },
      { id: 'thaa-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'ثِي', targetLetter: 'ث', explanation: 'ثاء ممدودة بالياء' },
    ],
    tanween: [
      { id: 'thaa-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'ثًا', targetLetter: 'ث', explanation: 'تنوين فتح' },
      { id: 'thaa-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'ثٌ', targetLetter: 'ث', explanation: 'تنوين ضم' },
      { id: 'thaa-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'ثٍ', targetLetter: 'ث', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'thaa-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَثْ', targetLetter: 'ث', breakdown: ['أَثْ'], explanation: 'همزة مفتوحة + ثاء ساكنة' },
      { id: 'thaa-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'ثَوْ', targetLetter: 'ث', breakdown: ['ثَوْ'], explanation: 'ثاء مفتوحة + واو ساكنة' },
      { id: 'thaa-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'عَثْ', targetLetter: 'ث', breakdown: ['عَثْ'], explanation: 'عين مفتوحة + ثاء ساكنة' },
      { id: 'thaa-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَثَّ', targetLetter: 'ث', breakdown: ['أَثْ', 'ثَ'], explanation: 'ثاء مشددة مفتوحة' },
      { id: 'thaa-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَثُّ', targetLetter: 'ث', breakdown: ['أَثْ', 'ثُ'], explanation: 'ثاء مشددة مضمومة' },
      { id: 'thaa-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَثِّ', targetLetter: 'ث', breakdown: ['أَثْ', 'ثِ'], explanation: 'ثاء مشددة مكسورة' },
      { id: 'thaa-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'الثَّ', targetLetter: 'ث', breakdown: ['اثْ', 'ثَ'], explanation: 'لام شمسية مدغمة + ثاء مشددة مفتوحة' },
      { id: 'thaa-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'الثُّ', targetLetter: 'ث', breakdown: ['اثْ', 'ثُ'], explanation: 'لام شمسية مدغمة + ثاء مشددة مضمومة' },
      { id: 'thaa-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'الثِّ', targetLetter: 'ث', breakdown: ['اثْ', 'ثِ'], explanation: 'لام شمسية مدغمة + ثاء مشددة مكسورة' },
    ],
    words: [
      { id: 'thaa-w1', type: 'word', categoryTitle: 'مقطع ساكن', text: 'ثَوْبٌ', targetLetter: 'ث', breakdown: ['ثَوْ', 'بٌ'], icon: '👘', explanation: 'ثَوْ - بُنْ' },
      { id: 'thaa-w2', type: 'word', categoryTitle: 'مقطع ساكن', text: 'ثَعْلَبٌ', targetLetter: 'ث', breakdown: ['ثَعْ', 'لَ', 'بٌ'], icon: '🦊', explanation: 'ثَعْ - لَ - بُنْ' },
      { id: 'thaa-w3', type: 'word', categoryTitle: 'حركات قصيرة', text: 'ثَمَرٌ', targetLetter: 'ث', breakdown: ['ثَ', 'مَ', 'رٌ'], icon: '🍎', explanation: 'ثَ - مَ - رُنْ' },
      { id: 'thaa-w4', type: 'word', categoryTitle: 'مد بالواو', text: 'ثُومٌ', targetLetter: 'ث', breakdown: ['ثُو', 'مٌ'], icon: '🧄', explanation: 'ثُو - مُنْ' },
      { id: 'thaa-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'مُثَلَّثٌ', targetLetter: 'ث', breakdown: ['مُ', 'ثَلْ', 'لَ', 'ثٌ'], icon: '🔺', explanation: 'مُ - ثَلْ - لَ - ثٌ' },
    ],
  },
  {
    id: 'jeem',
    name: 'جيم',
    isolated: 'ج',
    transliteration: 'Jeem',
    isSun: false, // قمرية
    harakat: [
      { id: 'jeem-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'جَ', targetLetter: 'ج', explanation: 'جيم مفتوحة' },
      { id: 'jeem-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'جُ', targetLetter: 'ج', explanation: 'جيم مضمومة' },
      { id: 'jeem-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'جِ', targetLetter: 'ج', explanation: 'جيم مكسورة' },
    ],
    madd: [
      { id: 'jeem-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'جَا', targetLetter: 'ج', explanation: 'جيم ممدودة بالألف' },
      { id: 'jeem-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'جُو', targetLetter: 'ج', explanation: 'جيم ممدودة بالواو' },
      { id: 'jeem-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'جِي', targetLetter: 'ج', explanation: 'جيم ممدودة بالياء' },
    ],
    tanween: [
      { id: 'jeem-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'جًا', targetLetter: 'ج', explanation: 'تنوين فتح' },
      { id: 'jeem-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'جٌ', targetLetter: 'ج', explanation: 'تنوين ضم' },
      { id: 'jeem-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'جٍ', targetLetter: 'ج', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'jeem-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَجْ', targetLetter: 'ج', breakdown: ['أَجْ'], explanation: 'همزة مفتوحة + جيم ساكنة' },
      { id: 'jeem-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'نَجْ', targetLetter: 'ج', breakdown: ['نَجْ'], explanation: 'نون مفتوحة + جيم ساكنة' },
      { id: 'jeem-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'فَجْ', targetLetter: 'ج', breakdown: ['فَجْ'], explanation: 'فاء مفتوحة + جيم ساكنة' },
      { id: 'jeem-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'حَجْ', targetLetter: 'ج', breakdown: ['حَجْ'], explanation: 'حاء مفتوحة + جيم ساكنة' },
      { id: 'jeem-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَجَّ', targetLetter: 'ج', breakdown: ['أَجْ', 'جَ'], explanation: 'جيم مشددة مفتوحة' },
      { id: 'jeem-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَجُّ', targetLetter: 'ج', breakdown: ['أَجْ', 'جُ'], explanation: 'جيم مشددة مضمومة' },
      { id: 'jeem-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَجِّ', targetLetter: 'ج', breakdown: ['أَجْ', 'جِ'], explanation: 'جيم مشددة مكسورة' },
      { id: 'jeem-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'حَجَّ', targetLetter: 'ج', breakdown: ['حَجْ', 'جَ'], explanation: 'حاء مفتوحة + جيم مشددة' },
      { id: 'jeem-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْجَ', targetLetter: 'ج', breakdown: ['الْ', 'جَ'], explanation: 'لام قمرية مظهَرة + جيم مفتوحة' },
      { id: 'jeem-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْجُ', targetLetter: 'ج', breakdown: ['الْ', 'جُ'], explanation: 'لام قمرية مظهَرة + جيم مضمومة' },
      { id: 'jeem-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْجِ', targetLetter: 'ج', breakdown: ['الْ', 'جِ'], explanation: 'لام قمرية مظهَرة + جيم مكسورة' },
    ],
    words: [
      { id: 'jeem-w1', type: 'word', categoryTitle: 'حركات قصيرة', text: 'جَمَلٌ', targetLetter: 'ج', breakdown: ['جَ', 'مَ', 'لٌ'], icon: '🐪', explanation: 'جَ - مَ - لُنْ' },
      { id: 'jeem-w2', type: 'word', categoryTitle: 'حركات قصيرة', text: 'جَزَرٌ', targetLetter: 'ج', breakdown: ['جَ', 'زَ', 'رٌ'], icon: '🥕', explanation: 'جَ - زَ - رُنْ' },
      { id: 'jeem-w3', type: 'word', categoryTitle: 'حركات قصيرة', text: 'جَبَلٌ', targetLetter: 'ج', breakdown: ['جَ', 'بَ', 'لٌ'], icon: '⛰️', explanation: 'جَ - بَ - لُنْ' },
      { id: 'jeem-w4', type: 'word', categoryTitle: 'مقطع ساكن', text: 'نَجْمٌ', targetLetter: 'ج', breakdown: ['نَجْ', 'مٌ'], icon: '⭐', explanation: 'نَجْ - مُنْ' },
      { id: 'jeem-w5', type: 'word', categoryTitle: 'مد بالواو', text: 'نُجُومٌ', targetLetter: 'ج', breakdown: ['نُ', 'جُو', 'مٌ'], icon: '✨', explanation: 'نُ - جُو - مُنْ' },
      { id: 'jeem-w6', type: 'word', categoryTitle: 'مقطع ساكن', text: 'مَسْجِدٌ', targetLetter: 'ج', breakdown: ['مَسْ', 'جِ', 'دٌ'], icon: '🕌', explanation: 'مَسْ - جِ - دُنْ' },
    ],
  },
  {
    id: 'haa',
    name: 'حاء',
    isolated: 'ح',
    transliteration: 'Haa',
    isSun: false, // قمرية
    harakat: [
      { id: 'haa-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'حَ', targetLetter: 'ح', explanation: 'حاء مفتوحة' },
      { id: 'haa-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'حُ', targetLetter: 'ح', explanation: 'حاء مضمومة' },
      { id: 'haa-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'حِ', targetLetter: 'ح', explanation: 'حاء مكسورة' },
    ],
    madd: [
      { id: 'haa-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'حَا', targetLetter: 'ح', explanation: 'حاء ممدودة بالألف' },
      { id: 'haa-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'حُو', targetLetter: 'ح', explanation: 'حاء ممدودة بالواو' },
      { id: 'haa-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'حِي', targetLetter: 'ح', explanation: 'حاء ممدودة بالياء' },
    ],
    tanween: [
      { id: 'haa-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'حًا', targetLetter: 'ح', explanation: 'تنوين فتح' },
      { id: 'haa-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'حٌ', targetLetter: 'ح', explanation: 'تنوين ضم' },
      { id: 'haa-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'حٍ', targetLetter: 'ح', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'haa-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَحْ', targetLetter: 'ح', breakdown: ['أَحْ'], explanation: 'همزة مفتوحة + حاء ساكنة' },
      { id: 'haa-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'بَحْ', targetLetter: 'ح', breakdown: ['بَحْ'], explanation: 'باء مفتوحة + حاء ساكنة' },
      { id: 'haa-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'لَحْ', targetLetter: 'ح', breakdown: ['لَحْ'], explanation: 'لام مفتوحة + حاء ساكنة' },
      { id: 'haa-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'تَحْ', targetLetter: 'ح', breakdown: ['تَحْ'], explanation: 'تاء مفتوحة + حاء ساكنة' },
      { id: 'haa-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَحَّ', targetLetter: 'ح', breakdown: ['أَحْ', 'حَ'], explanation: 'حاء مشددة مفتوحة' },
      { id: 'haa-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَحُّ', targetLetter: 'ح', breakdown: ['أَحْ', 'حُ'], explanation: 'حاء مشددة مضمومة' },
      { id: 'haa-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَحِّ', targetLetter: 'ح', breakdown: ['أَحْ', 'حِ'], explanation: 'حاء مشددة مكسورة' },
      { id: 'haa-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْحَ', targetLetter: 'ح', breakdown: ['الْ', 'حَ'], explanation: 'لام قمرية مظهَرة + حاء مفتوحة' },
      { id: 'haa-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْحُ', targetLetter: 'ح', breakdown: ['الْ', 'حُ'], explanation: 'لام قمرية مظهَرة + حاء مضمومة' },
      { id: 'haa-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْحِ', targetLetter: 'ح', breakdown: ['الْ', 'حِ'], explanation: 'لام قمرية مظهَرة + حاء مكسورة' },
    ],
    words: [
      { id: 'haa-w1', type: 'word', categoryTitle: 'مد بالواو', text: 'حُوتٌ', targetLetter: 'ح', breakdown: ['حُو', 'تٌ'], icon: '🐋', explanation: 'حُو - تُنْ' },
      { id: 'haa-w2', type: 'word', categoryTitle: 'مقطع ساكن', text: 'حَبْلٌ', targetLetter: 'ح', breakdown: ['حَبْ', 'لٌ'], icon: '🪢', explanation: 'حَبْ - لُنْ' },
      { id: 'haa-w3', type: 'word', categoryTitle: 'مد بالألف', text: 'حِمَارٌ', targetLetter: 'ح', breakdown: ['حِ', 'مَا', 'رٌ'], icon: '🫏', explanation: 'حِ - مَارُنْ' },
      { id: 'haa-w4', type: 'word', categoryTitle: 'مد بالياء', text: 'حَلِيبٌ', targetLetter: 'ح', breakdown: ['حَ', 'لِي', 'بٌ'], icon: '🥛', explanation: 'حَ - لِي - بُنْ' },
      { id: 'haa-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'بَحْرٌ', targetLetter: 'ح', breakdown: ['بَحْ', 'رٌ'], icon: '🌊', explanation: 'بَحْ - رُنْ' },
    ],
  },
  {
    id: 'khaa',
    name: 'خاء',
    isolated: 'خ',
    transliteration: 'Khaa',
    isSun: false, // قمرية
    harakat: [
      { id: 'khaa-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'خَ', targetLetter: 'خ', explanation: 'خاء مفتوحة' },
      { id: 'khaa-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'خُ', targetLetter: 'خ', explanation: 'خاء مضمومة' },
      { id: 'khaa-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'خِ', targetLetter: 'خ', explanation: 'خاء مكسورة' },
    ],
    madd: [
      { id: 'khaa-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'خَا', targetLetter: 'خ', explanation: 'خاء ممدودة بالألف' },
      { id: 'khaa-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'خُو', targetLetter: 'خ', explanation: 'خاء ممدودة بالواو' },
      { id: 'khaa-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'خِي', targetLetter: 'خ', explanation: 'خاء ممدودة بالياء' },
    ],
    tanween: [
      { id: 'khaa-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'خًا', targetLetter: 'خ', explanation: 'تنوين فتح' },
      { id: 'khaa-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'خٌ', targetLetter: 'خ', explanation: 'تنوين ضم' },
      { id: 'khaa-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'خٍ', targetLetter: 'خ', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'khaa-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَخْ', targetLetter: 'خ', breakdown: ['أَخْ'], explanation: 'همزة مفتوحة + خاء ساكنة' },
      { id: 'khaa-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'نَخْ', targetLetter: 'خ', breakdown: ['نَخْ'], explanation: 'نون مفتوحة + خاء ساكنة' },
      { id: 'khaa-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'خَبْ', targetLetter: 'خ', breakdown: ['خَبْ'], explanation: 'خاء مفتوحة + باء ساكنة' },
      { id: 'khaa-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَخَّ', targetLetter: 'خ', breakdown: ['أَخْ', 'خَ'], explanation: 'خاء مشددة مفتوحة' },
      { id: 'khaa-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَخُّ', targetLetter: 'خ', breakdown: ['أَخْ', 'خُ'], explanation: 'خاء مشددة مضمومة' },
      { id: 'khaa-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَخِّ', targetLetter: 'خ', breakdown: ['أَخْ', 'خِ'], explanation: 'خاء مشددة مكسورة' },
      { id: 'khaa-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْخَ', targetLetter: 'خ', breakdown: ['الْ', 'خَ'], explanation: 'لام قمرية مظهَرة + خاء مفتوحة' },
      { id: 'khaa-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْخُ', targetLetter: 'خ', breakdown: ['الْ', 'خُ'], explanation: 'لام قمرية مظهَرة + خاء مضمومة' },
      { id: 'khaa-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْخِ', targetLetter: 'خ', breakdown: ['الْ', 'خِ'], explanation: 'لام قمرية مظهَرة + خاء مكسورة' },
    ],
    words: [
      { id: 'khaa-w1', type: 'word', categoryTitle: 'مقطع ساكن', text: 'خُبْزٌ', targetLetter: 'خ', breakdown: ['خُبْ', 'زٌ'], icon: '🍞', explanation: 'خُبْ - زُنْ' },
      { id: 'khaa-w2', type: 'word', categoryTitle: 'مقطع ساكن', text: 'خَوْخٌ', targetLetter: 'خ', breakdown: ['خَوْ', 'خٌ'], icon: '🍑', explanation: 'خَوْ - خُنْ' },
      { id: 'khaa-w3', type: 'word', categoryTitle: 'مد بالألف', text: 'خَاتَمٌ', targetLetter: 'خ', breakdown: ['خَا', 'تَ', 'مٌ'], icon: '💍', explanation: 'خَا - تَ - مُنْ' },
      { id: 'khaa-w4', type: 'word', categoryTitle: 'مد بالياء', text: 'نَخِيلٌ', targetLetter: 'خ', breakdown: ['نَ', 'خِي', 'لٌ'], icon: '🌴', explanation: 'نَ - خِي - لُنْ' },
      { id: 'khaa-w5', type: 'word', categoryTitle: 'حركات قصيرة', text: 'خَشَبٌ', targetLetter: 'خ', breakdown: ['خَ', 'شَ', 'بٌ'], icon: '🪵', explanation: 'خَ - شَ - بُنْ' },
    ],
  },
  {
    id: 'daal',
    name: 'دال',
    isolated: 'د',
    transliteration: 'Daal',
    isSun: true, // شمسية
    harakat: [
      { id: 'daal-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'دَ', targetLetter: 'د', explanation: 'دال مفتوحة' },
      { id: 'daal-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'دُ', targetLetter: 'د', explanation: 'دال مضمومة' },
      { id: 'daal-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'دِ', targetLetter: 'د', explanation: 'دال مكسورة' },
    ],
    madd: [
      { id: 'daal-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'دَا', targetLetter: 'د', explanation: 'دال ممدودة بالألف' },
      { id: 'daal-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'دُو', targetLetter: 'د', explanation: 'دال ممدودة بالواو' },
      { id: 'daal-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'دِي', targetLetter: 'د', explanation: 'دال ممدودة بالياء' },
    ],
    tanween: [
      { id: 'daal-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'دًا', targetLetter: 'د', explanation: 'تنوين فتح' },
      { id: 'daal-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'دٌ', targetLetter: 'د', explanation: 'تنوين ضم' },
      { id: 'daal-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'دٍ', targetLetter: 'د', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'daal-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَدْ', targetLetter: 'د', breakdown: ['أَدْ'], explanation: 'همزة مفتوحة + دال ساكنة' },
      { id: 'daal-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'مَدْ', targetLetter: 'د', breakdown: ['مَدْ'], explanation: 'ميم مفتوحة + دال ساكنة' },
      { id: 'daal-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'يَدْ', targetLetter: 'د', breakdown: ['يَدْ'], explanation: 'ياء مفتوحة + دال ساكنة' },
      { id: 'daal-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'دَرْ', targetLetter: 'د', breakdown: ['دَرْ'], explanation: 'دال مفتوحة + راء ساكنة' },
      { id: 'daal-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَدَّ', targetLetter: 'د', breakdown: ['أَدْ', 'دَ'], explanation: 'دال مشددة مفتوحة' },
      { id: 'daal-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَدُّ', targetLetter: 'د', breakdown: ['أَدْ', 'دُ'], explanation: 'دال مشددة مضمومة' },
      { id: 'daal-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَدِّ', targetLetter: 'د', breakdown: ['أَدْ', 'دِ'], explanation: 'دال مشددة مكسورة' },
      { id: 'daal-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'شَدَّ', targetLetter: 'د', breakdown: ['شَدْ', 'دَ'], explanation: 'شين مفتوحة + دال مشددة' },
      { id: 'daal-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'الدَّ', targetLetter: 'د', breakdown: ['ادْ', 'دَ'], explanation: 'لام شمسية مدغمة + دال مشددة مفتوحة' },
      { id: 'daal-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'الدُّ', targetLetter: 'د', breakdown: ['ادْ', 'دُ'], explanation: 'لام شمسية مدغمة + دال مشددة مضمومة' },
      { id: 'daal-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'الدِّ', targetLetter: 'د', breakdown: ['ادْ', 'دِ'], explanation: 'لام شمسية مدغمة + دال مشددة مكسورة' },
    ],
    words: DAAL_WORDS,
  },
  {
    id: 'thaal',
    name: 'ذال',
    isolated: 'ذ',
    transliteration: 'Thaal',
    isSun: true, // شمسية
    harakat: [
      { id: 'thaal-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'ذَ', targetLetter: 'ذ', explanation: 'ذال مفتوحة' },
      { id: 'thaal-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'ذُ', targetLetter: 'ذ', explanation: 'ذال مضمومة' },
      { id: 'thaal-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'ذِ', targetLetter: 'ذ', explanation: 'ذال مكسورة' },
    ],
    madd: [
      { id: 'thaal-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'ذَا', targetLetter: 'ذ', explanation: 'ذال ممدودة بالألف' },
      { id: 'thaal-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'ذُو', targetLetter: 'ذ', explanation: 'ذال ممدودة بالواو' },
      { id: 'thaal-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'ذِي', targetLetter: 'ذ', explanation: 'ذال ممدودة بالياء' },
    ],
    tanween: [
      { id: 'thaal-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'ذًا', targetLetter: 'ذ', explanation: 'تنوين فتح' },
      { id: 'thaal-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'ذٌ', targetLetter: 'ذ', explanation: 'تنوين ضم' },
      { id: 'thaal-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'ذٍ', targetLetter: 'ذ', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'thaal-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَذْ', targetLetter: 'ذ', breakdown: ['أَذْ'], explanation: 'همزة مفتوحة + ذال ساكنة' },
      { id: 'thaal-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'جِذْ', targetLetter: 'ذ', breakdown: ['جِذْ'], explanation: 'جيم مكسورة + ذال ساكنة' },
      { id: 'thaal-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'مُذْ', targetLetter: 'ذ', breakdown: ['مُذْ'], explanation: 'ميم مضمومة + ذال ساكنة' },
      { id: 'thaal-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَذَّ', targetLetter: 'ذ', breakdown: ['أَذْ', 'ذَ'], explanation: 'ذال مشددة مفتوحة' },
      { id: 'thaal-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَذُّ', targetLetter: 'ذ', breakdown: ['أَذْ', 'ذُ'], explanation: 'ذال مشددة مضمومة' },
      { id: 'thaal-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَذِّ', targetLetter: 'ذ', breakdown: ['أَذْ', 'ذِ'], explanation: 'ذال مشددة مكسورة' },
      { id: 'thaal-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'الذَّ', targetLetter: 'ذ', breakdown: ['اذْ', 'ذَ'], explanation: 'لام شمسية مدغمة + ذال مشددة مفتوحة' },
      { id: 'thaal-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'الذُّ', targetLetter: 'ذ', breakdown: ['اذْ', 'ذُ'], explanation: 'لام شمسية مدغمة + ذال مشددة مضمومة' },
      { id: 'thaal-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'الذِّ', targetLetter: 'ذ', breakdown: ['اذْ', 'ذِ'], explanation: 'لام شمسية مدغمة + ذال مشددة مكسورة' },
    ],
    words: [
      { id: 'thaal-w1', type: 'word', categoryTitle: 'حركات قصيرة', text: 'ذَهَبٌ', targetLetter: 'ذ', breakdown: ['ذَ', 'هَ', 'بٌ'], icon: '🥇', explanation: 'ذَ - هَ - بُنْ' },
      { id: 'thaal-w2', type: 'word', categoryTitle: 'مقطع ساكن', text: 'ذِئْبٌ', targetLetter: 'ذ', breakdown: ['ذِئْ', 'بٌ'], icon: '🐺', explanation: 'ذِئْ - بُنْ' },
      { id: 'thaal-w3', type: 'word', categoryTitle: 'مقطع ساكن', text: 'ذُرَةٌ', targetLetter: 'ذ', breakdown: ['ذُ', 'رَ', 'ةٌ'], icon: '🌽', explanation: 'ذُ - رَ - تُنْ' },
      { id: 'thaal-w4', type: 'word', categoryTitle: 'حركات قصيرة', text: 'ذُبَابٌ', targetLetter: 'ذ', breakdown: ['ذُ', 'بَا', 'بٌ'], icon: '🪰', explanation: 'ذُ - بَا - بُنْ' },
      { id: 'thaal-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'جِذْعٌ', targetLetter: 'ذ', breakdown: ['جِذْ', 'عٌ'], icon: '🪵', explanation: 'جِذْ - عُنْ' },
    ],
  },
  {
    id: 'raa',
    name: 'راء',
    isolated: 'ر',
    transliteration: 'Raa',
    isSun: true, // شمسية
    harakat: [
      { id: 'raa-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'رَ', targetLetter: 'ر', explanation: 'راء مفتوحة' },
      { id: 'raa-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'رُ', targetLetter: 'ر', explanation: 'راء مضمومة' },
      { id: 'raa-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'رِ', targetLetter: 'ر', explanation: 'راء مكسورة' },
    ],
    madd: [
      { id: 'raa-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'رَا', targetLetter: 'ر', explanation: 'راء ممدودة بالألف' },
      { id: 'raa-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'رُو', targetLetter: 'ر', explanation: 'راء ممدودة بالواو' },
      { id: 'raa-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'رِي', targetLetter: 'ر', explanation: 'راء ممدودة بالياء' },
    ],
    tanween: [
      { id: 'raa-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'رًا', targetLetter: 'ر', explanation: 'تنوين فتح' },
      { id: 'raa-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'رٌ', targetLetter: 'ر', explanation: 'تنوين ضم' },
      { id: 'raa-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'رٍ', targetLetter: 'ر', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'raa-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَرْ', targetLetter: 'ر', breakdown: ['أَرْ'], explanation: 'همزة مفتوحة + راء ساكنة' },
      { id: 'raa-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'بَرْ', targetLetter: 'ر', breakdown: ['بَرْ'], explanation: 'باء مفتوحة + راء ساكنة' },
      { id: 'raa-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'دَرْ', targetLetter: 'ر', breakdown: ['دَرْ'], explanation: 'دال مفتوحة + راء ساكنة' },
      { id: 'raa-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'فَرْ', targetLetter: 'ر', breakdown: ['فَرْ'], explanation: 'فاء مفتوحة + راء ساكنة' },
      { id: 'raa-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَرَّ', targetLetter: 'ر', breakdown: ['أَرْ', 'رَ'], explanation: 'راء مشددة مفتوحة' },
      { id: 'raa-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَرُّ', targetLetter: 'ر', breakdown: ['أَرْ', 'رُ'], explanation: 'راء مشددة مضمومة' },
      { id: 'raa-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَرِّ', targetLetter: 'ر', breakdown: ['أَرْ', 'رِ'], explanation: 'راء مشددة مكسورة' },
      { id: 'raa-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'بَرَّ', targetLetter: 'ر', breakdown: ['بَرْ', 'رَ'], explanation: 'باء مفتوحة + راء مشددة' },
      { id: 'raa-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'الرَّ', targetLetter: 'ر', breakdown: ['ارْ', 'رَ'], explanation: 'لام شمسية مدغمة + راء مشددة مفتوحة' },
      { id: 'raa-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'الرُّ', targetLetter: 'ر', breakdown: ['ارْ', 'رُ'], explanation: 'لام شمسية مدغمة + راء مشددة مضمومة' },
      { id: 'raa-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'الرِّ', targetLetter: 'ر', breakdown: ['ارْ', 'رِ'], explanation: 'لام شمسية مدغمة + راء مشددة مكسورة' },
    ],
    words: RAA_WORDS,
  },
  {
    id: 'zay',
    name: 'زاي',
    isolated: 'ز',
    transliteration: 'Zay',
    isSun: true, // شمسية
    harakat: [
      { id: 'zay-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'زَ', targetLetter: 'ز', explanation: 'زاي مفتوحة' },
      { id: 'zay-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'زُ', targetLetter: 'ز', explanation: 'زاي مضمومة' },
      { id: 'zay-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'زِ', targetLetter: 'ز', explanation: 'زاي مكسورة' },
    ],
    madd: [
      { id: 'zay-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'زَا', targetLetter: 'ز', explanation: 'زاي ممدودة بالألف' },
      { id: 'zay-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'زُو', targetLetter: 'ز', explanation: 'زاي ممدودة بالواو' },
      { id: 'zay-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'زِي', targetLetter: 'ز', explanation: 'زاي ممدودة بالياء' },
    ],
    tanween: [
      { id: 'zay-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'زًا', targetLetter: 'ز', explanation: 'تنوين فتح' },
      { id: 'zay-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'زٌ', targetLetter: 'ز', explanation: 'تنوين ضم' },
      { id: 'zay-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'زٍ', targetLetter: 'ز', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'zay-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَزْ', targetLetter: 'ز', breakdown: ['أَزْ'], explanation: 'همزة مفتوحة + زاي ساكنة' },
      { id: 'zay-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'مَزْ', targetLetter: 'ز', breakdown: ['مَزْ'], explanation: 'ميم مفتوحة + زاي ساكنة' },
      { id: 'zay-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'فَزْ', targetLetter: 'ز', breakdown: ['فَزْ'], explanation: 'فاء مفتوحة + زاي ساكنة' },
      { id: 'zay-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَزَّ', targetLetter: 'ز', breakdown: ['أَزْ', 'زَ'], explanation: 'زاي مشددة مفتوحة' },
      { id: 'zay-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَزُّ', targetLetter: 'ز', breakdown: ['أَزْ', 'زُ'], explanation: 'زاي مشددة مضمومة' },
      { id: 'zay-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَزِّ', targetLetter: 'ز', breakdown: ['أَزْ', 'زِ'], explanation: 'زاي مشددة مكسورة' },
      { id: 'zay-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'الزَّ', targetLetter: 'ز', breakdown: ['ازْ', 'زَ'], explanation: 'لام شمسية مدغمة + زاي مشددة مفتوحة' },
      { id: 'zay-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'الزُّ', targetLetter: 'ز', breakdown: ['ازْ', 'زُ'], explanation: 'لام شمسية مدغمة + زاي مشددة مضمومة' },
      { id: 'zay-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'الزِّ', targetLetter: 'ز', breakdown: ['ازْ', 'زِ'], explanation: 'لام شمسية مدغمة + زاي مشددة مكسورة' },
    ],
    words: [
      { id: 'zay-w1', type: 'word', categoryTitle: 'مقطع ساكن', text: 'زَهْرَةٌ', targetLetter: 'ز', breakdown: ['زَهْ', 'رَ', 'ةٌ'], icon: '🌸', explanation: 'زَهْ - رَ - تُنْ' },
      { id: 'zay-w2', type: 'word', categoryTitle: 'مقطع ساكن', text: 'زَيْتُونٌ', targetLetter: 'ز', breakdown: ['زَيْ', 'تُو', 'نٌ'], icon: '🫒', explanation: 'زَيْ - تُو - نُنْ' },
      { id: 'zay-w3', type: 'word', categoryTitle: 'مد بالألف', text: 'زَرَافَةٌ', targetLetter: 'ز', breakdown: ['زَ', 'رَا', 'فَ', 'ةٌ'], icon: '🦒', explanation: 'زَ - رَا - فَ - تُنْ' },
      { id: 'zay-w4', type: 'word', categoryTitle: 'مقطع ساكن', text: 'مَزْرَعَةٌ', targetLetter: 'ز', breakdown: ['مَزْ', 'رَ', 'عَ', 'ةٌ'], icon: '🚜', explanation: 'مَزْ - رَ - عَ - تُنْ' },
      { id: 'zay-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'جَزَرٌ', targetLetter: 'ز', breakdown: ['جَ', 'زَ', 'رٌ'], icon: '🥕', explanation: 'جَ - زَ - رُنْ' },
    ],
  },
  {
    id: 'seen',
    name: 'سين',
    isolated: 'س',
    transliteration: 'Seen',
    isSun: true, // شمسية
    harakat: [
      { id: 'seen-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'سَ', targetLetter: 'س', explanation: 'سين مفتوحة' },
      { id: 'seen-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'سُ', targetLetter: 'س', explanation: 'سين مضمومة' },
      { id: 'seen-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'سِ', targetLetter: 'س', explanation: 'سين مكسورة' },
    ],
    madd: [
      { id: 'seen-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'سَا', targetLetter: 'س', explanation: 'سين ممدودة بالألف' },
      { id: 'seen-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'سُو', targetLetter: 'س', explanation: 'سين ممدودة بالواو' },
      { id: 'seen-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'سِي', targetLetter: 'س', explanation: 'سين ممدودة بالياء' },
    ],
    tanween: [
      { id: 'seen-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'سًا', targetLetter: 'س', explanation: 'تنوين فتح' },
      { id: 'seen-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'سٌ', targetLetter: 'س', explanation: 'تنوين ضم' },
      { id: 'seen-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'سٍ', targetLetter: 'س', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'seen-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَسْ', targetLetter: 'س', breakdown: ['أَسْ'], explanation: 'همزة مفتوحة + سين ساكنة' },
      { id: 'seen-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'مَسْ', targetLetter: 'س', breakdown: ['مَسْ'], explanation: 'ميم مفتوحة + سين ساكنة' },
      { id: 'seen-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'بَسْ', targetLetter: 'س', breakdown: ['بَسْ'], explanation: 'باء مفتوحة + سين ساكنة' },
      { id: 'seen-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'كَسْ', targetLetter: 'س', breakdown: ['كَسْ'], explanation: 'كاف مفتوحة + سين ساكنة' },
      { id: 'seen-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَسَّ', targetLetter: 'س', breakdown: ['أَسْ', 'سَ'], explanation: 'سين مشددة مفتوحة' },
      { id: 'seen-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَسُّ', targetLetter: 'س', breakdown: ['أَسْ', 'سُ'], explanation: 'سين مشددة مضمومة' },
      { id: 'seen-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَسِّ', targetLetter: 'س', breakdown: ['أَسْ', 'سِ'], explanation: 'سين مشددة مكسورة' },
      { id: 'seen-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'السَّ', targetLetter: 'س', breakdown: ['اسْ', 'سَ'], explanation: 'لام شمسية مدغمة + سين مشددة مفتوحة' },
      { id: 'seen-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'السُّ', targetLetter: 'س', breakdown: ['اسْ', 'سُ'], explanation: 'لام شمسية مدغمة + سين مشددة مضمومة' },
      { id: 'seen-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'السِّ', targetLetter: 'س', breakdown: ['اسْ', 'سِ'], explanation: 'لام شمسية مدغمة + سين مشددة مكسورة' },
    ],
    words: [
      { id: 'seen-w1', type: 'word', categoryTitle: 'حركات قصيرة', text: 'سَمَكَةٌ', targetLetter: 'س', breakdown: ['سَ', 'مَ', 'كَ', 'ةٌ'], icon: '🐟', explanation: 'سَ - مَ - كَ - تُنْ' },
      { id: 'seen-w2', type: 'word', categoryTitle: 'مد بالألف', text: 'سَاعَةٌ', targetLetter: 'س', breakdown: ['سَا', 'عَ', 'ةٌ'], icon: '⏰', explanation: 'سَا - عَ - تُنْ' },
      { id: 'seen-w3', type: 'word', categoryTitle: 'مد بالواو', text: 'سُورٌ', targetLetter: 'س', breakdown: ['سُو', 'رٌ'], icon: '🧱', explanation: 'سُو - رُنْ' },
      { id: 'seen-w4', type: 'word', categoryTitle: 'مد بالياء', text: 'سَرِيرٌ', targetLetter: 'س', breakdown: ['سَ', 'رِي', 'رٌ'], icon: '🛏️', explanation: 'سَ - رِي - رُنْ' },
      { id: 'seen-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'شَمْسٌ', targetLetter: 'س', breakdown: ['شَمْ', 'سٌ'], icon: '☀️', explanation: 'شَمْ - سُنْ' },
    ],
  },
  {
    id: 'sheen',
    name: 'شين',
    isolated: 'ش',
    transliteration: 'Sheen',
    isSun: true, // شمسية
    harakat: [
      { id: 'sheen-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'شَ', targetLetter: 'ش', explanation: 'شين مفتوحة' },
      { id: 'sheen-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'شُ', targetLetter: 'ش', explanation: 'شين مضمومة' },
      { id: 'sheen-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'شِ', targetLetter: 'ش', explanation: 'شين مكسورة' },
    ],
    madd: [
      { id: 'sheen-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'شَا', targetLetter: 'ش', explanation: 'شين ممدودة بالألف' },
      { id: 'sheen-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'شُو', targetLetter: 'ش', explanation: 'شين ممدودة بالواو' },
      { id: 'sheen-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'شِي', targetLetter: 'ش', explanation: 'شين ممدودة بالياء' },
    ],
    tanween: [
      { id: 'sheen-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'شًا', targetLetter: 'ش', explanation: 'تنوين فتح' },
      { id: 'sheen-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'شٌ', targetLetter: 'ش', explanation: 'تنوين ضم' },
      { id: 'sheen-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'شٍ', targetLetter: 'ش', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'sheen-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَشْ', targetLetter: 'ش', breakdown: ['أَشْ'], explanation: 'همزة مفتوحة + شين ساكنة' },
      { id: 'sheen-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'مَشْ', targetLetter: 'ش', breakdown: ['مَشْ'], explanation: 'ميم مفتوحة + شين ساكنة' },
      { id: 'sheen-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'رَشْ', targetLetter: 'ش', breakdown: ['رَشْ'], explanation: 'راء مفتوحة + شين ساكنة' },
      { id: 'sheen-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَشَّ', targetLetter: 'ش', breakdown: ['أَشْ', 'شَ'], explanation: 'شين مشددة مفتوحة' },
      { id: 'sheen-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَشُّ', targetLetter: 'ش', breakdown: ['أَشْ', 'شُ'], explanation: 'شين مشددة مضمومة' },
      { id: 'sheen-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَشِّ', targetLetter: 'ش', breakdown: ['أَشْ', 'شِ'], explanation: 'شين مشددة مكسورة' },
      { id: 'sheen-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'الشَّ', targetLetter: 'ش', breakdown: ['اشْ', 'شَ'], explanation: 'لام شمسية مدغمة + شين مشددة مفتوحة' },
      { id: 'sheen-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'الشُّ', targetLetter: 'ش', breakdown: ['اشْ', 'شُ'], explanation: 'لام شمسية مدغمة + شين مشددة مضمومة' },
      { id: 'sheen-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'الشِّ', targetLetter: 'ش', breakdown: ['اشْ', 'شِ'], explanation: 'لام شمسية مدغمة + شين مشددة مكسورة' },
    ],
    words: [
      { id: 'sheen-w1', type: 'word', categoryTitle: 'مقطع ساكن', text: 'شَمْسٌ', targetLetter: 'ش', breakdown: ['شَمْ', 'سٌ'], icon: '☀️', explanation: 'شَمْ - سُنْ' },
      { id: 'sheen-w2', type: 'word', categoryTitle: 'حركات قصيرة', text: 'شَجَرَةٌ', targetLetter: 'ش', breakdown: ['شَ', 'جَ', 'رَ', 'ةٌ'], icon: '🌳', explanation: 'شَ - جَ - رَ - تُنْ' },
      { id: 'sheen-w3', type: 'word', categoryTitle: 'مد بالألف', text: 'شَارِعٌ', targetLetter: 'ش', breakdown: ['شَا', 'رِ', 'عٌ'], icon: '🛣️', explanation: 'شَا - رِ - عُنْ' },
      { id: 'sheen-w4', type: 'word', categoryTitle: 'مد بالألف', text: 'شِرَاعٌ', targetLetter: 'ش', breakdown: ['شِ', 'رَا', 'عٌ'], icon: '⛵', explanation: 'شِ - رَا - عُنْ' },
      { id: 'sheen-w5', type: 'word', categoryTitle: 'مد بالياء', text: 'نَشِيطٌ', targetLetter: 'ش', breakdown: ['نَ', 'شِي', 'طٌ'], icon: '🏃', explanation: 'نَ - شِي - طُنْ' },
    ],
  },
  {
    id: 'saad',
    name: 'صاد',
    isolated: 'ص',
    transliteration: 'Saad',
    isSun: true, // شمسية
    harakat: [
      { id: 'saad-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'صَ', targetLetter: 'ص', explanation: 'صاد مفتوحة' },
      { id: 'saad-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'صُ', targetLetter: 'ص', explanation: 'صاد مضمومة' },
      { id: 'saad-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'صِ', targetLetter: 'ص', explanation: 'صاد مكسورة' },
    ],
    madd: [
      { id: 'saad-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'صَا', targetLetter: 'ص', explanation: 'صاد ممدودة بالألف' },
      { id: 'saad-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'صُو', targetLetter: 'ص', explanation: 'صاد ممدودة بالواو' },
      { id: 'saad-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'صِي', targetLetter: 'ص', explanation: 'صاد ممدودة بالياء' },
    ],
    tanween: [
      { id: 'saad-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'صًا', targetLetter: 'ص', explanation: 'تنوين فتح' },
      { id: 'saad-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'صٌ', targetLetter: 'ص', explanation: 'تنوين ضم' },
      { id: 'saad-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'صٍ', targetLetter: 'ص', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'saad-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَصْ', targetLetter: 'ص', breakdown: ['أَصْ'], explanation: 'همزة مفتوحة + صاد ساكنة' },
      { id: 'saad-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'فَصْ', targetLetter: 'ص', breakdown: ['فَصْ'], explanation: 'فاء مفتوحة + صاد ساكنة' },
      { id: 'saad-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'قَصْ', targetLetter: 'ص', breakdown: ['قَصْ'], explanation: 'قاف مفتوحة + صاد ساكنة' },
      { id: 'saad-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَصَّ', targetLetter: 'ص', breakdown: ['أَصْ', 'صَ'], explanation: 'صاد مشددة مفتوحة' },
      { id: 'saad-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَصُّ', targetLetter: 'ص', breakdown: ['أَصْ', 'صُ'], explanation: 'صاد مشددة مضمومة' },
      { id: 'saad-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَصِّ', targetLetter: 'ص', breakdown: ['أَصْ', 'صِ'], explanation: 'صاد مشددة مكسورة' },
      { id: 'saad-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'الصَّ', targetLetter: 'ص', breakdown: ['اصْ', 'صَ'], explanation: 'لام شمسية مدغمة + صاد مشددة مفتوحة' },
      { id: 'saad-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'الصُّ', targetLetter: 'ص', breakdown: ['اصْ', 'صُ'], explanation: 'لام شمسية مدغمة + صاد مشددة مضمومة' },
      { id: 'saad-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'الصِّ', targetLetter: 'ص', breakdown: ['اصْ', 'صِ'], explanation: 'لام شمسية مدغمة + صاد مشددة مكسورة' },
    ],
    words: [
      { id: 'saad-w1', type: 'word', categoryTitle: 'مقطع ساكن', text: 'صَقْرٌ', targetLetter: 'ص', breakdown: ['صَقْ', 'رٌ'], icon: '🦅', explanation: 'صَقْ - رُنْ' },
      { id: 'saad-w2', type: 'word', categoryTitle: 'مد بالواو', text: 'صَابُونٌ', targetLetter: 'ص', breakdown: ['صَا', 'بُو', 'نٌ'], icon: '🧼', explanation: 'صَا - بُو - نُنْ' },
      { id: 'saad-w3', type: 'word', categoryTitle: 'مد بالواو', text: 'صُورَةٌ', targetLetter: 'ص', breakdown: ['صُو', 'رَ', 'ةٌ'], icon: '🖼️', explanation: 'صُو - رَ - تُنْ' },
      { id: 'saad-w4', type: 'word', categoryTitle: 'مد بالياء', text: 'عَصِيرٌ', targetLetter: 'ص', breakdown: ['عَ', 'صِي', 'رٌ'], icon: '🧃', explanation: 'عَ - صِي - رُنْ' },
      { id: 'saad-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'فَصْلٌ', targetLetter: 'ص', breakdown: ['فَصْ', 'لٌ'], icon: '🏫', explanation: 'فَصْ - لُنْ' },
    ],
  },
  {
    id: 'daad',
    name: 'ضاد',
    isolated: 'ض',
    transliteration: 'Daad',
    isSun: true, // شمسية
    harakat: [
      { id: 'daad-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'ضَ', targetLetter: 'ض', explanation: 'ضاد مفتوحة' },
      { id: 'daad-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'ضُ', targetLetter: 'ض', explanation: 'ضاد مضمومة' },
      { id: 'daad-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'ضِ', targetLetter: 'ض', explanation: 'ضاد مكسورة' },
    ],
    madd: [
      { id: 'daad-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'ضَا', targetLetter: 'ض', explanation: 'ضاد ممدودة بالألف' },
      { id: 'daad-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'ضُو', targetLetter: 'ض', explanation: 'ضاد ممدودة بالواو' },
      { id: 'daad-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'ضِي', targetLetter: 'ض', explanation: 'ضاد ممدودة بالياء' },
    ],
    tanween: [
      { id: 'daad-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'ضًا', targetLetter: 'ض', explanation: 'تنوين فتح' },
      { id: 'daad-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'ضٌ', targetLetter: 'ض', explanation: 'تنوين ضم' },
      { id: 'daad-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'ضٍ', targetLetter: 'ض', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'daad-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَضْ', targetLetter: 'ض', breakdown: ['أَضْ'], explanation: 'همزة مفتوحة + ضاد ساكنة' },
      { id: 'daad-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'بَعْضْ', targetLetter: 'ض', breakdown: ['بَعْضْ'], explanation: 'عين مفتوحة + ضاد ساكنة' },
      { id: 'daad-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'حَوْضْ', targetLetter: 'ض', breakdown: ['حَوْضْ'], explanation: 'واو ساكنة + ضاد' },
      { id: 'daad-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَضَّ', targetLetter: 'ض', breakdown: ['أَضْ', 'ضَ'], explanation: 'ضاد مشددة مفتوحة' },
      { id: 'daad-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَضُّ', targetLetter: 'ض', breakdown: ['أَضْ', 'ضُ'], explanation: 'ضاد مشددة مضمومة' },
      { id: 'daad-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَضِّ', targetLetter: 'ض', breakdown: ['أَضْ', 'ضِ'], explanation: 'ضاد مشددة مكسورة' },
      { id: 'daad-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'الضَّ', targetLetter: 'ض', breakdown: ['اضْ', 'ضَ'], explanation: 'لام شمسية مدغمة + ضاد مشددة مفتوحة' },
      { id: 'daad-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'الضُّ', targetLetter: 'ض', breakdown: ['اضْ', 'ضُ'], explanation: 'لام شمسية مدغمة + ضاد مشددة مضمومة' },
      { id: 'daad-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'الضِّ', targetLetter: 'ض', breakdown: ['اضْ', 'ضِ'], explanation: 'لام شمسية مدغمة + ضاد مشددة مكسورة' },
    ],
    words: [
      { id: 'daad-w1', type: 'word', categoryTitle: 'حركات قصيرة', text: 'ضِفْدَعٌ', targetLetter: 'ض', breakdown: ['ضِفْ', 'دَ', 'عٌ'], icon: '🐸', explanation: 'ضِفْ - دَ - عُنْ' },
      { id: 'daad-w2', type: 'word', categoryTitle: 'مقطع ساكن', text: 'ضَوْءٌ', targetLetter: 'ض', breakdown: ['ضَوْ', 'ءٌ'], icon: '💡', explanation: 'ضَوْ - ءُنْ' },
      { id: 'daad-w3', type: 'word', categoryTitle: 'مقطع ساكن', text: 'ضِرْسٌ', targetLetter: 'ض', breakdown: ['ضِرْ', 'سٌ'], icon: '🦷', explanation: 'ضِرْ - سُنْ' },
      { id: 'daad-w4', type: 'word', categoryTitle: 'مد بالألف', text: 'ضَابِطٌ', targetLetter: 'ض', breakdown: ['ضَا', 'بِ', 'طٌ'], icon: '👮', explanation: 'ضَا - بِ - طُنْ' },
      { id: 'daad-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'حَوْضٌ', targetLetter: 'ض', breakdown: ['حَوْ', 'ضٌ'], icon: '🛁', explanation: 'حَوْ - ضُنْ' },
    ],
  },
  {
    id: 'taa2',
    name: 'طاء',
    isolated: 'ط',
    transliteration: 'Taa (Emphatic)',
    isSun: true, // شمسية
    harakat: [
      { id: 'taa2-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'طَ', targetLetter: 'ط', explanation: 'طاء مفتوحة' },
      { id: 'taa2-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'طُ', targetLetter: 'ط', explanation: 'طاء مضمومة' },
      { id: 'taa2-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'طِ', targetLetter: 'ط', explanation: 'طاء مكسورة' },
    ],
    madd: [
      { id: 'taa2-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'طَا', targetLetter: 'ط', explanation: 'طاء ممدودة بالألف' },
      { id: 'taa2-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'طُو', targetLetter: 'ط', explanation: 'طاء ممدودة بالواو' },
      { id: 'taa2-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'طِي', targetLetter: 'ط', explanation: 'طاء ممدودة بالياء' },
    ],
    tanween: [
      { id: 'taa2-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'طًا', targetLetter: 'ط', explanation: 'تنوين فتح' },
      { id: 'taa2-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'طٌ', targetLetter: 'ط', explanation: 'تنوين ضم' },
      { id: 'taa2-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'طٍ', targetLetter: 'ط', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'taa2-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَطْ', targetLetter: 'ط', breakdown: ['أَطْ'], explanation: 'همزة مفتوحة + طاء ساكنة' },
      { id: 'taa2-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'بَطْ', targetLetter: 'ط', breakdown: ['بَطْ'], explanation: 'باء مفتوحة + طاء ساكنة' },
      { id: 'taa2-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'قَطْ', targetLetter: 'ط', breakdown: ['قَطْ'], explanation: 'قاف مفتوحة + طاء ساكنة' },
      { id: 'taa2-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَطَّ', targetLetter: 'ط', breakdown: ['أَطْ', 'طَ'], explanation: 'طاء مشددة مفتوحة' },
      { id: 'taa2-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَطُّ', targetLetter: 'ط', breakdown: ['أَطْ', 'طُ'], explanation: 'طاء مشددة مضمومة' },
      { id: 'taa2-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَطِّ', targetLetter: 'ط', breakdown: ['أَطْ', 'طِ'], explanation: 'طاء مشددة مكسورة' },
      { id: 'taa2-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'الطَّ', targetLetter: 'ط', breakdown: ['اطْ', 'طَ'], explanation: 'لام شمسية مدغمة + طاء مشددة مفتوحة' },
      { id: 'taa2-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'الطُّ', targetLetter: 'ط', breakdown: ['اطْ', 'طُ'], explanation: 'لام شمسية مدغمة + طاء مشددة مضمومة' },
      { id: 'taa2-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'الطِّ', targetLetter: 'ط', breakdown: ['اطْ', 'طِ'], explanation: 'لام شمسية مدغمة + طاء مشددة مكسورة' },
    ],
    words: [
      { id: 'taa2-w1', type: 'word', categoryTitle: 'مد بالياء', text: 'طَبِيبٌ', targetLetter: 'ط', breakdown: ['طَ', 'بِي', 'بٌ'], icon: '🩺', explanation: 'طَ - بِي - بُنْ' },
      { id: 'taa2-w2', type: 'word', categoryTitle: 'مد بالألف', text: 'طَائِرَةٌ', targetLetter: 'ط', breakdown: ['طَا', 'ئِ', 'رَ', 'ةٌ'], icon: '✈️', explanation: 'طَا - ئِ - رَ - تُنْ' },
      { id: 'taa2-w3', type: 'word', categoryTitle: 'حركات قصيرة', text: 'طَبَقٌ', targetLetter: 'ط', breakdown: ['طَ', 'بَ', 'قٌ'], icon: '🍽️', explanation: 'طَ - بَ - قُنْ' },
      { id: 'taa2-w4', type: 'word', categoryTitle: 'مقطع ساكن', text: 'مَطَرٌ', targetLetter: 'ط', breakdown: ['مَ', 'طَ', 'رٌ'], icon: '🌧️', explanation: 'مَ - طَ - رُنْ' },
      { id: 'taa2-w5', type: 'word', categoryTitle: 'مد بالياء', text: 'طِينٌ', targetLetter: 'ط', breakdown: ['طِي', 'نٌ'], icon: '🪴', explanation: 'طِي - نُنْ' },
    ],
  },
  {
    id: 'zaa',
    name: 'ظاء',
    isolated: 'ظ',
    transliteration: 'Zaa',
    isSun: true, // شمسية
    harakat: [
      { id: 'zaa-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'ظَ', targetLetter: 'ظ', explanation: 'ظاء مفتوحة' },
      { id: 'zaa-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'ظُ', targetLetter: 'ظ', explanation: 'ظاء مضمومة' },
      { id: 'zaa-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'ظِ', targetLetter: 'ظ', explanation: 'ظاء مكسورة' },
    ],
    madd: [
      { id: 'zaa-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'ظَا', targetLetter: 'ظ', explanation: 'ظاء ممدودة بالألف' },
      { id: 'zaa-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'ظُو', targetLetter: 'ظ', explanation: 'ظاء ممدودة بالواو' },
      { id: 'zaa-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'ظِي', targetLetter: 'ظ', explanation: 'ظاء ممدودة بالياء' },
    ],
    tanween: [
      { id: 'zaa-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'ظًا', targetLetter: 'ظ', explanation: 'تنوين فتح' },
      { id: 'zaa-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'ظٌ', targetLetter: 'ظ', explanation: 'تنوين ضم' },
      { id: 'zaa-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'ظٍ', targetLetter: 'ظ', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'zaa-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَظْ', targetLetter: 'ظ', breakdown: ['أَظْ'], explanation: 'همزة مفتوحة + ظاء ساكنة' },
      { id: 'zaa-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'عَظْ', targetLetter: 'ظ', breakdown: ['عَظْ'], explanation: 'عين مفتوحة + ظاء ساكنة' },
      { id: 'zaa-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'حَظْ', targetLetter: 'ظ', breakdown: ['حَظْ'], explanation: 'حاء مفتوحة + ظاء ساكنة' },
      { id: 'zaa-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَظَّ', targetLetter: 'ظ', breakdown: ['أَظْ', 'ظَ'], explanation: 'ظاء مشددة مفتوحة' },
      { id: 'zaa-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَظُّ', targetLetter: 'ظ', breakdown: ['أَظْ', 'ظُ'], explanation: 'ظاء مشددة مضمومة' },
      { id: 'zaa-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَظِّ', targetLetter: 'ظ', breakdown: ['أَظْ', 'ظِ'], explanation: 'ظاء مشددة مكسورة' },
      { id: 'zaa-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'الظَّ', targetLetter: 'ظ', breakdown: ['اظْ', 'ظَ'], explanation: 'لام شمسية مدغمة + ظاء مشددة مفتوحة' },
      { id: 'zaa-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'الظُّ', targetLetter: 'ظ', breakdown: ['اظْ', 'ظُ'], explanation: 'لام شمسية مدغمة + ظاء مشددة مضمومة' },
      { id: 'zaa-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'الظِّ', targetLetter: 'ظ', breakdown: ['اظْ', 'ظِ'], explanation: 'لام شمسية مدغمة + ظاء مشددة مكسورة' },
    ],
    words: [
      { id: 'zaa-w1', type: 'word', categoryTitle: 'مقطع ساكن', text: 'ظَرْفٌ', targetLetter: 'ظ', breakdown: ['ظَرْ', 'فٌ'], icon: '✉️', explanation: 'ظَرْ - فُنْ' },
      { id: 'zaa-w2', type: 'word', categoryTitle: 'مقطع ساكن', text: 'ظُفْرٌ', targetLetter: 'ظ', breakdown: ['ظُفْ', 'رٌ'], icon: '💅', explanation: 'ظُفْ - رُنْ' },
      { id: 'zaa-w3', type: 'word', categoryTitle: 'مقطع ساكن', text: 'ظِلٌّ', targetLetter: 'ظ', breakdown: ['ظِلْ', 'لٌ'], icon: '👤', explanation: 'ظِلْ - لُنْ' },
      { id: 'zaa-w4', type: 'word', categoryTitle: 'مد بالياء', text: 'نَظِيفٌ', targetLetter: 'ظ', breakdown: ['نَ', 'ظِي', 'فٌ'], icon: '✨', explanation: 'نَ - ظِي - فُنْ' },
      { id: 'zaa-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'عَظْمٌ', targetLetter: 'ظ', breakdown: ['عَظْ', 'مٌ'], icon: '🦴', explanation: 'عَظْ - مُنْ' },
    ],
  },
  {
    id: 'ayn',
    name: 'عين',
    isolated: 'ع',
    transliteration: 'Ayn',
    isSun: false, // قمرية
    harakat: [
      { id: 'ayn-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'عَ', targetLetter: 'ع', explanation: 'عين مفتوحة' },
      { id: 'ayn-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'عُ', targetLetter: 'ع', explanation: 'عين مضمومة' },
      { id: 'ayn-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'عِ', targetLetter: 'ع', explanation: 'عين مكسورة' },
    ],
    madd: [
      { id: 'ayn-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'عَا', targetLetter: 'ع', explanation: 'عين ممدودة بالألف' },
      { id: 'ayn-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'عُو', targetLetter: 'ع', explanation: 'عين ممدودة بالواو' },
      { id: 'ayn-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'عِي', targetLetter: 'ع', explanation: 'عين ممدودة بالياء' },
    ],
    tanween: [
      { id: 'ayn-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'عًا', targetLetter: 'ع', explanation: 'تنوين فتح' },
      { id: 'ayn-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'عٌ', targetLetter: 'ع', explanation: 'تنوين ضم' },
      { id: 'ayn-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'عٍ', targetLetter: 'ع', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'ayn-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَعْ', targetLetter: 'ع', breakdown: ['أَعْ'], explanation: 'همزة مفتوحة + عين ساكنة' },
      { id: 'ayn-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'بَعْ', targetLetter: 'ع', breakdown: ['بَعْ'], explanation: 'باء مفتوحة + عين ساكنة' },
      { id: 'ayn-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'مَعْ', targetLetter: 'ع', breakdown: ['مَعْ'], explanation: 'ميم مفتوحة + عين ساكنة' },
      { id: 'ayn-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'دَعْ', targetLetter: 'ع', breakdown: ['دَعْ'], explanation: 'دال مفتوحة + عين ساكنة' },
      { id: 'ayn-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَعَّ', targetLetter: 'ع', breakdown: ['أَعْ', 'عَ'], explanation: 'عين مشددة مفتوحة' },
      { id: 'ayn-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَعُّ', targetLetter: 'ع', breakdown: ['أَعْ', 'عُ'], explanation: 'عين مشددة مضمومة' },
      { id: 'ayn-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَعِّ', targetLetter: 'ع', breakdown: ['أَعْ', 'عِ'], explanation: 'عين مشددة مكسورة' },
      { id: 'ayn-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْعَ', targetLetter: 'ع', breakdown: ['الْ', 'عَ'], explanation: 'لام قمرية مظهَرة + عين مفتوحة' },
      { id: 'ayn-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْعُ', targetLetter: 'ع', breakdown: ['الْ', 'عُ'], explanation: 'لام قمرية مظهَرة + عين مضمومة' },
      { id: 'ayn-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْعِ', targetLetter: 'ع', breakdown: ['الْ', 'عِ'], explanation: 'لام قمرية مظهَرة + عين مكسورة' },
    ],
    words: [
      { id: 'ayn-w1', type: 'word', categoryTitle: 'مقطع ساكن', text: 'عَيْنٌ', targetLetter: 'ع', breakdown: ['عَيْ', 'نٌ'], icon: '👁️', explanation: 'عَيْ - نُنْ' },
      { id: 'ayn-w2', type: 'word', categoryTitle: 'حركات قصيرة', text: 'عِنَبٌ', targetLetter: 'ع', breakdown: ['عِ', 'نَ', 'بٌ'], icon: '🍇', explanation: 'عِ - نَ - بُنْ' },
      { id: 'ayn-w3', type: 'word', categoryTitle: 'مقطع ساكن ومد', text: 'عُصْفُورٌ', targetLetter: 'ع', breakdown: ['عُصْ', 'فُو', 'رٌ'], icon: '🐦', explanation: 'عُصْ - فُو - رُنْ' },
      { id: 'ayn-w4', type: 'word', categoryTitle: 'مد بالألف', text: 'شَارِعٌ', targetLetter: 'ع', breakdown: ['شَا', 'رِ', 'عٌ'], icon: '🛣️', explanation: 'شَا - رِ - عُنْ' },
      { id: 'ayn-w5', type: 'word', categoryTitle: 'مد بالواو', text: 'شُمُوعٌ', targetLetter: 'ع', breakdown: ['شُ', 'مُو', 'عٌ'], icon: '🕯️', explanation: 'شُ - مُو - عُنْ' },
    ],
  },
  {
    id: 'ghayn',
    name: 'غين',
    isolated: 'غ',
    transliteration: 'Ghayn',
    isSun: false, // قمرية
    harakat: [
      { id: 'ghayn-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'غَ', targetLetter: 'غ', explanation: 'غين مفتوحة' },
      { id: 'ghayn-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'غُ', targetLetter: 'غ', explanation: 'غين مضمومة' },
      { id: 'ghayn-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'غِ', targetLetter: 'غ', explanation: 'غين مكسورة' },
    ],
    madd: [
      { id: 'ghayn-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'غَا', targetLetter: 'غ', explanation: 'غين ممدودة بالألف' },
      { id: 'ghayn-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'غُو', targetLetter: 'غ', explanation: 'غين ممدودة بالواو' },
      { id: 'ghayn-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'غِي', targetLetter: 'غ', explanation: 'غين ممدودة بالياء' },
    ],
    tanween: [
      { id: 'ghayn-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'غًا', targetLetter: 'غ', explanation: 'تنوين فتح' },
      { id: 'ghayn-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'غٌ', targetLetter: 'غ', explanation: 'تنوين ضم' },
      { id: 'ghayn-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'غٍ', targetLetter: 'غ', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'ghayn-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَغْ', targetLetter: 'غ', breakdown: ['أَغْ'], explanation: 'همزة مفتوحة + غين ساكنة' },
      { id: 'ghayn-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'مَغْ', targetLetter: 'غ', breakdown: ['مَغْ'], explanation: 'ميم مفتوحة + غين ساكنة' },
      { id: 'ghayn-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'بَغْ', targetLetter: 'غ', breakdown: ['بَغْ'], explanation: 'باء مفتوحة + غين ساكنة' },
      { id: 'ghayn-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَغَّ', targetLetter: 'غ', breakdown: ['أَغْ', 'غَ'], explanation: 'غين مشددة مفتوحة' },
      { id: 'ghayn-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَغُّ', targetLetter: 'غ', breakdown: ['أَغْ', 'غُ'], explanation: 'غين مشددة مضمومة' },
      { id: 'ghayn-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَغِّ', targetLetter: 'غ', breakdown: ['أَغْ', 'غِ'], explanation: 'غين مشددة مكسورة' },
      { id: 'ghayn-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْغَ', targetLetter: 'غ', breakdown: ['الْ', 'غَ'], explanation: 'لام قمرية مظهَرة + غين مفتوحة' },
      { id: 'ghayn-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْغُ', targetLetter: 'غ', breakdown: ['الْ', 'غُ'], explanation: 'لام قمرية مظهَرة + غين مضمومة' },
      { id: 'ghayn-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْغِ', targetLetter: 'غ', breakdown: ['الْ', 'غِ'], explanation: 'لام قمرية مظهَرة + غين مكسورة' },
    ],
    words: [
      { id: 'ghayn-w1', type: 'word', categoryTitle: 'حركات قصيرة', text: 'غَزَالٌ', targetLetter: 'غ', breakdown: ['غَ', 'زَا', 'لٌ'], icon: '🦌', explanation: 'غَ - زَا - لُنْ' },
      { id: 'ghayn-w2', type: 'word', categoryTitle: 'مد بالألف', text: 'غَابَةٌ', targetLetter: 'غ', breakdown: ['غَا', 'بَ', 'ةٌ'], icon: '🌲', explanation: 'غَا - بَ - تُنْ' },
      { id: 'ghayn-w3', type: 'word', categoryTitle: 'مقطع ساكن', text: 'غَيْمَةٌ', targetLetter: 'غ', breakdown: ['غَيْ', 'مَ', 'ةٌ'], icon: '☁️', explanation: 'غَيْ - مَ - تُنْ' },
      { id: 'ghayn-w4', type: 'word', categoryTitle: 'حركات قصيرة', text: 'غُرَابٌ', targetLetter: 'غ', breakdown: ['غُ', 'رَا', 'بٌ'], icon: '🦅', explanation: 'غُ - رَا - بُنْ' },
      { id: 'ghayn-w5', type: 'word', categoryTitle: 'مد بالياء', text: 'صَغِيرٌ', targetLetter: 'غ', breakdown: ['صَ', 'غِي', 'رٌ'], icon: '🐣', explanation: 'صَ - غِي - رُنْ' },
    ],
  },
  {
    id: 'faa',
    name: 'فاء',
    isolated: 'ف',
    transliteration: 'Faa',
    isSun: false, // قمرية
    harakat: [
      { id: 'faa-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'فَ', targetLetter: 'ف', explanation: 'فاء مفتوحة' },
      { id: 'faa-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'فُ', targetLetter: 'ف', explanation: 'فاء مضمومة' },
      { id: 'faa-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'فِ', targetLetter: 'ف', explanation: 'فاء مكسورة' },
    ],
    madd: [
      { id: 'faa-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'فَا', targetLetter: 'ف', explanation: 'فاء ممدودة بالألف' },
      { id: 'faa-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'فُو', targetLetter: 'ف', explanation: 'فاء ممدودة بالواو' },
      { id: 'faa-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'فِي', targetLetter: 'ف', explanation: 'فاء ممدودة بالياء' },
    ],
    tanween: [
      { id: 'faa-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'فًا', targetLetter: 'ف', explanation: 'تنوين فتح' },
      { id: 'faa-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'فٌ', targetLetter: 'ف', explanation: 'تنوين ضم' },
      { id: 'faa-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'فٍ', targetLetter: 'ف', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'faa-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَفْ', targetLetter: 'ف', breakdown: ['أَفْ'], explanation: 'همزة مفتوحة + فاء ساكنة' },
      { id: 'faa-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'طِفْ', targetLetter: 'ف', breakdown: ['طِفْ'], explanation: 'طاء مكسورة + فاء ساكنة' },
      { id: 'faa-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'كَفْ', targetLetter: 'ف', breakdown: ['كَفْ'], explanation: 'كاف مفتوحة + فاء ساكنة' },
      { id: 'faa-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'فَمْ', targetLetter: 'ف', breakdown: ['فَمْ'], explanation: 'فاء مفتوحة + ميم ساكنة' },
      { id: 'faa-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَفَّ', targetLetter: 'ف', breakdown: ['أَفْ', 'فَ'], explanation: 'فاء مشددة مفتوحة' },
      { id: 'faa-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَفُّ', targetLetter: 'ف', breakdown: ['أَفْ', 'فُ'], explanation: 'فاء مشددة مضمومة' },
      { id: 'faa-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَفِّ', targetLetter: 'ف', breakdown: ['أَفْ', 'فِ'], explanation: 'فاء مشددة مكسورة' },
      { id: 'faa-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'كَفَّ', targetLetter: 'ف', breakdown: ['كَفْ', 'فَ'], explanation: 'كاف مفتوحة + فاء مشددة' },
      { id: 'faa-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْفَ', targetLetter: 'ف', breakdown: ['الْ', 'فَ'], explanation: 'لام قمرية مظهَرة + فاء مفتوحة' },
      { id: 'faa-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْفُ', targetLetter: 'ف', breakdown: ['الْ', 'فُ'], explanation: 'لام قمرية مظهَرة + فاء مضمومة' },
      { id: 'faa-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْفِ', targetLetter: 'ف', breakdown: ['الْ', 'فِ'], explanation: 'لام قمرية مظهَرة + فاء مكسورة' },
    ],
    words: [
      { id: 'faa-w1', type: 'word', categoryTitle: 'مد بالياء', text: 'فِيلٌ', targetLetter: 'ف', breakdown: ['فِي', 'لٌ'], icon: '🐘', explanation: 'فِي - لُنْ' },
      { id: 'faa-w2', type: 'word', categoryTitle: 'حركات قصيرة', text: 'فَرَاشَةٌ', targetLetter: 'ف', breakdown: ['فَ', 'رَا', 'شَ', 'ةٌ'], icon: '🦋', explanation: 'فَ - رَا - شَ - تُنْ' },
      { id: 'faa-w3', type: 'word', categoryTitle: 'مقطع ساكن', text: 'فَمٌ', targetLetter: 'ف', breakdown: ['فَ', 'مٌ'], icon: '👄', explanation: 'فَ - مُنْ' },
      { id: 'faa-w4', type: 'word', categoryTitle: 'حرف مشدد ومد', text: 'تُفَّاحٌ', targetLetter: 'ف', breakdown: ['تُفْ', 'فَا', 'حٌ'], icon: '🍎', explanation: 'تُفْ - فَا - حُنْ' },
      { id: 'faa-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'خَرُوفٌ', targetLetter: 'ف', breakdown: ['خَ', 'رُو', 'فٌ'], icon: '🐑', explanation: 'خَ - رُو - فُنْ' },
    ],
  },
  {
    id: 'qaaf',
    name: 'قاف',
    isolated: 'ق',
    transliteration: 'Qaaf',
    isSun: false, // قمرية
    harakat: [
      { id: 'qaaf-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'قَ', targetLetter: 'ق', explanation: 'قاف مفتوحة' },
      { id: 'qaaf-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'قُ', targetLetter: 'ق', explanation: 'قاف مضمومة' },
      { id: 'qaaf-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'قِ', targetLetter: 'ق', explanation: 'قاف مكسورة' },
    ],
    madd: [
      { id: 'qaaf-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'قَا', targetLetter: 'ق', explanation: 'قاف ممدودة بالألف' },
      { id: 'qaaf-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'قُو', targetLetter: 'ق', explanation: 'قاف ممدودة بالواو' },
      { id: 'qaaf-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'قِي', targetLetter: 'ق', explanation: 'قاف ممدودة بالياء' },
    ],
    tanween: [
      { id: 'qaaf-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'قًا', targetLetter: 'ق', explanation: 'تنوين فتح' },
      { id: 'qaaf-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'قٌ', targetLetter: 'ق', explanation: 'تنوين ضم' },
      { id: 'qaaf-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'قٍ', targetLetter: 'ق', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'qaaf-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَقْ', targetLetter: 'ق', breakdown: ['أَقْ'], explanation: 'همزة مفتوحة + قاف ساكنة' },
      { id: 'qaaf-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'صَقْ', targetLetter: 'ق', breakdown: ['صَقْ'], explanation: 'صاد مفتوحة + قاف ساكنة' },
      { id: 'qaaf-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'قَلْ', targetLetter: 'ق', breakdown: ['قَلْ'], explanation: 'قاف مفتوحة + لام ساكنة' },
      { id: 'qaaf-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَقَّ', targetLetter: 'ق', breakdown: ['أَقْ', 'قَ'], explanation: 'قاف مشددة مفتوحة' },
      { id: 'qaaf-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَقُّ', targetLetter: 'ق', breakdown: ['أَقْ', 'قُ'], explanation: 'قاف مشددة مضمومة' },
      { id: 'qaaf-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَقِّ', targetLetter: 'ق', breakdown: ['أَقْ', 'قِ'], explanation: 'قاف مشددة مكسورة' },
      { id: 'qaaf-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'حَقَّ', targetLetter: 'ق', breakdown: ['حَقْ', 'قَ'], explanation: 'حاء مفتوحة + قاف مشددة' },
      { id: 'qaaf-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْقَ', targetLetter: 'ق', breakdown: ['الْ', 'قَ'], explanation: 'لام قمرية مظهَرة + قاف مفتوحة' },
      { id: 'qaaf-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْقُ', targetLetter: 'ق', breakdown: ['الْ', 'قُ'], explanation: 'لام قمرية مظهَرة + قاف مضمومة' },
      { id: 'qaaf-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْقِ', targetLetter: 'ق', breakdown: ['الْ', 'قِ'], explanation: 'لام قمرية مظهَرة + قاف مكسورة' },
    ],
    words: [
      { id: 'qaaf-w1', type: 'word', categoryTitle: 'حركات قصيرة', text: 'قَلَمٌ', targetLetter: 'ق', breakdown: ['قَ', 'لَ', 'مٌ'], icon: '✏️', explanation: 'قَ - لَ - مُنْ' },
      { id: 'qaaf-w2', type: 'word', categoryTitle: 'حركات قصيرة', text: 'قَمَرٌ', targetLetter: 'ق', breakdown: ['قَ', 'مَ', 'رٌ'], icon: '🌙', explanation: 'قَ - مَ - رُنْ' },
      { id: 'qaaf-w3', type: 'word', categoryTitle: 'مقطع ساكن', text: 'قِطٌّ', targetLetter: 'ق', breakdown: ['قِطْ', 'طٌ'], icon: '🐱', explanation: 'قِطْ - طُنْ' },
      { id: 'qaaf-w4', type: 'word', categoryTitle: 'مد بالألف', text: 'قَارِبٌ', targetLetter: 'ق', breakdown: ['قَا', 'رِ', 'بٌ'], icon: '⛵', explanation: 'قَا - رِ - بُنْ' },
      { id: 'qaaf-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'صَقْرٌ', targetLetter: 'ق', breakdown: ['صَقْ', 'رٌ'], icon: '🦅', explanation: 'صَقْ - رُنْ' },
    ],
  },
  {
    id: 'kaaf',
    name: 'كاف',
    isolated: 'ك',
    transliteration: 'Kaaf',
    isSun: false, // قمرية
    harakat: [
      { id: 'kaaf-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'كَ', targetLetter: 'ك', explanation: 'كاف مفتوحة' },
      { id: 'kaaf-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'كُ', targetLetter: 'ك', explanation: 'كاف مضمومة' },
      { id: 'kaaf-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'كِ', targetLetter: 'ك', explanation: 'كاف مكسورة' },
    ],
    madd: [
      { id: 'kaaf-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'كَا', targetLetter: 'ك', explanation: 'كاف ممدودة بالألف' },
      { id: 'kaaf-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'كُو', targetLetter: 'ك', explanation: 'كاف ممدودة بالواو' },
      { id: 'kaaf-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'كِي', targetLetter: 'ك', explanation: 'كاف ممدودة بالياء' },
    ],
    tanween: [
      { id: 'kaaf-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'كًا', targetLetter: 'ك', explanation: 'تنوين فتح' },
      { id: 'kaaf-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'كٌ', targetLetter: 'ك', explanation: 'تنوين ضم' },
      { id: 'kaaf-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'كٍ', targetLetter: 'ك', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'kaaf-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَكْ', targetLetter: 'ك', breakdown: ['أَكْ'], explanation: 'همزة مفتوحة + كاف ساكنة' },
      { id: 'kaaf-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'مَكْ', targetLetter: 'ك', breakdown: ['مَكْ'], explanation: 'ميم مفتوحة + كاف ساكنة' },
      { id: 'kaaf-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'كَلْ', targetLetter: 'ك', breakdown: ['كَلْ'], explanation: 'كاف مفتوحة + لام ساكنة' },
      { id: 'kaaf-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَكَّ', targetLetter: 'ك', breakdown: ['أَكْ', 'كَ'], explanation: 'كاف مشددة مفتوحة' },
      { id: 'kaaf-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَكُّ', targetLetter: 'ك', breakdown: ['أَكْ', 'كُ'], explanation: 'كاف مشددة مضمومة' },
      { id: 'kaaf-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَكِّ', targetLetter: 'ك', breakdown: ['أَكْ', 'كِ'], explanation: 'كاف مشددة مكسورة' },
      { id: 'kaaf-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'فَكَّ', targetLetter: 'ك', breakdown: ['فَكْ', 'كَ'], explanation: 'فاء مفتوحة + كاف مشددة' },
      { id: 'kaaf-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْكَ', targetLetter: 'ك', breakdown: ['الْ', 'كَ'], explanation: 'لام قمرية مظهَرة + كاف مفتوحة' },
      { id: 'kaaf-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْكُ', targetLetter: 'ك', breakdown: ['الْ', 'كُ'], explanation: 'لام قمرية مظهَرة + كاف مضمومة' },
      { id: 'kaaf-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْكِ', targetLetter: 'ك', breakdown: ['الْ', 'كِ'], explanation: 'لام قمرية مظهَرة + كاف مكسورة' },
    ],
    words: [
      { id: 'kaaf-w1', type: 'word', categoryTitle: 'مد بالألف', text: 'كِتَابٌ', targetLetter: 'ك', breakdown: ['كِ', 'تَا', 'بٌ'], icon: '📖', explanation: 'كِ - تَا - بُنْ' },
      { id: 'kaaf-w2', type: 'word', categoryTitle: 'مقطع ساكن', text: 'كَلْبٌ', targetLetter: 'ك', breakdown: ['كَلْ', 'بٌ'], icon: '🐕', explanation: 'كَلْ - بُنْ' },
      { id: 'kaaf-w3', type: 'word', categoryTitle: 'حركات قصيرة', text: 'كُرَةٌ', targetLetter: 'ك', breakdown: ['كُ', 'رَ', 'ةٌ'], icon: '⚽', explanation: 'كُ - رَ - تُنْ' },
      { id: 'kaaf-w4', type: 'word', categoryTitle: 'مد بالواو', text: 'كُوبٌ', targetLetter: 'ك', breakdown: ['كُو', 'بٌ'], icon: '☕', explanation: 'كُو - بُنْ' },
      { id: 'kaaf-w5', type: 'word', categoryTitle: 'مد بالياء', text: 'دِيكٌ', targetLetter: 'ك', breakdown: ['دِي', 'كٌ'], icon: '🐓', explanation: 'دِي - كُنْ' },
    ],
  },
  {
    id: 'laam',
    name: 'لام',
    isolated: 'ل',
    transliteration: 'Laam',
    isSun: true, // شمسية
    harakat: [
      { id: 'laam-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'لَ', targetLetter: 'ل', explanation: 'لام مفتوحة' },
      { id: 'laam-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'لُ', targetLetter: 'ل', explanation: 'لام مضمومة' },
      { id: 'laam-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'لِ', targetLetter: 'ل', explanation: 'لام مكسورة' },
    ],
    madd: [
      { id: 'laam-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'لَا', targetLetter: 'ل', explanation: 'لام ممدودة بالألف' },
      { id: 'laam-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'لُو', targetLetter: 'ل', explanation: 'لام ممدودة بالواو' },
      { id: 'laam-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'لِي', targetLetter: 'ل', explanation: 'لام ممدودة بالياء' },
    ],
    tanween: [
      { id: 'laam-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'لًا', targetLetter: 'ل', explanation: 'تنوين فتح' },
      { id: 'laam-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'لٌ', targetLetter: 'ل', explanation: 'تنوين ضم' },
      { id: 'laam-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'لٍ', targetLetter: 'ل', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'laam-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَلْ', targetLetter: 'ل', breakdown: ['أَلْ'], explanation: 'همزة مفتوحة + لام ساكنة' },
      { id: 'laam-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'قَلْ', targetLetter: 'ل', breakdown: ['قَلْ'], explanation: 'قاف مفتوحة + لام ساكنة' },
      { id: 'laam-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'حَلْ', targetLetter: 'ل', breakdown: ['حَلْ'], explanation: 'حاء مفتوحة + لام ساكنة' },
      { id: 'laam-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'بَلْ', targetLetter: 'ل', breakdown: ['بَلْ'], explanation: 'باء مفتوحة + لام ساكنة' },
      { id: 'laam-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَلَّ', targetLetter: 'ل', breakdown: ['أَلْ', 'لَ'], explanation: 'لام مشددة مفتوحة' },
      { id: 'laam-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَلُّ', targetLetter: 'ل', breakdown: ['أَلْ', 'لُ'], explanation: 'لام مشددة مضمومة' },
      { id: 'laam-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَلِّ', targetLetter: 'ل', breakdown: ['أَلْ', 'لِ'], explanation: 'لام مشددة مكسورة' },
      { id: 'laam-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'كَلَّا', targetLetter: 'ل', breakdown: ['كَلْ', 'لَا'], explanation: 'كاف مفتوحة + لام مشددة' },
      { id: 'laam-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'اللَّ', targetLetter: 'ل', breakdown: ['الْ', 'لَ'], explanation: 'لام شمسية مدغمة + لام مشددة مفتوحة' },
      { id: 'laam-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'اللُّ', targetLetter: 'ل', breakdown: ['الْ', 'لُ'], explanation: 'لام شمسية مدغمة + لام مشددة مضمومة' },
      { id: 'laam-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'اللِّ', targetLetter: 'ل', breakdown: ['الْ', 'لِ'], explanation: 'لام شمسية مدغمة + لام مشددة مكسورة' },
    ],
    words: [
      { id: 'laam-w1', type: 'word', categoryTitle: 'حركات قصيرة', text: 'لَبَنٌ', targetLetter: 'ل', breakdown: ['لَ', 'بَ', 'نٌ'], icon: '🥛', explanation: 'لَ - بَ - نُنْ' },
      { id: 'laam-w2', type: 'word', categoryTitle: 'مد بالواو', text: 'لَيْمُونٌ', targetLetter: 'ل', breakdown: ['لَيْ', 'مُو', 'نٌ'], icon: '🍋', explanation: 'لَيْ - مُو - نُنْ' },
      { id: 'laam-w3', type: 'word', categoryTitle: 'مقطع ساكن', text: 'لَحْمٌ', targetLetter: 'ل', breakdown: ['لَحْ', 'مٌ'], icon: '🥩', explanation: 'لَحْ - مُنْ' },
      { id: 'laam-w4', type: 'word', categoryTitle: 'حركات قصيرة', text: 'قَلَمٌ', targetLetter: 'ل', breakdown: ['قَ', 'لَ', 'مٌ'], icon: '✏️', explanation: 'قَ - لَ - مُنْ' },
      { id: 'laam-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'حَبْلٌ', targetLetter: 'ل', breakdown: ['حَبْ', 'لٌ'], icon: '🪢', explanation: 'حَبْ - لُنْ' },
    ],
  },
  {
    id: 'meem',
    name: 'ميم',
    isolated: 'م',
    transliteration: 'Meem',
    isSun: false, // قمرية
    harakat: [
      { id: 'meem-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'مَ', targetLetter: 'م', explanation: 'ميم مفتوحة' },
      { id: 'meem-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'مُ', targetLetter: 'م', explanation: 'ميم مضمومة' },
      { id: 'meem-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'مِ', targetLetter: 'م', explanation: 'ميم مكسورة' },
    ],
    madd: [
      { id: 'meem-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'مَا', targetLetter: 'م', explanation: 'ميم ممدودة بالألف' },
      { id: 'meem-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'مُو', targetLetter: 'م', explanation: 'ميم ممدودة بالواو' },
      { id: 'meem-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'مِي', targetLetter: 'م', explanation: 'ميم ممدودة بالياء' },
    ],
    tanween: [
      { id: 'meem-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'مًا', targetLetter: 'م', explanation: 'تنوين فتح' },
      { id: 'meem-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'مٌ', targetLetter: 'م', explanation: 'تنوين ضم' },
      { id: 'meem-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'مٍ', targetLetter: 'م', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'meem-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَمْ', targetLetter: 'م', breakdown: ['أَمْ'], explanation: 'همزة مفتوحة + ميم ساكنة' },
      { id: 'meem-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'تَمْ', targetLetter: 'م', breakdown: ['تَمْ'], explanation: 'تاء مفتوحة + ميم ساكنة' },
      { id: 'meem-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'شَمْ', targetLetter: 'م', breakdown: ['شَمْ'], explanation: 'شين مفتوحة + ميم ساكنة' },
      { id: 'meem-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'كَمْ', targetLetter: 'م', breakdown: ['كَمْ'], explanation: 'كاف مفتوحة + ميم ساكنة' },
      { id: 'meem-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَمَّ', targetLetter: 'م', breakdown: ['أَمْ', 'مَ'], explanation: 'ميم مشددة مفتوحة' },
      { id: 'meem-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَمُّ', targetLetter: 'م', breakdown: ['أَمْ', 'مُ'], explanation: 'ميم مشددة مضمومة' },
      { id: 'meem-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَمِّ', targetLetter: 'م', breakdown: ['أَمْ', 'مِ'], explanation: 'ميم مشددة مكسورة' },
      { id: 'meem-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'عَمَّ', targetLetter: 'م', breakdown: ['عَمْ', 'مَ'], explanation: 'عين مفتوحة + ميم مشددة' },
      { id: 'meem-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْمَ', targetLetter: 'م', breakdown: ['الْ', 'مَ'], explanation: 'لام قمرية مظهَرة + ميم مفتوحة' },
      { id: 'meem-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْمُ', targetLetter: 'م', breakdown: ['الْ', 'مُ'], explanation: 'لام قمرية مظهَرة + ميم مضمومة' },
      { id: 'meem-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْمِ', targetLetter: 'م', breakdown: ['الْ', 'مِ'], explanation: 'لام قمرية مظهَرة + ميم مكسورة' },
    ],
    words: MEEM_WORDS,
  },
  {
    id: 'noon',
    name: 'نون',
    isolated: 'ن',
    transliteration: 'Noon',
    isSun: true, // شمسية
    harakat: [
      { id: 'noon-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'نَ', targetLetter: 'ن', explanation: 'نون مفتوحة' },
      { id: 'noon-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'نُ', targetLetter: 'ن', explanation: 'نون مضمومة' },
      { id: 'noon-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'نِ', targetLetter: 'ن', explanation: 'نون مكسورة' },
    ],
    madd: [
      { id: 'noon-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'نَا', targetLetter: 'ن', explanation: 'نون ممدودة بالألف' },
      { id: 'noon-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'نُو', targetLetter: 'ن', explanation: 'نون ممدودة بالواو' },
      { id: 'noon-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'نِي', targetLetter: 'ن', explanation: 'نون ممدودة بالياء' },
    ],
    tanween: [
      { id: 'noon-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'نًا', targetLetter: 'ن', explanation: 'تنوين فتح' },
      { id: 'noon-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'نٌ', targetLetter: 'ن', explanation: 'تنوين ضم' },
      { id: 'noon-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'نٍ', targetLetter: 'ن', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'noon-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَنْ', targetLetter: 'ن', breakdown: ['أَنْ'], explanation: 'همزة مفتوحة + نون ساكنة' },
      { id: 'noon-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'عَنْ', targetLetter: 'ن', breakdown: ['عَنْ'], explanation: 'عين مفتوحة + نون ساكنة' },
      { id: 'noon-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'مِنْ', targetLetter: 'ن', breakdown: ['مِنْ'], explanation: 'ميم مكسورة + نون ساكنة' },
      { id: 'noon-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'لَنْ', targetLetter: 'ن', breakdown: ['لَنْ'], explanation: 'لام مفتوحة + نون ساكنة' },
      { id: 'noon-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَنَّ', targetLetter: 'ن', breakdown: ['أَنْ', 'نَ'], explanation: 'نون مشددة مفتوحة' },
      { id: 'noon-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَنُّ', targetLetter: 'ن', breakdown: ['أَنْ', 'نُ'], explanation: 'نون مشددة مضمومة' },
      { id: 'noon-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَنِّ', targetLetter: 'ن', breakdown: ['أَنْ', 'نِ'], explanation: 'نون مشددة مكسورة' },
      { id: 'noon-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'ظَنَّ', targetLetter: 'ن', breakdown: ['ظَنْ', 'نَ'], explanation: 'ظاء مفتوحة + نون مشددة' },
      { id: 'noon-syl-shm1', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالفتح', text: 'النَّ', targetLetter: 'ن', breakdown: ['انْ', 'نَ'], explanation: 'لام شمسية مدغمة + نون مشددة مفتوحة' },
      { id: 'noon-syl-shm2', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالضم', text: 'النُّ', targetLetter: 'ن', breakdown: ['انْ', 'نُ'], explanation: 'لام شمسية مدغمة + نون مشددة مضمومة' },
      { id: 'noon-syl-shm3', type: 'syllable', subType: 'shamsiyya', categoryTitle: 'الـ الشمسية + حرف مشدد بالكسر', text: 'النِّ', targetLetter: 'ن', breakdown: ['انْ', 'نِ'], explanation: 'لام شمسية مدغمة + نون مشددة مكسورة' },
    ],
    words: [
      { id: 'noon-w1', type: 'word', categoryTitle: 'مقطع ساكن', text: 'نَجْمٌ', targetLetter: 'ن', breakdown: ['نَجْ', 'مٌ'], icon: '⭐', explanation: 'نَجْ - مُنْ' },
      { id: 'noon-w2', type: 'word', categoryTitle: 'مقطع ساكن', text: 'نَمْلَةٌ', targetLetter: 'ن', breakdown: ['نَمْ', 'لَ', 'ةٌ'], icon: '🐜', explanation: 'نَمْ - لَ - تُنْ' },
      { id: 'noon-w3', type: 'word', categoryTitle: 'مد بالواو', text: 'نُورٌ', targetLetter: 'ن', breakdown: ['نُو', 'رٌ'], icon: '💡', explanation: 'نُو - رُنْ' },
      { id: 'noon-w4', type: 'word', categoryTitle: 'مد بالألف', text: 'نَارٌ', targetLetter: 'ن', breakdown: ['نَا', 'رٌ'], icon: '🔥', explanation: 'نَا - رُنْ' },
      { id: 'noon-w5', type: 'word', categoryTitle: 'مد بالياء', text: 'تِينٌ', targetLetter: 'ن', breakdown: ['تِي', 'نٌ'], icon: '🫐', explanation: 'تِي - نُنْ' },
    ],
  },
  {
    id: 'haa2',
    name: 'هاء',
    isolated: 'هـ',
    transliteration: 'Haa (Soft)',
    isSun: false, // قمرية
    harakat: [
      { id: 'haa2-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'هَ', targetLetter: 'هـ', explanation: 'هاء مفتوحة' },
      { id: 'haa2-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'هُ', targetLetter: 'هـ', explanation: 'هاء مضمومة' },
      { id: 'haa2-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'هِ', targetLetter: 'هـ', explanation: 'هاء مكسورة' },
    ],
    madd: [
      { id: 'haa2-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'هَا', targetLetter: 'هـ', explanation: 'هاء ممدودة بالألف' },
      { id: 'haa2-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'هُو', targetLetter: 'هـ', explanation: 'هاء ممدودة بالواو' },
      { id: 'haa2-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'هِي', targetLetter: 'هـ', explanation: 'هاء ممدودة بالياء' },
    ],
    tanween: [
      { id: 'haa2-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'هًا', targetLetter: 'هـ', explanation: 'تنوين فتح' },
      { id: 'haa2-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'هٌ', targetLetter: 'هـ', explanation: 'تنوين ضم' },
      { id: 'haa2-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'هٍ', targetLetter: 'هـ', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'haa2-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَهْ', targetLetter: 'هـ', breakdown: ['أَهْ'], explanation: 'همزة مفتوحة + هاء ساكنة' },
      { id: 'haa2-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'فَهْ', targetLetter: 'هـ', breakdown: ['فَهْ'], explanation: 'فاء مفتوحة + هاء ساكنة' },
      { id: 'haa2-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'نَهْ', targetLetter: 'هـ', breakdown: ['نَهْ'], explanation: 'نون مفتوحة + هاء ساكنة' },
      { id: 'haa2-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'هَلْ', targetLetter: 'هـ', breakdown: ['هَلْ'], explanation: 'هاء مفتوحة + لام ساكنة' },
      { id: 'haa2-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَهَّ', targetLetter: 'هـ', breakdown: ['أَهْ', 'هَ'], explanation: 'هاء مشددة مفتوحة' },
      { id: 'haa2-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَهُّ', targetLetter: 'هـ', breakdown: ['أَهْ', 'هُ'], explanation: 'هاء مشددة مضمومة' },
      { id: 'haa2-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَهِّ', targetLetter: 'هـ', breakdown: ['أَهْ', 'هِ'], explanation: 'هاء مشددة مكسورة' },
      { id: 'haa2-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْهَ', targetLetter: 'هـ', breakdown: ['الْ', 'هَ'], explanation: 'لام قمرية مظهَرة + هاء مفتوحة' },
      { id: 'haa2-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْهُ', targetLetter: 'هـ', breakdown: ['الْ', 'هُ'], explanation: 'لام قمرية مظهَرة + هاء مضمومة' },
      { id: 'haa2-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْهِ', targetLetter: 'هـ', breakdown: ['الْ', 'هِ'], explanation: 'لام قمرية مظهَرة + هاء مكسورة' },
    ],
    words: [
      { id: 'haa2-w1', type: 'word', categoryTitle: 'حركات قصيرة', text: 'هَرَمٌ', targetLetter: 'هـ', breakdown: ['هَ', 'رَ', 'مٌ'], icon: '🔺', explanation: 'هَ - رَ - مُنْ' },
      { id: 'haa2-w2', type: 'word', categoryTitle: 'مد بالألف', text: 'هَاتِفٌ', targetLetter: 'هـ', breakdown: ['هَا', 'تِ', 'فٌ'], icon: '☎️', explanation: 'هَا - تِ - فُنْ' },
      { id: 'haa2-w3', type: 'word', categoryTitle: 'حركات قصيرة', text: 'هِلَالٌ', targetLetter: 'هـ', breakdown: ['هِ', 'لَا', 'لٌ'], icon: '🌙', explanation: 'هِ - لَا - لُنْ' },
      { id: 'haa2-w4', type: 'word', categoryTitle: 'مقطع ساكن', text: 'فَهْدٌ', targetLetter: 'هـ', breakdown: ['فَهْ', 'دٌ'], icon: '🐆', explanation: 'فَهْ - دُنْ' },
      { id: 'haa2-w5', type: 'word', categoryTitle: 'مقطع ساكن', text: 'نَهْرٌ', targetLetter: 'هـ', breakdown: ['نَهْ', 'رٌ'], icon: '🏞️', explanation: 'نَهْ - رُنْ' },
    ],
  },
  {
    id: 'waw',
    name: 'واو',
    isolated: 'و',
    transliteration: 'Waw',
    isSun: false, // قمرية
    harakat: [
      { id: 'waw-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'وَ', targetLetter: 'و', explanation: 'واو مفتوحة' },
      { id: 'waw-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'وُ', targetLetter: 'و', explanation: 'واو مضمومة' },
      { id: 'waw-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'وِ', targetLetter: 'و', explanation: 'واو مكسورة' },
    ],
    madd: [
      { id: 'waw-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'وَا', targetLetter: 'و', explanation: 'واو ممدودة بالألف' },
      { id: 'waw-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'وُو', targetLetter: 'و', explanation: 'واو ممدودة بالواو' },
      { id: 'waw-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'وِي', targetLetter: 'و', explanation: 'واو ممدودة بالياء' },
    ],
    tanween: [
      { id: 'waw-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'وًا', targetLetter: 'و', explanation: 'تنوين فتح' },
      { id: 'waw-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'وٌ', targetLetter: 'و', explanation: 'تنوين ضم' },
      { id: 'waw-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'وٍ', targetLetter: 'و', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'waw-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَوْ', targetLetter: 'و', breakdown: ['أَوْ'], explanation: 'همزة مفتوحة + واو ساكنة' },
      { id: 'waw-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'لَوْ', targetLetter: 'و', breakdown: ['لَوْ'], explanation: 'لام مفتوحة + واو ساكنة' },
      { id: 'waw-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'نَوْ', targetLetter: 'و', breakdown: ['نَوْ'], explanation: 'نون مفتوحة + واو ساكنة' },
      { id: 'waw-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'دَوْ', targetLetter: 'و', breakdown: ['دَوْ'], explanation: 'دال مفتوحة + واو ساكنة' },
      { id: 'waw-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَوَّ', targetLetter: 'و', breakdown: ['أَوْ', 'وَ'], explanation: 'واو مشددة مفتوحة' },
      { id: 'waw-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَوُّ', targetLetter: 'و', breakdown: ['أَوْ', 'وُ'], explanation: 'واو مشددة مضمومة' },
      { id: 'waw-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَوِّ', targetLetter: 'و', breakdown: ['أَوْ', 'وِ'], explanation: 'واو مشددة مكسورة' },
      { id: 'waw-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'قَوَّ', targetLetter: 'و', breakdown: ['قَوْ', 'وَ'], explanation: 'قاف مفتوحة + واو مشددة' },
      { id: 'waw-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْوَ', targetLetter: 'و', breakdown: ['الْ', 'وَ'], explanation: 'لام قمرية مظهَرة + واو مفتوحة' },
      { id: 'waw-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْوُ', targetLetter: 'و', breakdown: ['الْ', 'وُ'], explanation: 'لام قمرية مظهَرة + واو مضمومة' },
      { id: 'waw-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْوِ', targetLetter: 'و', breakdown: ['الْ', 'وِ'], explanation: 'لام قمرية مظهَرة + واو مكسورة' },
    ],
    words: [
      { id: 'waw-w1', type: 'word', categoryTitle: 'مقطع ساكن', text: 'وَرْدَةٌ', targetLetter: 'و', breakdown: ['وَرْ', 'دَ', 'ةٌ'], icon: '🌹', explanation: 'وَرْ - دَ - تُنْ' },
      { id: 'waw-w2', type: 'word', categoryTitle: 'حركات قصيرة', text: 'وَلَدٌ', targetLetter: 'و', breakdown: ['وَ', 'لَ', 'دٌ'], icon: '👦', explanation: 'وَ - لَ - دُنْ' },
      { id: 'waw-w3', type: 'word', categoryTitle: 'مد بالألف', text: 'وَادِي', targetLetter: 'و', breakdown: ['وَا', 'دِي'], icon: '🏞️', explanation: 'وَا - دِي' },
      { id: 'waw-w4', type: 'word', categoryTitle: 'مقطع ساكن', text: 'مَوْزٌ', targetLetter: 'و', breakdown: ['مَوْ', 'زٌ'], icon: '🍌', explanation: 'مَوْ - زُنْ' },
      { id: 'waw-w5', type: 'word', categoryTitle: 'مد بالواو', text: 'طَاوُوسٌ', targetLetter: 'و', breakdown: ['طَا', 'وُو', 'سٌ'], icon: '🦚', explanation: 'طَا - وُو - سُنْ' },
    ],
  },
  {
    id: 'yaa',
    name: 'ياء',
    isolated: 'ي',
    transliteration: 'Yaa',
    isSun: false, // قمرية
    harakat: [
      { id: 'yaa-fatha', type: 'haraka', categoryTitle: 'حركة الفتحة', text: 'يَ', targetLetter: 'ي', explanation: 'ياء مفتوحة' },
      { id: 'yaa-damma', type: 'haraka', categoryTitle: 'حركة الضمة', text: 'يُ', targetLetter: 'ي', explanation: 'ياء مضمومة' },
      { id: 'yaa-kasra', type: 'haraka', categoryTitle: 'حركة الكسرة', text: 'يِ', targetLetter: 'ي', explanation: 'ياء مكسورة' },
    ],
    madd: [
      { id: 'yaa-madd-alif', type: 'madd', categoryTitle: 'مد بالألف', text: 'يَا', targetLetter: 'ي', explanation: 'ياء ممدودة بالألف' },
      { id: 'yaa-madd-waw', type: 'madd', categoryTitle: 'مد بالواو', text: 'يُو', targetLetter: 'ي', explanation: 'ياء ممدودة بالواو' },
      { id: 'yaa-madd-yaa', type: 'madd', categoryTitle: 'مد بالياء', text: 'يِي', targetLetter: 'ي', explanation: 'ياء ممدودة بالياء' },
    ],
    tanween: [
      { id: 'yaa-tanween-fath', type: 'tanween', categoryTitle: 'تنوين الفتح', text: 'يًا', targetLetter: 'ي', explanation: 'تنوين فتح' },
      { id: 'yaa-tanween-damm', type: 'tanween', categoryTitle: 'تنوين الضم', text: 'يٌ', targetLetter: 'ي', explanation: 'تنوين ضم' },
      { id: 'yaa-tanween-kasr', type: 'tanween', categoryTitle: 'تنوين الكسر', text: 'يٍ', targetLetter: 'ي', explanation: 'تنوين كسر' },
    ],
    syllables: [
      { id: 'yaa-syl-s1', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'أَيْ', targetLetter: 'ي', breakdown: ['أَيْ'], explanation: 'همزة مفتوحة + ياء ساكنة' },
      { id: 'yaa-syl-s2', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'بَيْ', targetLetter: 'ي', breakdown: ['بَيْ'], explanation: 'باء مفتوحة + ياء ساكنة' },
      { id: 'yaa-syl-s3', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'عَيْ', targetLetter: 'ي', breakdown: ['عَيْ'], explanation: 'عين مفتوحة + ياء ساكنة' },
      { id: 'yaa-syl-s4', type: 'syllable', subType: 'sakina', categoryTitle: 'مقطع ساكن (متحرك + ساكن)', text: 'كَيْ', targetLetter: 'ي', breakdown: ['كَيْ'], explanation: 'كاف مفتوحة + ياء ساكنة' },
      { id: 'yaa-syl-sh1', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وفتحة)', text: 'أَيَّ', targetLetter: 'ي', breakdown: ['أَيْ', 'يَ'], explanation: 'ياء مشددة مفتوحة' },
      { id: 'yaa-syl-sh2', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وضمة)', text: 'أَيُّ', targetLetter: 'ي', breakdown: ['أَيْ', 'يُ'], explanation: 'ياء مشددة مضمومة' },
      { id: 'yaa-syl-sh3', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد (شدة وكسرة)', text: 'أَيِّ', targetLetter: 'ي', breakdown: ['أَيْ', 'يِ'], explanation: 'ياء مشددة مكسورة' },
      { id: 'yaa-syl-sh4', type: 'syllable', subType: 'mushaddada', categoryTitle: 'مقطع مشدد بالفتح', text: 'حَيَّ', targetLetter: 'ي', breakdown: ['حَيْ', 'يَ'], explanation: 'حاء مفتوحة + ياء مشددة' },
      { id: 'yaa-syl-q1', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مفتوح', text: 'الْيَ', targetLetter: 'ي', breakdown: ['الْ', 'يَ'], explanation: 'لام قمرية مظهَرة + ياء مفتوحة' },
      { id: 'yaa-syl-q2', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مضموم', text: 'الْيُ', targetLetter: 'ي', breakdown: ['الْ', 'يُ'], explanation: 'لام قمرية مظهَرة + ياء مضمومة' },
      { id: 'yaa-syl-q3', type: 'syllable', subType: 'qamariyya', categoryTitle: 'الـ القمرية + حرف مكسور', text: 'الْيِ', targetLetter: 'ي', breakdown: ['الْ', 'يِ'], explanation: 'لام قمرية مظهَرة + ياء مكسورة' },
    ],
    words: [
      { id: 'yaa-w1', type: 'word', categoryTitle: 'مقطع ساكن', text: 'يَدٌ', targetLetter: 'ي', breakdown: ['يَ', 'دٌ'], icon: '✋', explanation: 'يَ - دُنْ' },
      { id: 'yaa-w2', type: 'word', categoryTitle: 'مد بالألف', text: 'يَاسَمِينٌ', targetLetter: 'ي', breakdown: ['يَا', 'سَ', 'مِي', 'نٌ'], icon: '🌼', explanation: 'يَا - سَ - مِي - نُنْ' },
      { id: 'yaa-w3', type: 'word', categoryTitle: 'مقطع ساكن', text: 'بَيْتٌ', targetLetter: 'ي', breakdown: ['بَيْ', 'تٌ'], icon: '🏠', explanation: 'بَيْ - تُنْ' },
      { id: 'yaa-w4', type: 'word', categoryTitle: 'مقطع ساكن', text: 'عَيْنٌ', targetLetter: 'ي', breakdown: ['عَيْ', 'نٌ'], icon: '👁️', explanation: 'عَيْ - نُنْ' },
      { id: 'yaa-w5', type: 'word', categoryTitle: 'مد بالياء', text: 'فِيلٌ', targetLetter: 'ي', breakdown: ['فِي', 'لٌ'], icon: '🐘', explanation: 'فِي - لُنْ' },
    ],
  },
];

/**
 * Exact pedagogical letter sequence requested by user:
 * د م ر ب س ف ل ص ذ ز ط ض ن ع ت ظ ح ه ا ج خ غ ك ث ق ش و ي
 */
export const PEDAGOGICAL_ORDER_IDS = [
  'daal',   // 1. د
  'meem',   // 2. م
  'raa',    // 3. ر
  'baa',    // 4. ب
  'seen',   // 5. س
  'faa',    // 6. ف
  'laam',   // 7. ل
  'saad',   // 8. ص
  'thaal',  // 9. ذ
  'zay',    // 10. ز
  'taa2',   // 11. ط
  'daad',   // 12. ض
  'noon',   // 13. ن
  'ayn',    // 14. ع
  'taa',    // 15. ت
  'zaa',    // 16. ظ
  'haa',    // 17. ح
  'haa2',   // 18. ه
  'alif',   // 19. ا
  'jeem',   // 20. ج
  'khaa',   // 21. خ
  'ghayn',  // 22. غ
  'kaaf',   // 23. ك
  'thaa',   // 24. ث
  'qaaf',   // 25. ق
  'sheen',  // 26. ش
  'waw',    // 27. و
  'yaa',    // 28. ي
];

// Curated 28 letters arranged in the exact pedagogical order with the user's specific words
export const ARABIC_LETTERS: LetterData[] = PEDAGOGICAL_ORDER_IDS.map((id) => {
  const item = RAW_ARABIC_LETTERS.find((l) => l.id === id);
  if (!item) {
    throw new Error(`Letter with id ${id} not found in RAW_ARABIC_LETTERS`);
  }
  const userWords = getUserWordsForLetter(item.id, item.isolated);
  return {
    ...item,
    words: userWords && userWords.length > 0 ? userWords : item.words,
  };
});

// Helper to get letter by isolated char
export function getLetterByChar(char: string): LetterData {
  const found = ARABIC_LETTERS.find((l) => l.isolated === char || l.name === char || l.id === char);
  return found || ARABIC_LETTERS[0]; // default 'د' as the first letter in pedagogical order!
}

// Return list of items for selected letter and selected mode
export function getItemsForLetterAndMode(
  letter: LetterData,
  mode: LearningMode,
  syllableFilter?: 'all' | 'sakina' | 'mushaddada' | 'al'
): ReadingItem[] {
  const words = letter.words && letter.words.length > 0
    ? letter.words
    : getUserWordsForLetter(letter.id, letter.isolated);

  switch (mode) {
    case 'haraka':
      return letter.harakat;
    case 'madd':
      return letter.madd;
    case 'tanween':
      return letter.tanween;
    case 'syllable':
      if (!syllableFilter || syllableFilter === 'all') {
        return letter.syllables;
      }
      if (syllableFilter === 'sakina') {
        return letter.syllables.filter((s) => s.subType === 'sakina');
      }
      if (syllableFilter === 'mushaddada') {
        return letter.syllables.filter((s) => s.subType === 'mushaddada');
      }
      if (syllableFilter === 'al') {
        return letter.syllables.filter((s) => s.subType === 'qamariyya' || s.subType === 'shamsiyya');
      }
      return letter.syllables;
    case 'word':
      return words;
  }
}

// Return all items for a letter in the sequential automatic pedagogical order:
// 1. الحركة -> 2. المد -> 3. التنوين -> 4. قراءة مقاطع -> 5. قراءة كلمات
export function getAllOrderedItemsForLetter(
  letter: LetterData,
  syllableFilter?: 'all' | 'sakina' | 'mushaddada' | 'al'
): ReadingItem[] {
  let syllables = letter.syllables;
  if (syllableFilter === 'sakina') {
    syllables = letter.syllables.filter((s) => s.subType === 'sakina');
  } else if (syllableFilter === 'mushaddada') {
    syllables = letter.syllables.filter((s) => s.subType === 'mushaddada');
  } else if (syllableFilter === 'al') {
    syllables = letter.syllables.filter((s) => s.subType === 'qamariyya' || s.subType === 'shamsiyya');
  }

  const words = letter.words && letter.words.length > 0
    ? letter.words
    : getUserWordsForLetter(letter.id, letter.isolated);

  return [
    ...letter.harakat,   // 1. الحركة
    ...letter.madd,      // 2. المد
    ...letter.tanween,   // 3. التنوين
    ...syllables,        // 4. قراءة مقاطع
    ...words,            // 5. قراءة كلمات (20+ كلمة)
  ];
}

