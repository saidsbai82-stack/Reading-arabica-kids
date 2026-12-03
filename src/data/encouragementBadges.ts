/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UiLanguage } from '../i18n/translations';

export interface EncouragementBadge {
  id: string;
  category: 'beginner' | 'skills' | 'perseverance' | 'mastery';
  categoryLabel: string;
  title: string;
  desc: string;
  effortRequirement: string;
  icon: string;
  targetCount: number;
  currentCount: number;
  earned: boolean;
  colorClass: string;
  tier: 'bronze' | 'silver' | 'gold' | 'diamond' | 'legendary';
}

export interface BadgeCalculationContext {
  totalSuccessCount: number;
  totalAttempts: number;
  masteredLetterCount: number;
  currentStreak: number;
  missedResolvedCount?: number;
}

const BADGE_TRANSLATIONS: Record<
  Exclude<UiLanguage, 'ar'>,
  Record<string, { title: string; desc: string; effortRequirement: string }>
> = {
  en: {
    'khutwat-jaddiyya': {
      title: 'Serious Start',
      desc: 'Read 25 words and syllables accurately with steady practice',
      effortRequirement: 'Requires 25 correct readings',
    },
    'batal-nashie': {
      title: 'Rising Reading Hero',
      desc: 'Read 50 words and syllables accurately',
      effortRequirement: 'Requires 50 correct readings',
    },
    'al-muthabir-alwaed': {
      title: 'Promising Perseverer',
      desc: 'Complete 75 practice attempts with patience and focus',
      effortRequirement: 'Requires 75 practice attempts',
    },
    'daqqat-mulahaza': {
      title: 'Sharp Accuracy',
      desc: 'Achieve at least 85% accuracy across 60+ attempts',
      effortRequirement: 'Accuracy ≥ 85% after 60 attempts',
    },
    'fares-harakat': {
      title: 'Harakat Knight',
      desc: 'Master 5 full Arabic letters (15 correct readings each)',
      effortRequirement: 'Master 5 full letters',
    },
    'ameer-madd': {
      title: 'Long Vowel Prince',
      desc: 'Read 60 Madd items cleanly without mistakes',
      effortRequirement: 'Complete 60 correct readings',
    },
    'kabeer-sukoon': {
      title: 'Sukoon Specialist',
      desc: 'Read 50 sukoon syllables smoothly and fluently',
      effortRequirement: '50 successful readings',
    },
    'qaher-shaddah': {
      title: 'Shadda Champion',
      desc: 'Read 80 items smoothly with clear emphasis',
      effortRequirement: '80 successful readings',
    },
    'raneen-tanween': {
      title: 'Tanween Master',
      desc: 'Distinguish Tanween forms across 90 readings',
      effortRequirement: '90 successful readings',
    },
    'fares-al-shamsiyya': {
      title: 'Sun & Moon Guardian',
      desc: 'Complete 100 accurate readings mastering Al- rules',
      effortRequirement: '100 successful readings',
    },
    'moseeqa-maqatie': {
      title: 'Syllable Virtuoso',
      desc: 'Read and analyze 120 items with clear articulation',
      effortRequirement: '120 successful readings',
    },
    'shoolat-silsila': {
      title: 'Golden Streak Flame',
      desc: 'Reach a streak of 15 consecutive correct readings',
      effortRequirement: '15 correct in a row',
    },
    'qitar-saree': {
      title: 'Unstoppable Express',
      desc: 'Achieve an amazing streak of 30 consecutive correct readings',
      effortRequirement: '30 correct in a row',
    },
    'muhawala-shajia': {
      title: 'Brave Effort',
      desc: 'Complete over 150 training attempts with determination',
      effortRequirement: '150 practice attempts',
    },
    'sarie-badaha': {
      title: 'Fluent & Quick',
      desc: 'Complete 160 successful readings with the timer',
      effortRequirement: '160 successful readings',
    },
    'as-samid': {
      title: 'Steadfast Achiever',
      desc: 'Complete 250 dedicated training attempts',
      effortRequirement: '250 practice attempts',
    },
    'al-daoub': {
      title: 'Diligent Reader',
      desc: 'Complete 400 interactive reading attempts',
      effortRequirement: '400 practice attempts',
    },
    'tathleel-sooub': {
      title: 'Mistake Conqueror',
      desc: 'Review and master 15 previously missed words',
      effortRequirement: 'Resolve 15 missed items',
    },
    'najm-alhoroof': {
      title: 'Letter Star (Bronze)',
      desc: 'Master 7 full letters (15 correct readings each)',
      effortRequirement: 'Master 7 letters',
    },
    'faras-alhoroof': {
      title: 'Alphabet Knight (Silver)',
      desc: 'Master 14 letters (half of the Arabic alphabet!)',
      effortRequirement: 'Master 14 letters',
    },
    'qari-zahabi': {
      title: 'Golden Reader (Gold)',
      desc: 'Master 21 letters with true dedication',
      effortRequirement: 'Master 21 letters',
    },
    'ameer-abjadiyya': {
      title: 'Alphabet Prince (Platinum)',
      desc: 'Master 26 Arabic letters after deep practice',
      effortRequirement: 'Master 26 letters',
    },
    'taj-aldaad': {
      title: 'Master of Arabic (Diamond)',
      desc: 'Master all 28 Arabic letters completely!',
      effortRequirement: 'Master all 28 letters',
    },
    'mawsooat-kalimat': {
      title: 'Grand Vocabulary Vault',
      desc: 'Read 200+ words and syllables accurately',
      effortRequirement: '200 successful readings',
    },
    'safeer-fasaha': {
      title: 'Eloquence Ambassador',
      desc: 'Read 500+ words and syllables with excellence',
      effortRequirement: '500 successful readings',
    },
    'alama-kamila': {
      title: 'Absolute Mastery',
      desc: 'Achieve 95%+ accuracy over 100+ attempts',
      effortRequirement: 'Accuracy ≥ 95% after 100 attempts',
    },
  },
  es: {
    'khutwat-jaddiyya': {
      title: 'Inicio Firme',
      desc: 'Lee 25 palabras y sílabas correctamente con práctica constante',
      effortRequirement: 'Requiere 25 lecturas correctas',
    },
    'batal-nashie': {
      title: 'Héroe Creciente',
      desc: 'Lee 50 palabras y sílabas con total precisión',
      effortRequirement: 'Requiere 50 lecturas correctas',
    },
    'al-muthabir-alwaed': {
      title: 'Perseverante Prometedor',
      desc: 'Completa 75 intentos de práctica con constancia',
      effortRequirement: 'Requiere 75 intentos',
    },
    'daqqat-mulahaza': {
      title: 'Alta Precisión',
      desc: 'Alcanza al menos 85% de precisión en 60+ intentos',
      effortRequirement: 'Precisión ≥ 85% tras 60 intentos',
    },
    'fares-harakat': {
      title: 'Caballero de las Vocales',
      desc: 'Domina 5 letras árabes completas (15 aciertos cada una)',
      effortRequirement: 'Dominar 5 letras',
    },
    'ameer-madd': {
      title: 'Príncipe del Madd',
      desc: 'Completa 60 lecturas correctas sin fallos',
      effortRequirement: '60 lecturas correctas',
    },
    'kabeer-sukoon': {
      title: 'Experto en Sukoon',
      desc: 'Lee 50 sílabas y palabras con fluidez',
      effortRequirement: '50 lecturas exitosas',
    },
    'qaher-shaddah': {
      title: 'Campeón de Shadda',
      desc: 'Lee 80 elementos con pronunciación clara',
      effortRequirement: '80 lecturas exitosas',
    },
    'raneen-tanween': {
      title: 'Maestro del Tanween',
      desc: 'Distingue las formas de Tanween en 90 lecturas',
      effortRequirement: '90 lecturas exitosas',
    },
    'fares-al-shamsiyya': {
      title: 'Guardián Solar y Lunar',
      desc: 'Completa 100 lecturas dominando la regla de Al-',
      effortRequirement: '100 lecturas exitosas',
    },
    'moseeqa-maqatie': {
      title: 'Virtuoso Silábico',
      desc: 'Lee y analiza 120 elementos con claridad',
      effortRequirement: '120 lecturas exitosas',
    },
    'shoolat-silsila': {
      title: 'Llama Dorada',
      desc: 'Consigue una racha de 15 aciertos seguidos',
      effortRequirement: '15 aciertos seguidos',
    },
    'qitar-saree': {
      title: 'Tren Imparable',
      desc: 'Consigue una racha de 30 lecturas correctas seguidas',
      effortRequirement: '30 aciertos seguidos',
    },
    'muhawala-shajia': {
      title: 'Esfuerzo Valiente',
      desc: 'Supera los 150 intentos de práctica',
      effortRequirement: '150 intentos',
    },
    'sarie-badaha': {
      title: 'Lectura Fluida',
      desc: 'Completa 160 lecturas exitosas con temporizador',
      effortRequirement: '160 lecturas exitosas',
    },
    'as-samid': {
      title: 'Constancia Ejemplar',
      desc: 'Completa 250 intentos de práctica',
      effortRequirement: '250 intentos',
    },
    'al-daoub': {
      title: 'Lector Dedicado',
      desc: 'Completa 400 intentos de lectura interactiva',
      effortRequirement: '400 intentos',
    },
    'tathleel-sooub': {
      title: 'Superador de Retos',
      desc: 'Repasa y domina 15 palabras antes falladas',
      effortRequirement: 'Corregir 15 palabras',
    },
    'najm-alhoroof': {
      title: 'Estrella (Bronce)',
      desc: 'Domina 7 letras árabes completas',
      effortRequirement: 'Dominar 7 letras',
    },
    'faras-alhoroof': {
      title: 'Caballero (Plata)',
      desc: 'Domina 14 letras (¡la mitad del alfabeto!)',
      effortRequirement: 'Dominar 14 letras',
    },
    'qari-zahabi': {
      title: 'Lector Dorado (Oro)',
      desc: 'Domina 21 letras árabes completas',
      effortRequirement: 'Dominar 21 letras',
    },
    'ameer-abjadiyya': {
      title: 'Príncipe del Alfabeto',
      desc: 'Domina 26 letras tras gran dedicación',
      effortRequirement: 'Dominar 26 letras',
    },
    'taj-aldaad': {
      title: 'Corona del Alfabeto Árabe',
      desc: '¡Domina las 28 letras del alfabeto por completo!',
      effortRequirement: 'Dominar las 28 letras',
    },
    'mawsooat-kalimat': {
      title: 'Gran Tesoro Léxico',
      desc: 'Lee más de 200 palabras y sílabas con éxito',
      effortRequirement: '200 lecturas exitosas',
    },
    'safeer-fasaha': {
      title: 'Embajador de la Elocuencia',
      desc: 'Lee más de 500 palabras y sílabas con excelencia',
      effortRequirement: '500 lecturas exitosas',
    },
    'alama-kamila': {
      title: 'Dominio Absoluto',
      desc: 'Alcanza 95%+ de precisión tras 100+ intentos',
      effortRequirement: 'Precisión ≥ 95% tras 100 intentos',
    },
  },
  fr: {
    'khutwat-jaddiyya': {
      title: 'Départ Sérieux',
      desc: 'Lire 25 mots et syllabes avec régularité',
      effortRequirement: '25 lectures réussies requises',
    },
    'batal-nashie': {
      title: 'Jeune Héros de Lecture',
      desc: 'Lire 50 mots et syllabes avec précision',
      effortRequirement: '50 lectures réussies requises',
    },
    'al-muthabir-alwaed': {
      title: 'Persévérant Prometteur',
      desc: 'Réaliser 75 essais d’entraînement avec patience',
      effortRequirement: '75 essais requis',
    },
    'daqqat-mulahaza': {
      title: 'Grande Précision',
      desc: 'Atteindre 85% de précision sur 60+ essais',
      effortRequirement: 'Précision ≥ 85% après 60 essais',
    },
    'fares-harakat': {
      title: 'Chevalier des Voyelles',
      desc: 'Maîtriser 5 lettres arabes complètes (15 réussites chacune)',
      effortRequirement: 'Maîtriser 5 lettres',
    },
    'ameer-madd': {
      title: 'Prince du Madd',
      desc: 'Réussir 60 lectures propres sans faute',
      effortRequirement: '60 lectures réussies',
    },
    'kabeer-sukoon': {
      title: 'Spécialiste du Soukoun',
      desc: 'Lire 50 syllabes avec aisance et fluidité',
      effortRequirement: '50 lectures réussies',
    },
    'qaher-shaddah': {
      title: 'Champion de la Chadda',
      desc: 'Lire 80 éléments avec articulation nette',
      effortRequirement: '80 lectures réussies',
    },
    'raneen-tanween': {
      title: 'Maître du Tanween',
      desc: 'Distinguer les formes de Tanween sur 90 lectures',
      effortRequirement: '90 lectures réussies',
    },
    'fares-al-shamsiyya': {
      title: 'Gardien Solaire & Lunaire',
      desc: 'Réussir 100 lectures en maîtrisant « Al- »',
      effortRequirement: '100 lectures réussies',
    },
    'moseeqa-maqatie': {
      title: 'Virtuose des Syllabes',
      desc: 'Lire et analyser 120 éléments clairement',
      effortRequirement: '120 lectures réussies',
    },
    'shoolat-silsila': {
      title: 'Flamme Dorée',
      desc: 'Obtenir une série de 15 réussites consécutives',
      effortRequirement: '15 bonnes réponses d’affilée',
    },
    'qitar-saree': {
      title: 'Train Inarrêtable',
      desc: 'Réaliser une série de 30 réussites consécutives',
      effortRequirement: '30 bonnes réponses d’affilée',
    },
    'muhawala-shajia': {
      title: 'Bel Effort',
      desc: 'Dépasser 150 essais d’entraînement',
      effortRequirement: '150 essais',
    },
    'sarie-badaha': {
      title: 'Lecture Fluide',
      desc: 'Réussir 160 lectures avec le minuteur',
      effortRequirement: '160 lectures réussies',
    },
    'as-samid': {
      title: 'Apprenant Tenace',
      desc: 'Réaliser 250 essais d’entraînement assidu',
      effortRequirement: '250 essais',
    },
    'al-daoub': {
      title: 'Lecteur Assidu',
      desc: 'Réaliser 400 essais de lecture interactive',
      effortRequirement: '400 essais',
    },
    'tathleel-sooub': {
      title: 'Vainqueur des Difficultés',
      desc: 'Revoir et maîtriser 15 mots manqués',
      effortRequirement: 'Corriger 15 mots',
    },
    'najm-alhoroof': {
      title: 'Étoile des Lettres (Bronze)',
      desc: 'Maîtriser 7 lettres arabes complètes',
      effortRequirement: 'Maîtriser 7 lettres',
    },
    'faras-alhoroof': {
      title: 'Chevalier (Argent)',
      desc: 'Maîtriser 14 lettres (la moitié de l’alphabet !)',
      effortRequirement: 'Maîtriser 14 lettres',
    },
    'qari-zahabi': {
      title: 'Lecteur d’Or (Or)',
      desc: 'Maîtriser 21 lettres arabes complètes',
      effortRequirement: 'Maîtriser 21 lettres',
    },
    'ameer-abjadiyya': {
      title: 'Prince de l’Alphabet',
      desc: 'Maîtriser 26 lettres après un long travail',
      effortRequirement: 'Maîtriser 26 lettres',
    },
    'taj-aldaad': {
      title: 'Couronne de l’Alphabet Arabe',
      desc: 'Maîtriser les 28 lettres arabes au complet !',
      effortRequirement: 'Maîtriser les 28 lettres',
    },
    'mawsooat-kalimat': {
      title: 'Grand Trésor de Mots',
      desc: 'Lire plus de 200 mots et syllabes avec succès',
      effortRequirement: '200 lectures réussies',
    },
    'safeer-fasaha': {
      title: 'Ambassadeur d’Éloquence',
      desc: 'Lire plus de 500 mots et syllabes avec brio',
      effortRequirement: '500 lectures réussies',
    },
    'alama-kamila': {
      title: 'Maîtrise Absolue',
      desc: 'Atteindre 95%+ de précision sur 100+ essais',
      effortRequirement: 'Précision ≥ 95% après 100 essais',
    },
  },
};

