/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ArabicFontOption {
  id: string;
  name: string;
  enName: string;
  cssClass: string;
  fontFamily: string;
  description: string;
  badge: string;
}

export const ARABIC_FONTS: ArabicFontOption[] = [
  {
    id: 'sakkal',
    name: 'صقال مجلة',
    enName: 'Sakkal Majalla',
    cssClass: 'font-sakkal',
    fontFamily: "'Sakkal Majalla', 'Majalla', 'Noto Naskh Arabic', 'Amiri', serif",
    description: 'خط مجلة صقال الشهير، واضح ومتزن ومثالي للمناهج المدرسية وقراءة الأطفال',
    badge: 'مفضل للمعلمين ⭐',
  },
  {
    id: 'readex',
    name: 'ريديكس برو',
    enName: 'Readex Pro',
    cssClass: 'font-readex',
    fontFamily: "'Readex Pro', sans-serif",
    description: 'مصمم خصيصاً لتيسير القراءة السريعة للأطفال وتقليل صعوبات التهجئة',
    badge: 'سهل ومبسط 👶',
  },
  {
    id: 'noto',
    name: 'النسخ المتقن',
    enName: 'Noto Naskh Arabic',
    cssClass: 'font-noto',
    fontFamily: "'Noto Naskh Arabic', serif",
    description: 'خط نسخ رقمي دقيق يظهر الحركات والتنوين بوضوح تام بدون تداخل',
    badge: 'تشكيل فائق الوضوح ✨',
  },
  {
    id: 'amiri',
    name: 'النسخ الأميري',
    enName: 'Amiri',
    cssClass: 'font-amiri',
    fontFamily: "'Amiri', 'Traditional Arabic', serif",
    description: 'خط النسخ الكلاسيكي الأصيل المستخدم في كتب القراءة والمصاحف الشريفة',
    badge: 'نسخ كلاسيكي 📖',
  },
  {
    id: 'cairo',
    name: 'كايرو العصري',
    enName: 'Cairo',
    cssClass: 'font-cairo',
    fontFamily: "'Cairo', sans-serif",
    description: 'خط حديث بحروف عريضة ومفتوحة تمنح راحة بصرية عالية',
    badge: 'حروف واسعة 👁️',
  },
  {
    id: 'tajawal',
    name: 'تجوال',
    enName: 'Tajawal',
    cssClass: 'font-tajawal',
    fontFamily: "'Tajawal', sans-serif",
    description: 'خط نسخي مبسط وناعم ممتاز في البطاقات التعليمية والألواح الذكية',
    badge: 'ناعم ومريح 🌿',
  },
  {
    id: 'almarai',
    name: 'المراعي',
    enName: 'Almarai',
    cssClass: 'font-almarai',
    fontFamily: "'Almarai', sans-serif",
    description: 'خط عربي نقي ومتقن برسم دائري محبب لطلاب الروضة والابتدائي',
    badge: 'محبب للصغار 🎒',
  },
  {
    id: 'changa',
    name: 'تشانغا الجريء',
    enName: 'Changa',
    cssClass: 'font-changa',
    fontFamily: "'Changa', sans-serif",
    description: 'خط عريض ذو حضور قوي ممتاز للأطفال ضعاف البصر والسبورة الذكية',
    badge: 'عريض وواضح 🎯',
  },
];
