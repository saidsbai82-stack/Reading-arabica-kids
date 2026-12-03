/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ARABIC_LETTERS, getAllOrderedItemsForLetter, ReadingItem } from '../data/arabicCurriculum';
import { expandShaddahForReading, hasArabicMadd, hasArabicShaddah } from './audioSystem';

function normalizeSpokenText(rawText: string): string {
  const cleanText = rawText
    .normalize('NFC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[،,.;:؟!]/g, '')
    .replace(/([ًٌٍَُِّْ])\1+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

  let spokenText = cleanText === 'ديدي' ? 'دِيدِي' : cleanText;
  spokenText = expandShaddahForReading(spokenText);
  return spokenText;
}

function formatItemLine(index: number, item: ReadingItem): string {
  const raw = item.audioPrompt || item.text;
  const spoken = normalizeSpokenText(raw);
  const notes: string[] = [];

  if (hasArabicShaddah(raw) && spoken !== raw) {
    notes.push(`تضعيف: ${spoken}`);
  }
  if (item.type === 'madd' || hasArabicMadd(raw)) {
    notes.push('مد طويل');
  }
  if (item.breakdown && item.breakdown.length > 0) {
    notes.push(`المقاطع: ${item.breakdown.join(' + ')}`);
  }

  const noteStr = notes.length > 0 ? `  (${notes.join(' | ')})` : '';
  return `  ${String(index).padStart(2, '0')}. [${item.id}] ${raw}${noteStr}`;
}

export function generateAllSoundsTxtContent(): string {
  const lines: string[] = [];

  const uniqueEntries = new Map<
    string,
    { text: string; spoken: string; kind: 'عنصر رئيسي' | 'مقطع تهجئة'; sampleId: string; hasMadd: boolean; hasShaddah: boolean }
  >();

  let totalCurriculumItems = 0;

  ARABIC_LETTERS.forEach((letter) => {
    const items = getAllOrderedItemsForLetter(letter, 'all');
    items.forEach((item) => {
      totalCurriculumItems++;
      const raw = (item.audioPrompt || item.text).trim();
      const spoken = normalizeSpokenText(raw);
      if (raw && !uniqueEntries.has(raw)) {
        uniqueEntries.set(raw, {
          text: raw,
          spoken,
          kind: 'عنصر رئيسي',
          sampleId: item.id,
          hasMadd: item.type === 'madd' || hasArabicMadd(raw),
          hasShaddah: hasArabicShaddah(raw),
        });
      }

      if (item.breakdown && item.breakdown.length > 0) {
        item.breakdown.forEach((syl, sIdx) => {
          const cleanSyl = syl.trim();
          if (cleanSyl && !uniqueEntries.has(cleanSyl)) {
            uniqueEntries.set(cleanSyl, {
              text: cleanSyl,
              spoken: normalizeSpokenText(cleanSyl),
              kind: 'مقطع تهجئة',
              sampleId: `${item.id}-syl${sIdx + 1}`,
              hasMadd: hasArabicMadd(cleanSyl),
              hasShaddah: hasArabicShaddah(cleanSyl),
            });
          }
        });
      }
    });
  });

  lines.push('================================================================================');
  lines.push('قائمة جميع الأصوات والمقاطع والكلمات المعروضة في تطبيق لعبة القراءة (براعم)');
  lines.push('ملف نصي مخصص للتسجيل الصوتي البشري (دليل القراءة الكامل)');
  lines.push('================================================================================');
  lines.push(`إجمالي الحروف: ${ARABIC_LETTERS.length} حرفاً (مرتبة بالترتيب المعتمد: د م ر ب س ف ل ص ذ ز ط ض ن ع ت ظ ح ه ا ج خ غ ك ث ق ش و ي)`);
  lines.push(`إجمالي العناصر في المنهج: ${totalCurriculumItems} عنصراً`);
  lines.push(`إجمالي الأصوات الفريدة المطلوب تسجيلها (دون تكرار): ${uniqueEntries.size} صوتاً`);
  lines.push('');
  lines.push('ملاحظات مهمة أثناء التسجيل الصوتي:');
  lines.push('1. الحرف المضعّف (المشدّد) يُقرأ كحرفين: الأول ساكن والثاني متحرك، مثل: دُبٌّ -> دُبْبٌ.');
  lines.push('2. المدود الطويلة (الألف والواو والياء) تُقرأ بمد واضح ومسترسل لتمييزها عن الحركات القصيرة.');
  lines.push('3. الحرف الساكن يُقرأ متصلاً مع الحرف المتحرك قبله في مقطع واحد (مثل: أَبْ، دَرْ، بَيْ).');
  lines.push('================================================================================');
  lines.push('');
  lines.push('################################################################################');
  lines.push('القسم الأول: القائمة الصافية الموحدة للتسجيل الصوتي (جميع الأصوات دون تكرار)');
  lines.push('################################################################################');
  lines.push('');

  let uniqueIdx = 1;
  uniqueEntries.forEach((entry) => {
    const tags: string[] = [entry.kind];
    if (entry.hasMadd) tags.push('مد طويل');
    if (entry.hasShaddah && entry.spoken !== entry.text) {
      tags.push(`يُقرأ: ${entry.spoken}`);
    }
    lines.push(
      `${String(uniqueIdx).padStart(4, '0')} | ${entry.text} | [${entry.sampleId}] | (${tags.join(' - ')})`
    );
    uniqueIdx++;
  });

  lines.push('');
  lines.push('################################################################################');
  lines.push('القسم الثاني: المنهج الكامل مرتباً حسب كل حرف ومراحله التعليمية الخمس');
  lines.push('################################################################################');
  lines.push('');

  ARABIC_LETTERS.forEach((letter, letterIdx) => {
    const sunMoonLabel = letter.isSun ? 'حرف شمسي' : 'حرف قمري';
    lines.push('--------------------------------------------------------------------------------');
    lines.push(`الحرف ${letterIdx + 1} من 28: ${letter.name} (${letter.isolated}) — [${sunMoonLabel}]`);
    lines.push('--------------------------------------------------------------------------------');

    const stages: Array<{ title: string; items: ReadingItem[] }> = [
      { title: '1) الحركات القصيرة', items: letter.harakat },
      { title: '2) المدود الطويلة', items: letter.madd },
      { title: '3) التنوين', items: letter.tanween },
      { title: '4) المقاطع الصوتية (الساكنة والمشددة والـ)', items: letter.syllables },
      { title: '5) الكلمات', items: letter.words },
    ];

    stages.forEach((stage) => {
      lines.push(`  --- ${stage.title} (${stage.items.length}) ---`);
      stage.items.forEach((item, idx) => {
        lines.push(formatItemLine(idx + 1, item));
      });
      lines.push('');
    });
  });

  // Add UTF-8 BOM for proper Arabic display in Windows Notepad & all editors
  return '\uFEFF' + lines.join('\r\n');
}

export function downloadAllSoundsTxtFile(): void {
  const content = generateAllSoundsTxtContent();
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'all_reading_sounds_script.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