export function computeEncouragementBadges(
  ctx: BadgeCalculationContext,
  lang: UiLanguage = 'ar'
): EncouragementBadge[] {
  const { totalSuccessCount, totalAttempts, masteredLetterCount, currentStreak, missedResolvedCount = 0 } = ctx;
  const accuracy = totalAttempts > 0 ? Math.round((totalSuccessCount / totalAttempts) * 100) : 0;

  const rawBadges: Array<
    Omit<EncouragementBadge, 'currentCount' | 'earned'> & { calcCurrent: () => number }
  > = [
    // 1. أوسمة البدايات والخطوات الأولى (تتطلب جهداً حقيقياً من البداية)
    {
      id: 'khutwat-jaddiyya',
      category: 'beginner',
      categoryLabel: 'البدايات والخطوات الأولى',
      title: 'خطوة الانطلاق الجاد',
      desc: 'قراءة 25 كلمة ومقطعاً بنجاح بعد تدريب متواصل',
      effortRequirement: 'يتطلب قراءة 25 عنصراً صحيحاً',
      icon: '🚀',
      targetCount: 25,
      calcCurrent: () => totalSuccessCount,
      colorClass: 'from-pink-500 to-rose-600',
      tier: 'bronze',
    },
    {
      id: 'batal-nashie',
      category: 'beginner',
      categoryLabel: 'البدايات والخطوات الأولى',
      title: 'بطل القراءة الصاعد',
      desc: 'قراءة 50 كلمة ومقطعاً بنجاح تام وإتقان',
      effortRequirement: 'يتطلب قراءة 50 عنصراً صحيحاً',
      icon: '🌱',
      targetCount: 50,
      calcCurrent: () => totalSuccessCount,
      colorClass: 'from-emerald-500 to-teal-600',
      tier: 'bronze',
    },
    {
      id: 'al-muthabir-alwaed',
      category: 'beginner',
      categoryLabel: 'البدايات والخطوات الأولى',
      title: 'المثابر الواعد',
      desc: 'إنجاز 75 محاولة تدريبية بروح الصبر والاجتهاد',
      effortRequirement: 'يتطلب 75 محاولة تدريبية جادة',
      icon: '🛡️',
      targetCount: 75,
      calcCurrent: () => totalAttempts,
      colorClass: 'from-amber-500 to-yellow-600',
      tier: 'bronze',
    },
    {
      id: 'daqqat-mulahaza',
      category: 'beginner',
      categoryLabel: 'البدايات والخطوات الأولى',
      title: 'دقة الملاحظة والتركيز',
      desc: 'تحقيق نسبة دقة 85% مع إنجاز ما لا يقل عن 60 محاولة',
      effortRequirement: 'دقة ≥ 85% بعد 60 محاولة تدريب',
      icon: '🎯',
      targetCount: 85,
      calcCurrent: () => (totalAttempts >= 60 ? accuracy : Math.round((totalAttempts / 60) * accuracy)),
      colorClass: 'from-sky-500 to-blue-600',
      tier: 'silver',
    },

    // 2. أوسمة المهارات القرائية الصعبة والمتخصصة (تحتاج جهداً مكثفاً)
    {
      id: 'fares-harakat',
      category: 'skills',
      categoryLabel: 'المهارات القرائية',
      title: 'فارس الحركات الثلاث المتقن',
      desc: 'إتقان حركات 5 حروف هجائية كاملة (15 نجاحاً لكل حرف)',
      effortRequirement: 'إتقان 5 حروف كاملة بحركاتها',
      icon: '⚡',
      targetCount: 5,
      calcCurrent: () => masteredLetterCount,
      colorClass: 'from-amber-500 to-orange-600',
      tier: 'silver',
    },
    {
      id: 'ameer-madd',
      category: 'skills',
      categoryLabel: 'المهارات القرائية',
      title: 'أمير المدود الطويلة',
      desc: 'قراءة 60 مقطع مد (ألف، واو، ياء) بدون أخطاء',
      effortRequirement: 'إنجاز 60 قراءة صحيحة لمقاطع المد',
      icon: '🌊',
      targetCount: 60,
      calcCurrent: () => totalSuccessCount,
      colorClass: 'from-blue-500 to-cyan-600',
      tier: 'silver',
    },
    {
      id: 'kabeer-sukoon',
      category: 'skills',
      categoryLabel: 'المهارات القرائية',
      title: 'خبير المقاطع الساكنة الصعبة',
      desc: 'قراءة 50 مقطعاً ساكناً مع ما قبله بسلاسة وفصاحة',
      effortRequirement: 'قراءة 50 مقطعاً ساكناً بنجاح',
      icon: '💎',
      targetCount: 50,
      calcCurrent: () => totalSuccessCount,
      colorClass: 'from-indigo-500 to-violet-600',
      tier: 'silver',
    },
    {
      id: 'qaher-shaddah',
      category: 'skills',
      categoryLabel: 'المهارات القرائية',
      title: 'قاهر الحرف المشدد والتضعيف',
      desc: 'قراءة 80 كلمة ومقطعاً مشدداً مع فك التضعيف بطلاقة',
      effortRequirement: 'قراءة 80 عنصراً مشدداً بنجاح',
      icon: '🦁',
      targetCount: 80,
      calcCurrent: () => totalSuccessCount,
      colorClass: 'from-rose-500 to-red-600',
      tier: 'gold',
    },
    {
      id: 'raneen-tanween',
      category: 'skills',
      categoryLabel: 'المهارات القرائية',
      title: 'رنين التنوين العذب',
      desc: 'التمييز الدقيق بين أنواع التنوين عبر قراءة 90 كلمة منونة',
      effortRequirement: 'قراءة 90 كلمة منونة بنجاح',
      icon: '🔔',
      targetCount: 90,
      calcCurrent: () => totalSuccessCount,
      colorClass: 'from-purple-500 to-fuchsia-600',
      tier: 'gold',
    },
    {
      id: 'fares-al-shamsiyya',
      category: 'skills',
      categoryLabel: 'المهارات القرائية',
      title: 'حارس الشمسية والقمرية',
      desc: 'قراءة 100 كلمة من كلمات الـ التعريف الشمسية والقمرية',
      effortRequirement: 'قراءة 100 كلمة تشمل الـ التعريف',
      icon: '☀️🌙',
      targetCount: 100,
      calcCurrent: () => totalSuccessCount,
      colorClass: 'from-amber-500 to-yellow-500',
      tier: 'gold',
    },
    {
      id: 'moseeqa-maqatie',
      category: 'skills',
      categoryLabel: 'المهارات القرائية',
      title: 'فصيح النطق وموسيقى المقاطع',
      desc: 'قراءة وتحليل 120 مقطعاً صوتياً بنجاح وبصوت فصيح',
      effortRequirement: 'قراءة وتحليل 120 مقطعاً صوتياً',
      icon: '🎶',
      targetCount: 120,
      calcCurrent: () => totalSuccessCount,
      colorClass: 'from-teal-500 to-emerald-600',
      tier: 'gold',
    },

    // 3. أوسمة المثابرة والتحدي والسرعة (سلاسل طويلة ومجهود شاق)
    {
      id: 'shoolat-silsila',
      category: 'perseverance',
      categoryLabel: 'المثابرة والتحدي',
      title: 'شعلة الاستمرار الذهبية',
      desc: 'تحقيق سلسلة قراءة متتالية لـ 15 كلمة دون أي تعثر',
      effortRequirement: 'سلسلة 15 إجابة صحيحة متتالية دون خطأ',
      icon: '🔥',
      targetCount: 15,
      calcCurrent: () => currentStreak,
      colorClass: 'from-orange-500 to-amber-600',
      tier: 'silver',
    },
    {
      id: 'qitar-saree',
      category: 'perseverance',
      categoryLabel: 'المثابرة والتحدي',
      title: 'قطار الإتقان الخارق',
      desc: 'تحقيق سلسلة مذهلة من 30 قراءة صحيحة متتالية دون خطأ',
      effortRequirement: 'سلسلة 30 إجابة متتالية دون أي تعثر',
      icon: '🚂',
      targetCount: 30,
      calcCurrent: () => currentStreak,
      colorClass: 'from-rose-600 to-orange-600',
      tier: 'diamond',
    },
    {
      id: 'muhawala-shajia',
      category: 'perseverance',
      categoryLabel: 'المثابرة والتحدي',
      title: 'المحاولة الشجاعة الصبورة',
      desc: 'تجاوز 150 محاولة تدريبية بروح الإصرار والتحدي',
      effortRequirement: 'إنجاز 150 محاولة قراءة وتدريب',
      icon: '🛡️',
      targetCount: 150,
      calcCurrent: () => totalAttempts,
      colorClass: 'from-slate-600 to-zinc-700',
      tier: 'silver',
    },
    {
      id: 'sarie-badaha',
      category: 'perseverance',
      categoryLabel: 'المثابرة والتحدي',
      title: 'سريع البديهة والطلاقة',
      desc: 'قراءة 160 كلمة ومقطعاً بنجاح مع مراعاة المؤقت',
      effortRequirement: 'قراءة 160 عنصراً بنجاح مع المؤقت',
      icon: '🚀',
      targetCount: 160,
      calcCurrent: () => totalSuccessCount,
      colorClass: 'from-blue-600 to-indigo-700',
      tier: 'gold',
    },
    {
      id: 'as-samid',
      category: 'perseverance',
      categoryLabel: 'المثابرة والتحدي',
      title: 'الصامد المتفوق',
      desc: 'إنجاز 250 محاولة تدريبية متميزة بكل عزم',
      effortRequirement: 'إنجاز 250 محاولة تدريبية جادة',
      icon: '💪',
      targetCount: 250,
      calcCurrent: () => totalAttempts,
      colorClass: 'from-amber-600 to-yellow-700',
      tier: 'gold',
    },
    {
      id: 'al-daoub',
      category: 'perseverance',
      categoryLabel: 'المثابرة والتحدي',
      title: 'القارئ الدؤوب',
      desc: 'إنجاز 400 محاولة قراءة وتفاعل تدريبي مثمر ومجهود شاق',
      effortRequirement: 'إنجاز 400 محاولة تدريبية وممارسة حقيقية',
      icon: '⏳',
      targetCount: 400,
      calcCurrent: () => totalAttempts,
      colorClass: 'from-cyan-600 to-blue-700',
      tier: 'diamond',
    },
    {
      id: 'tathleel-sooub',
      category: 'perseverance',
      categoryLabel: 'المثابرة والتحدي',
      title: 'بطل تذليل الصعاب وتصحيح العثرات',
      desc: 'مراجعة وتصحيح وتجاوز 15 كلمة من كلمات التعثّر',
      effortRequirement: 'تصحيح وإتقان 15 كلمة متعثرة',
      icon: '🏅',
      targetCount: 15,
      calcCurrent: () => missedResolvedCount,
      colorClass: 'from-emerald-600 to-teal-700',
      tier: 'gold',
    },

    // 4. أوسمة التتويج وإتقان الحروف (إنجازات رفيعة بعد كفاح طويل)
    {
      id: 'najm-alhoroof',
      category: 'mastery',
      categoryLabel: 'التتويج والختام',
      title: 'نجم الحروف (المستوى البرونزي)',
      desc: 'إتقان 7 حروف هجائية كاملة (15 قراءة صحيحة لكل حرف)',
      effortRequirement: 'إتقان 7 حروف هجائية كاملة',
      icon: '🥉',
      targetCount: 7,
      calcCurrent: () => masteredLetterCount,
      colorClass: 'from-amber-700 to-amber-900',
      tier: 'bronze',
    },
    {
      id: 'faras-alhoroof',
      category: 'mastery',
      categoryLabel: 'التتويج والختام',
      title: 'فارس الحروف (المستوى الفضي)',
      desc: 'إتقان 14 حرفاً من حروف الهجاء (نصف حروف الأبجدية!)',
      effortRequirement: 'إتقان 14 حرفاً هجائياً كاملاً',
      icon: '🥈',
      targetCount: 14,
      calcCurrent: () => masteredLetterCount,
      colorClass: 'from-slate-400 to-slate-600',
      tier: 'silver',
    },
    {
      id: 'qari-zahabi',
      category: 'mastery',
      categoryLabel: 'التتويج والختام',
      title: 'القارئ الذهبي (المستوى الذهبي)',
      desc: 'إتقان 21 حرفاً من حروف الهجاء بجدارة واستحقاق',
      effortRequirement: 'إتقان 21 حرفاً هجائياً كاملاً',
      icon: '🥇',
      targetCount: 21,
      calcCurrent: () => masteredLetterCount,
      colorClass: 'from-yellow-400 to-amber-600',
      tier: 'gold',
    },
    {
      id: 'ameer-abjadiyya',
      category: 'mastery',
      categoryLabel: 'التتويج والختام',
      title: 'أمير الأبجدية (المستوى البلاتيني)',
      desc: 'إتقان 26 حرفاً من حروف الهجاء العربية بعد تدريب طويل',
      effortRequirement: 'إتقان 26 حرفاً هجائياً كاملاً',
      icon: '💠',
      targetCount: 26,
      calcCurrent: () => masteredLetterCount,
      colorClass: 'from-indigo-400 via-sky-400 to-blue-600',
      tier: 'diamond',
    },
    {
      id: 'taj-aldaad',
      category: 'mastery',
      categoryLabel: 'التتويج والختام',
      title: 'سلطان لغة الضاد (التاج الماسي الأسطوري)',
      desc: 'إتقان جميع حروف الهجاء الـ 28 كاملة دون استثناء!',
      effortRequirement: 'إتقان كافة حروف الهجاء الـ 28 كاملة',
      icon: '👑',
      targetCount: 28,
      calcCurrent: () => masteredLetterCount,
      colorClass: 'from-amber-400 via-yellow-300 to-amber-600',
      tier: 'legendary',
    },
    {
      id: 'mawsooat-kalimat',
      category: 'mastery',
      categoryLabel: 'التتويج والختام',
      title: 'خزانة المفردات العظمى',
      desc: 'قراءة أكثر من 200 كلمة ومقطع صحيح بإتقان',
      effortRequirement: 'قراءة 200 كلمة ومقطع بنجاح تام',
      icon: '📚',
      targetCount: 200,
      calcCurrent: () => totalSuccessCount,
      colorClass: 'from-emerald-600 to-teal-800',
      tier: 'gold',
    },
    {
      id: 'safeer-fasaha',
      category: 'mastery',
      categoryLabel: 'التتويج والختام',
      title: 'سفير الفصاحة والبيان',
      desc: 'قراءة أكثر من 500 كلمة ومقطع بنجاح باهر ومجهود طويل',
      effortRequirement: 'قراءة 500 كلمة ومقطع بنجاح باهر',
      icon: '📜',
      targetCount: 500,
      calcCurrent: () => totalSuccessCount,
      colorClass: 'from-indigo-600 to-purple-800',
      tier: 'diamond',
    },
    {
      id: 'alama-kamila',
      category: 'mastery',
      categoryLabel: 'التتويج والختام',
      title: 'العلامة الكاملة والإتقان المطلق',
      desc: 'تحقيق نسبة إتقان 95% فأكثر بعد إنجاز ما لا يقل عن 100 محاولة',
      effortRequirement: 'دقة ≥ 95% بعد 100 محاولة قراءة',
      icon: '🏆',
      targetCount: 95,
      calcCurrent: () => (totalAttempts >= 100 ? accuracy : Math.round((totalAttempts / 100) * accuracy)),
      colorClass: 'from-fuchsia-600 to-rose-600',
      tier: 'legendary',
    },
  ];

  const localizedMap = lang !== 'ar' ? BADGE_TRANSLATIONS[lang] : null;

  return rawBadges.map((b) => {
    const current = b.calcCurrent();
    const earned = current >= b.targetCount;
    const translated = localizedMap?.[b.id];
    return {
      id: b.id,
      category: b.category,
      categoryLabel: b.categoryLabel,
      title: translated?.title || b.title,
      desc: translated?.desc || b.desc,
      effortRequirement: translated?.effortRequirement || b.effortRequirement,
      icon: b.icon,
      targetCount: b.targetCount,
      currentCount: Math.min(current, b.targetCount),
      earned,
      colorClass: b.colorClass,
      tier: b.tier,
    };
  });
}
