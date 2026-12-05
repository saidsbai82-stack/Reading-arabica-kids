/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UiLanguage = 'ar' | 'en' | 'es' | 'fr';

export interface LanguageOption {
  code: UiLanguage;
  nativeName: string;
  shortLabel: string;
  dir: 'rtl' | 'ltr';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'ar', nativeName: 'العربية', shortLabel: 'AR', dir: 'rtl' },
  { code: 'en', nativeName: 'English', shortLabel: 'EN', dir: 'ltr' },
  { code: 'es', nativeName: 'Español', shortLabel: 'ES', dir: 'ltr' },
  { code: 'fr', nativeName: 'Français', shortLabel: 'FR', dir: 'ltr' },
];

export type AccessErrorCode =
  | 'AUTH_REQUIRED'
  | 'INVALID_CODE_FORMAT'
  | 'CODE_NOT_FOUND'
  | 'CODE_REVOKED'
  | 'CODE_EXHAUSTED'
  | 'ALREADY_REJECTED'
  | 'CODE_EXISTS'
  | 'INVALID_EMAIL';

export interface AppTranslations {
  appTitle: string;
  appSubtitle: string;
  languageName: string;
  languageMenuTitle: string;
  stages: {
    word: string;
    syllable: string;
    haraka: string;
    madd: string;
    tanween: string;
  };
  ofLabel: string;
  header: {
    letterTooltip: string;
    profileTooltip: string;
    profileNameTooltip: string;
    fontTooltip: string;
    darkModeToDay: string;
    darkModeToNight: string;
    fullscreenExit: string;
    fullscreenEnter: string;
    audioTooltip: string;
    audioPanelTitle: string;
    audioMutedBtn: string;
    audioActiveBtn: string;
    speechRateLabel: string;
    speechRateSlow: string;
    speechRateNormal: string;
    speechRateFast: string;
    helpTooltip: string;
    adminTooltip: string;
    accountTooltip: string;
    googleAccountFallback: string;
    manageAccessBtn: string;
    signOutBtn: string;
    unlockFullTooltip: string;
    guestBannerPrefix: string;
    guestBannerLetters: string;
    guestBannerSuffix: string;
    unlockAllLettersBtn: string;
  };
  letterSelector: {
    title: string;
    closeAria: string;
    targetSkill: string;
    skillHaraka: string;
    skillMadd: string;
    skillTanween: string;
    skillSyllable: string;
    skillWord: string;
    skillTexts: string;
    alphabetHeading: string;
    sunLetter: string;
    moonLetter: string;
    letterPrefix: string;
    fullVersionOnlySuffix: string;
    freeBadge: string;
    guestFooterPrefix: string;
    guestFooterDal: string;
    guestFooterAnd: string;
    guestFooterMeem: string;
    guestFooterOnly: string;
    masteredFooterPrefix: string;
    masteredFooterOf: string;
    masteredFooterLetters: string;
  };
  flashcard: {
    prevTitle: string;
    nextTitle: string;
    tapToListen: string;
    listenFullWord: string;
    listenSyllablePrefix: string;
    correctTitle: string;
    hideBreakdown: string;
    showBreakdown: string;
    speakTitle: string;
    incorrectTitle: string;
  };
  timer: {
    secShort: string;
    resetTitle: string;
    displayDuration: string;
    secondsUnit: string;
    decreaseTime: string;
    increaseTime: string;
    pause: string;
    autoPlay: string;
  };
  evalBar: {
    reviewMissed: string;
    progressBadges: string;
    settings: string;
  };
  authGate: {
    verifyingAccount: string;
    googleOnlyTitle: string;
    googleOnlyDesc: string;
    signInWithGoogle: string;
    openingSignIn: string;
    orTryFree: string;
    guestBtnTitle: string;
    guestBtnSubtitle: string;
    contactForCode: string;
    googleUserFallback: string;
    switchAccount: string;
    enterWithCodeTitle: string;
    enterWithCodeDesc: string;
    enterCodeBtn: string;
    enterCodeMissing: string;
    codeActivatedSuccess: string;
    codeVerifyFailed: string;
    orSeparator: string;
    pendingTitle: string;
    pendingDescPrefix: string;
    pendingDescSuffix: string;
    sentNotePrefix: string;
    rejectedTitle: string;
    rejectedDescPrefix: string;
    requestAccessTitle: string;
    requestAccessDescPrefix: string;
    requestAccessDescSuffix: string;
    requestNotePlaceholder: string;
    sendRequestBtn: string;
    requestSentSuccess: string;
    requestSendFailed: string;
    tryGuestNowBtn: string;
    verifiedEmailNotice: string;
    popupClosed: string;
    popupBlocked: string;
    networkFailed: string;
    unauthorizedDomain: string;
    signInGenericError: string;
  };
  adminModal: {
    title: string;
    closeAria: string;
    tabCodes: string;
    tabUsers: string;
    tabPreapproved: string;
    createCodeHeading: string;
    recipientLabel: string;
    recipientPlaceholder: string;
    customCodeLabel: string;
    usesLabel: string;
    oneUse: string;
    usesSuffix: string;
    generateCodeBtn: string;
    codeCreateFailed: string;
    codeCreatedSuccess: string;
    copiedBtn: string;
    copyCodeBtn: string;
    noCodesYet: string;
    statusActive: string;
    statusUsed: string;
    statusRevoked: string;
    usagePrefix: string;
    descriptionPrefix: string;
    copyCodeTitle: string;
    activateBtn: string;
    disableBtn: string;
    deleteCodeTitle: string;
    noUsersYet: string;
    userFallback: string;
    statusApproved: string;
    statusPending: string;
    statusRejected: string;
    sourceCode: string;
    sourcePreapproved: string;
    sourceAdmin: string;
    sourceRequest: string;
    notePrefix: string;
    allowEntryBtn: string;
    stopBtn: string;
    rejectBtn: string;
    deleteRecordTitle: string;
    preapproveHeading: string;
    preapproveDesc: string;
    emailPlaceholder: string;
    emailNotePlaceholder: string;
    addEmailBtn: string;
    addEmailFailed: string;
    addEmailSuccessPrefix: string;
    addEmailSuccessSuffix: string;
    noPreapprovalsYet: string;
    statusClaimed: string;
    statusReady: string;
    revokeBtn: string;
    deleteBtnTitle: string;
    closeBtn: string;
  };
  settingsModal: {
    title: string;
    languageLabel: string;
    languageDesc: string;
    soundEffectsTitle: string;
    soundEffectsDesc: string;
    autoSpeakTitle: string;
    autoSpeakDesc: string;
    speechSpeedTitle: string;
    speechSpeedDesc: string;
    speedSlow: string;
    speedNormal: string;
    speedFast: string;
    colorCodingTitle: string;
    colorCodingDesc: string;
    fontTitle: string;
    fontDesc: string;
    changeFontBtn: string;
    guestModeTitle: string;
    guestModeDesc: string;
    unlockAllBtn: string;
    connectedGoogleTitle: string;
    codesApprovalsBtn: string;
    signOutShortBtn: string;
    saveAndCloseBtn: string;
  };
  fontModal: {
    title: string;
    subtitle: string;
    closeAria: string;
    previewLabel: string;
    appliedNote: string;
    confirmBtn: string;
    fonts: Record<string, { badge: string; description: string }>;
  };
  missedModal: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    introDesc: string;
    listenItemPrefix: string;
    listenTitle: string;
    markMasteredTitle: string;
    clearListBtn: string;
    startPracticeBtn: string;
  };
  progressModal: {
    title: string;
    earnedCounterSuffix: string;
    subtitle: string;
    closeAria: string;
    kpiSuccess: string;
    kpiAccuracy: string;
    kpiMastered: string;
    kpiBadges: string;
    mapTitle: string;
    mapOf28: string;
    mapRequirement: string;
    masteredTag: string;
    itemsMasteredTooltip: string;
    badgesSectionTitle: string;
    badgesSectionSuffix: string;
    badgesSectionSubtitle: string;
    tabAll: string;
    tabEarned: string;
    tabBeginner: string;
    tabSkills: string;
    tabPerseverance: string;
    tabMastery: string;
    earnedBadgeStatus: string;
    inProgressStatus: string;
    requirementLabel: string;
    completedEffort: string;
    progressLabel: string;
    resetConfirm: string;
    resetStatsBtn: string;
    continueBtn: string;
    tiers: {
      bronze: string;
      silver: string;
      gold: string;
      diamond: string;
      legendary: string;
    };
  };
  studentModal: {
    title: string;
    subtitle: string;
    closeAria: string;
    activeNow: string;
    editTooltip: string;
    addNewTitle: string;
    editTitle: string;
    cancelBtn: string;
    nameLabel: string;
    namePlaceholder: string;
    schoolLabel: string;
    schoolPlaceholder: string;
    defaultSchool: string;
    avatarLabel: string;
    boy: string;
    girl: string;
    realPhoto: string;
    realPhotoDone: string;
    realPhotoSelected: string;
    changePhotoBtn: string;
    invalidImageError: string;
    missingNameError: string;
    addStudentBtn: string;
    saveChangesBtn: string;
    registeredListPrefix: string;
    registerNewBtn: string;
    activeTag: string;
    editInfoTooltip: string;
    deleteConfirmPrefix: string;
    deleteTooltip: string;
    closeBtn: string;
  };
  helpModal: {
    title: string;
    subtitle: string;
    closeAria: string;
    contactTitle: string;
    contactPill: string;
    contactDesc: string;
    copiedBtn: string;
    copyEmailBtn: string;
    copiedNote: string;
    welcomeTitle: string;
    welcomeDesc: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Item1Title: string;
    step2Item1Desc: string;
    step2Item2Title: string;
    step2Item2Desc: string;
    step2Item3Title: string;
    step2Item3Desc: string;
    step3Title: string;
    step3Listen: string;
    step3Syllables: string;
    step3Correct: string;
    step3Wrong: string;
    step4Title: string;
    step4Desc: string;
    gotItBtn: string;
  };
  workspace: {
    focusedPracticeBannerPrefix: string;
    focusedPracticeBannerSuffix: string;
    returnToLessonBtn: string;
    newBadgeToastHeader: string;
    viewBadgesBtn: string;
    lockedLetterFullNoticePrefix: string;
    lockedLetterFullNoticeMiddle: string;
    lockedLetterDal: string;
    lockedLetterAnd: string;
    lockedLetterMeem: string;
    lockedLetterFullNoticeEnd: string;
    unlockAllFullBtn: string;
    continueGuestBtn: string;
    guestFreeLabel: string;
  };
  errorBoundary: {
    title: string;
    genericError: string;
    permissionError: string;
    offlineError: string;
    retryBtn: string;
    switchAccountBtn: string;
  };
  errors: Record<AccessErrorCode, string>;
}

export const TRANSLATIONS: Record<UiLanguage, AppTranslations> = {
  ar: {
    appTitle: 'لعبة القراءة التفاعلية',
    appSubtitle: 'رحلة ممتعة لتعلّم قراءة الحروف والكلمات العربية',
    languageName: 'العربية',
    languageMenuTitle: 'لغة الواجهة',
    stages: {
      word: 'الكلمة',
      syllable: 'المقطع',
      haraka: 'الحركة',
      madd: 'المد',
      tanween: 'التنوين',
    },
    ofLabel: 'من',
    header: {
      letterTooltip: 'الحرف',
      profileTooltip: 'الملف الشخصي',
      profileNameTooltip: 'الملف الشخصي:',
      fontTooltip: 'نوع الخط',
      darkModeToDay: 'الوضع النهاري',
      darkModeToNight: 'الوضع الليلي',
      fullscreenExit: 'الخروج من ملء الشاشة',
      fullscreenEnter: 'تكبير الشاشة',
      audioTooltip: 'كتم الصوت والتحكم بدرجته وسرعته',
      audioPanelTitle: 'التحكم في الصوت والنطق',
      audioMutedBtn: 'الصوت مكتوم (انقر للتفعيل)',
      audioActiveBtn: 'الصوت مُفعّل (انقر للكتم)',
      speechRateLabel: 'درجة سرعة النطق:',
      speechRateSlow: '0.5x (بطيء جداً)',
      speechRateNormal: '0.85x (مناسب للتعلم)',
      speechRateFast: '1.3x (سريع)',
      helpTooltip: 'معلومات وإرشادات التطبيق',
      adminTooltip: 'إدارة الدخول والأكواد',
      accountTooltip: 'حساب جوجل',
      googleAccountFallback: 'حساب جوجل',
      manageAccessBtn: 'إدارة الأكواد والموافقات',
      signOutBtn: 'تسجيل الخروج',
      unlockFullTooltip: 'تسجيل الدخول أو إدخال كود لفتح كل الحروف',
      guestBannerPrefix: '🎁 وضع الزائر المجاني: متاح حرفا',
      guestBannerLetters: 'الدال (د) والميم (م)',
      guestBannerSuffix: 'فقط',
      unlockAllLettersBtn: 'فتح كل الحروف',
    },
    letterSelector: {
      title: 'اختر الحرف المستهدف',
      closeAria: 'إغلاق القائمة',
      targetSkill: 'المهارة المستهدفة:',
      skillHaraka: 'الحركة',
      skillMadd: 'المد',
      skillTanween: 'التنوين',
      skillSyllable: 'مقطع صوتي 🧩',
      skillWord: 'قراءة كلمات 📖',
      skillTexts: 'قراءة نصوص',
      alphabetHeading: 'الحروف الهجائية:',
      sunLetter: '☀️ حرف شمسي',
      moonLetter: '🌙 حرف قمري',
      letterPrefix: 'حرف',
      fullVersionOnlySuffix: '(متاح في النسخة الكاملة)',
      freeBadge: 'مجاني',
      guestFooterPrefix: 'وضع الزائر المجاني: متاح حرفا',
      guestFooterDal: 'الدال (د)',
      guestFooterAnd: 'و',
      guestFooterMeem: 'الميم (م)',
      guestFooterOnly: 'فقط',
      masteredFooterPrefix: 'تم إتقان',
      masteredFooterOf: 'من',
      masteredFooterLetters: 'حرفاً',
    },
    flashcard: {
      prevTitle: 'العنصر السابق (رجوع لليمين)',
      nextTitle: 'العنصر التالي (تقدم لليسار)',
      tapToListen: 'اضغط للاستماع إلى النطق',
      listenFullWord: 'استمع للكلمة كاملة',
      listenSyllablePrefix: 'استمع للمقطع فقط:',
      correctTitle: 'صحيح',
      hideBreakdown: 'إخفاء المقاطع',
      showBreakdown: 'عرض المقاطع',
      speakTitle: 'قراءة / استماع',
      incorrectTitle: 'خطأ',
    },
    timer: {
      secShort: 'ث',
      resetTitle: 'إعادة ضبط العداد',
      displayDuration: 'مدة العرض:',
      secondsUnit: 'ثوانٍ',
      decreaseTime: 'تقليل الوقت',
      increaseTime: 'زيادة الوقت',
      pause: 'إيقاف مؤقت',
      autoPlay: 'تشغيل تلقائي',
    },
    evalBar: {
      reviewMissed: 'مراجعة كلمات التعثّر',
      progressBadges: 'التقدّم والأوسمة',
      settings: 'إعدادات',
    },
    authGate: {
      verifyingAccount: 'جاري التحقق من الحساب والصلاحيات...',
      googleOnlyTitle: 'الدخول متاح بحساب جوجل',
      googleOnlyDesc:
        'سجّل الدخول بحسابك في جوجل، ثم أدخل كود الدخول الذي أرسلناه لك أو اطلب السماح بالدخول مباشرة.',
      signInWithGoogle: 'تسجيل الدخول بحساب جوجل',
      openingSignIn: 'جاري فتح تسجيل الدخول...',
      orTryFree: 'أو جرّب التطبيق مجاناً',
      guestBtnTitle: 'دخول الزوار مجاناً (حرفا الدال والميم)',
      guestBtnSubtitle: 'شاهد واختبر جميع مراحل القراءة والنطق لحرفي (د) و(م) بدون تسجيل',
      contactForCode: 'للتواصل وطلب كود الدخول:',
      googleUserFallback: 'مستخدم جوجل',
      switchAccount: 'تغيير الحساب',
      enterWithCodeTitle: 'الدخول بواسطة كود',
      enterWithCodeDesc: 'إذا حصلت على كود دخول من الإدارة، أدخله هنا ليُفتح التطبيق فوراً:',
      enterCodeBtn: 'تفعيل الكود والدخول',
      enterCodeMissing: 'يرجى إدخال كود الدخول أولاً.',
      codeActivatedSuccess: 'تم تفعيل الكود بنجاح! جارٍ فتح التطبيق...',
      codeVerifyFailed: 'تعذّر التحقق من الكود حالياً. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.',
      orSeparator: 'أو',
      pendingTitle: 'طلبك قيد مراجعة الإدارة',
      pendingDescPrefix: 'بمجرد موافقة المسؤول (',
      pendingDescSuffix: ') على حسابك، سيُفتح التطبيق تلقائياً على هذه الصفحة.',
      sentNotePrefix: 'ملاحظتك المرسلة:',
      rejectedTitle: 'لم تتم الموافقة على هذا الحساب حالياً',
      rejectedDescPrefix: 'يمكنك إدخال كود دخول صالح في الأعلى أو التواصل عبر البريد',
      requestAccessTitle: 'طلب السماح بالدخول بدون كود',
      requestAccessDescPrefix: 'أرسل طلبك لصاحب التطبيق (',
      requestAccessDescSuffix: ') ليسمح لبريدك بالدخول:',
      requestNotePlaceholder: 'اكتب اسمك أو اسم الطالب (اختياري)',
      sendRequestBtn: 'إرسال طلب السماح بالدخول',
      requestSentSuccess: 'تم إرسال طلبك بنجاح! سيفتح التطبيق تلقائياً فور موافقة الإدارة.',
      requestSendFailed: 'تعذّر إرسال الطلب حالياً. حاول مرة أخرى بعد قليل.',
      tryGuestNowBtn: 'أو تجربة الزوار مجاناً الآن (حرفا الدال والميم)',
      verifiedEmailNotice: 'يرجى استخدام حساب جوجل ببريد إلكتروني موثّق للدخول.',
      popupClosed: 'تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية.',
      popupBlocked: 'تم حظر النافذة المنبثقة من المتصفح. اسمح بالنوافذ المنبثقة ثم أعد المحاولة.',
      networkFailed: 'تعذّر الاتصال بالإنترنت. تحقق من الشبكة وحاول مجدداً.',
      unauthorizedDomain: 'هذا النطاق غير مضاف في إعدادات تسجيل الدخول بعد.',
      signInGenericError: 'تعذّر تسجيل الدخول بحساب جوجل. يرجى المحاولة مرة أخرى.',
    },
    adminModal: {
      title: 'إدارة الدخول والأكواد',
      closeAria: 'إغلاق',
      tabCodes: 'أكواد الدخول',
      tabUsers: 'المستخدمون',
      tabPreapproved: 'سماح مسبق',
      createCodeHeading: 'إنشاء كود دخول لإرساله للطلاب',
      recipientLabel: 'اسم المستلم أو الوصف (اختياري)',
      recipientPlaceholder: 'مثال: الطالب عمر',
      customCodeLabel: 'كود مخصص بالإنجليزية (أو اتركه تلقائياً)',
      usesLabel: 'عدد الاستخدامات:',
      oneUse: 'مرة واحدة',
      usesSuffix: 'مرات',
      generateCodeBtn: 'توليد كود جديد',
      codeCreateFailed: 'تعذّر إنشاء الكود حالياً، حاول مرة أخرى.',
      codeCreatedSuccess: 'تم إنشاء الكود بنجاح:',
      copiedBtn: 'تم النسخ',
      copyCodeBtn: 'نسخ الكود',
      noCodesYet: 'لم تقم بإنشاء أي أكواد دخول بعد.',
      statusActive: 'نشط',
      statusUsed: 'مُستهلك',
      statusRevoked: 'ملغى',
      usagePrefix: 'الاستخدام:',
      descriptionPrefix: 'الوصف:',
      copyCodeTitle: 'نسخ الكود',
      activateBtn: 'تفعيل',
      disableBtn: 'إيقاف',
      deleteCodeTitle: 'حذف الكود',
      noUsersYet: 'لا توجد طلبات دخول أو مستخدمون مسجلون حالياً.',
      userFallback: 'مستخدم',
      statusApproved: 'مسموح له',
      statusPending: 'بانتظار الموافقة',
      statusRejected: 'مرفوض',
      sourceCode: 'عبر كود',
      sourcePreapproved: 'سماح مسبق',
      sourceAdmin: 'موافقة الإدارة',
      sourceRequest: 'طلب دخول',
      notePrefix: 'ملاحظة:',
      allowEntryBtn: 'سماح بالدخول',
      stopBtn: 'إيقاف',
      rejectBtn: 'رفض',
      deleteRecordTitle: 'حذف السجل',
      preapproveHeading: 'السماح لبريد جوجل مسبقاً (بدون كود)',
      preapproveDesc: 'أضف بريد جوجل لأي شخص تريد السماح له، وسيدخل التطبيق تلقائياً بمجرد تسجيل الدخول:',
      emailPlaceholder: 'student@gmail.com',
      emailNotePlaceholder: 'اسم أو ملاحظة (اختياري)',
      addEmailBtn: 'إضافة البريد لقائمة السماح',
      addEmailFailed: 'تعذّر إضافة البريد حالياً، حاول مرة أخرى.',
      addEmailSuccessPrefix: 'تمت إضافة',
      addEmailSuccessSuffix: 'إلى قائمة السماح المباشر.',
      noPreapprovalsYet: 'لا توجد عناوين بريد مضافة في قائمة السماح المسبق حالياً.',
      statusClaimed: 'تم التفعيل والدخول',
      statusReady: 'جاهز للدخول',
      revokeBtn: 'إلغاء',
      deleteBtnTitle: 'حذف',
      closeBtn: 'إغلاق',
    },
    settingsModal: {
      title: 'إعدادات وتخصيص اللعبة',
      languageLabel: 'لغة واجهة التطبيق',
      languageDesc: 'اختر لغة الأزرار والقوائم (تبقى القراءة العربية كما هي)',
      soundEffectsTitle: 'المؤثرات الصوتية',
      soundEffectsDesc: 'أصوات التشجيع والتحفيز',
      autoSpeakTitle: 'النطق الصوتي التفاعلي',
      autoSpeakDesc: 'نطق الحرف أو الكلمة تلقائياً عند الاختيار',
      speechSpeedTitle: 'سرعة النطق الصوتي',
      speechSpeedDesc: 'نطق هادئ مناسب لتهجئة الطفل',
      speedSlow: 'متأنٍ (0.7x)',
      speedNormal: 'معتدل (0.85x)',
      speedFast: 'سريع (1.0x)',
      colorCodingTitle: 'تلوين الحركات والحرف',
      colorCodingDesc: 'تمييز الحرف باللون الأزرق والحركات بالأحمر',
      fontTitle: 'خط القراءة والتهجئة',
      fontDesc: 'صقال مجلة، ريديكس برو، نسخ، وغيرها',
      changeFontBtn: 'تغيير الخط 👈',
      guestModeTitle: 'وضع الزائر المجاني',
      guestModeDesc: 'متاح حالياً حرفا الدال (د) والميم (م) للتجربة',
      unlockAllBtn: 'دخول / كود لكل الحروف',
      connectedGoogleTitle: 'حساب جوجل المتصل',
      codesApprovalsBtn: 'الأكواد والموافقات',
      signOutShortBtn: 'خروج',
      saveAndCloseBtn: 'حفظ وإغلاق',
    },
    fontModal: {
      title: 'اختيار خط القراءة التعليمي',
      subtitle: 'خطوط سهلة وواضحة لتعليم القراءة والتهجئة',
      closeAria: 'إغلاق',
      previewLabel: 'معاينة الخط المختار حالياً:',
      appliedNote: 'تم تطبيق الخط المختار فوراً على جميع الكلمات والبطاقات',
      confirmBtn: 'تأكيد الخط',
      fonts: {
        sakkal: {
          badge: 'مفضل للمعلمين ⭐',
          description: 'خط مجلة صقال الشهير، واضح ومتزن ومثالي للمناهج المدرسية وقراءة الأطفال',
        },
        readex: {
          badge: 'سهل ومبسط 👶',
          description: 'مصمم خصيصاً لتيسير القراءة السريعة للأطفال وتقليل صعوبات التهجئة',
        },
        noto: {
          badge: 'تشكيل فائق الوضوح ✨',
          description: 'خط نسخ رقمي دقيق يظهر الحركات والتنوين بوضوح تام بدون تداخل',
        },
        amiri: {
          badge: 'نسخ كلاسيكي 📖',
          description: 'خط النسخ الكلاسيكي الأصيل المستخدم في كتب القراءة والمصاحف الشريفة',
        },
        cairo: {
          badge: 'حروف واسعة 👁️',
          description: 'خط حديث بحروف عريضة ومفتوحة تمنح راحة بصرية عالية',
        },
        tajawal: {
          badge: 'ناعم ومريح 🌿',
          description: 'خط نسخي مبسط وناعم ممتاز في البطاقات التعليمية والألواح الذكية',
        },
        almarai: {
          badge: 'محبب للصغار 🎒',
          description: 'خط عربي نقي ومتقن برسم دائري محبب لطلاب الروضة والابتدائي',
        },
        changa: {
          badge: 'عريض وواضح 🎯',
          description: 'خط عريض ذو حضور قوي ممتاز للأطفال ضعاف البصر والسبورة الذكية',
        },
      },
    },
    missedModal: {
      title: 'مراجعة كلمات ومقاطع التعثّر',
      emptyTitle: 'رائع جداً! لا توجد كلمات تعثّر حالياً',
      emptyDesc: 'لقد قرأ الطالب جميع الكلمات والمقاطع ببراعة تامة!',
      introDesc:
        'هذه القائمة تضم العناصر التي واجه الطالب صعوبة في قراءتها. يمكنك الاستماع إليها أو بدء جلسة تدريب مكثفة خاصة بها:',
      listenItemPrefix: 'استماع إلى',
      listenTitle: 'استماع',
      markMasteredTitle: 'تم إتقانها',
      clearListBtn: 'مسح القائمة',
      startPracticeBtn: 'بدء تدريب مركّز على هذه الكلمات',
    },
    progressModal: {
      title: 'سجل الإنجاز وأوسمة التتويج القرائية',
      earnedCounterSuffix: 'وساماً مكتسباً',
      subtitle: 'أوسمة رفيعة تتطلب جهداً طويلاً ومثابرة حقيقية وتُمنح بعد تدريب متواصل',
      closeAria: 'إغلاق',
      kpiSuccess: 'إجمالي المقروء بنجاح',
      kpiAccuracy: 'نسبة الدقة والإتقان',
      kpiMastered: 'الحروف المتقنة (15 نجاحاً)',
      kpiBadges: 'الأوسمة المحققة بجدارة',
      mapTitle: 'خارطة الحروف العربية المكتسبة',
      mapOf28: 'من 28',
      mapRequirement: '⭐ إتقان الحرف يتطلب قراءة 15 عنصراً صحيحاً منه',
      masteredTag: '✓ تام',
      itemsMasteredTooltip: 'عنصراً متقناً',
      badgesSectionTitle: 'أوسمة التحدي والإتقان الرفيعة',
      badgesSectionSuffix: 'وساماً استحقاقياً',
      badgesSectionSubtitle: 'أوسمة صعبة تُمنح بعد مجهود طويل ومثابرة مكثفة لمكافأة الجهد القرائي الحقيقي',
      tabAll: 'الكل',
      tabEarned: 'المحققة',
      tabBeginner: '🚀 البدايات',
      tabSkills: 'المهارات',
      tabPerseverance: 'المثابرة',
      tabMastery: 'إتقان الحروف',
      earnedBadgeStatus: 'مكتسب بجدارة 🏆',
      inProgressStatus: 'قيد التدريب ⏳',
      requirementLabel: '🎯 الشرط:',
      completedEffort: 'تم إنجاز المجهود بنجاح!',
      progressLabel: 'الإنجاز:',
      resetConfirm: 'هل تريد إعادة تصفير الإحصائيات والأوسمة للبدء من جديد؟',
      resetStatsBtn: 'إعادة ضبط الإحصائيات',
      continueBtn: 'متابعة القراءة والتعلم',
      tiers: {
        bronze: 'برونزي',
        silver: 'فضي',
        gold: 'ذهبي',
        diamond: 'ماسي',
        legendary: 'تاج أسطوري',
      },
    },
    studentModal: {
      title: 'إدارة وتسجيل المتعلمين',
      subtitle: 'إضافة، تعديل أو حذف بيانات المتعلم',
      closeAria: 'إغلاق',
      activeNow: 'المتعلم النشط حالياً',
      editTooltip: 'تعديل بيانات المتعلم',
      addNewTitle: 'إضافة متعلم جديد',
      editTitle: 'تعديل بيانات المتعلم',
      cancelBtn: 'إلغاء',
      nameLabel: 'اسم المتعلم:',
      namePlaceholder: 'مثال: أحمد، سارة...',
      schoolLabel: 'المدرسة / المؤسسة:',
      schoolPlaceholder: 'مثال: مدرسة النجاح...',
      defaultSchool: 'المدرسة الابتدائية',
      avatarLabel: 'اختيار صورة المتعلم (ولد / بنت / صورة حقيقية):',
      boy: 'ولد',
      girl: 'بنت',
      realPhoto: 'صورة حقيقية',
      realPhotoDone: 'صورة حقيقية ✓',
      realPhotoSelected: 'تم اختيار صورة حقيقية من جهازك',
      changePhotoBtn: 'تغيير الصورة',
      invalidImageError: 'الرجاء اختيار ملف صورة صالح',
      missingNameError: 'الرجاء كتابة اسم المتعلم',
      addStudentBtn: 'إضافة المتعلم',
      saveChangesBtn: 'حفظ التعديلات',
      registeredListPrefix: 'قائمة المتعلمين المسجلين',
      registerNewBtn: 'تسجيل متعلم جديد',
      activeTag: 'النشط',
      editInfoTooltip: 'تعديل المعلومات',
      deleteConfirmPrefix: 'هل أنت متأكد من حذف المتعلم',
      deleteTooltip: 'حذف المتعلم',
      closeBtn: 'إغلاق',
    },
    helpModal: {
      title: 'إرشادات ودليل تطبيق لعبة القراءة',
      subtitle: 'دليل المعلم والمتعلم للقراءة التفاعلية وفق القواعد العربية',
      closeAria: 'إغلاق',
      contactTitle: 'للتواصل معنا',
      contactPill: 'اقتراحاتكم تهمنا',
      contactDesc: 'اقتراحاتكم تهمنا — يسعدنا استقبال رسائلكم وملاحظاتكم عبر البريد الإلكتروني التالي:',
      copiedBtn: 'تم نَسْخُ البريد!',
      copyEmailBtn: 'نَسْخُ البريد',
      copiedNote: 'تم نسخ البريد الإلكتروني بنجاح إلى الحافظة.',
      welcomeTitle: 'مرحباً بك في لُعْبَةُ القِرَاءَة التفاعلية!',
      welcomeDesc:
        'تطبيق تربوي صُمّم خصيصاً لمساعدة تلاميذ المرحلة الابتدائية على إتقان القراءة والتهجئة العربية والتدرج السليم من الحروف إلى المقاطع ثم الكلمات التامة.',
      step1Title: '1. اختيار الحرف المستهدف ونوعه',
      step1Desc:
        'يمكن اختيار أي حرف من حروف الهجاء الـ 28 مع التعرف على طبيعته: حرف شمسي ☀️ أو حرف قمري 🌙 لتطبيق قواعد الـ التعريف بدقة.',
      step2Title: '2. المهارات وقاعدة السكون والشدة',
      step2Item1Title: 'الحركات القصيرة:',
      step2Item1Desc: 'فتحة، ضمة، كسرة (ولا يُقرأ الحرف ساكناً وحده).',
      step2Item2Title: 'المقاطع الصوتية:',
      step2Item2Desc: 'مقطع ساكن (متحرك + ساكن)، مقطع مشدد، والـ التعريف.',
      step2Item3Title: 'المدود والتنوين:',
      step2Item3Desc: 'مد الألف والواو والياء، وتنوين الفتح والضم والكسر.',
      step3Title: '3. أزرار التحكم أسفل إطار القراءة',
      step3Listen: 'استماع: نطق الكلمة بدقة',
      step3Syllables: 'المقاطع: إظهار التهجئة',
      step3Correct: 'صحيح: تسجيل الإتقان',
      step3Wrong: 'خطأ: حفظ للتدريب اللاحق',
      step4Title: '4. الأيقونات العلوية المتناسقة',
      step4Desc:
        'تتيح الأيقونات العلوية تسجيل بيانات المتعلم والمدرسة، التبديل إلى الوضع الليلي المريح لشاشات العرض، التبديل بين الخطوط المدرسية المعتمدة (صقال مجلة، ريديكس، نسخ...)، وملء الشاشة وكتم الصوت.',
      gotItBtn: 'حسناً، فهمت',
    },
    workspace: {
      focusedPracticeBannerPrefix: '🎯 جلسة تدريب مركّزة على كلمات التعثّر (',
      focusedPracticeBannerSuffix: 'عنصر)',
      returnToLessonBtn: 'العودة للدرس الأصلي',
      newBadgeToastHeader: 'وسام تشجيع جديد مكتسب!',
      viewBadgesBtn: 'عرض الأوسمة 🏆',
      lockedLetterFullNoticePrefix: 'هذا الحرف متاح في النسخة الكاملة فقط. في',
      lockedLetterFullNoticeMiddle: 'يمكنك تجربة واختبار حرفي',
      lockedLetterDal: 'الدال (د)',
      lockedLetterAnd: 'و',
      lockedLetterMeem: 'الميم (م)',
      lockedLetterFullNoticeEnd: 'بجميع أنشطتهما.',
      unlockAllFullBtn: 'فتح كل الحروف (دخول بحساب جوجل / كود)',
      continueGuestBtn: 'متابعة التجربة في حرفي الدال والميم',
      guestFreeLabel: 'وضع الزائر المجاني',
    },
    errorBoundary: {
      title: 'تنبيه في التطبيق',
      genericError: 'حدث خطأ أثناء الاتصال بالخدمة. يرجى المحاولة مرة أخرى.',
      permissionError: 'ليست لديك صلاحية تنفيذ هذه العملية أو انتهت الجلسة. جرّب تحديث الصفحة.',
      offlineError: 'تعذّر الاتصال بقاعدة البيانات. تأكد من اتصالك بالإنترنت ثم أعد المحاولة.',
      retryBtn: 'إعادة المحاولة',
      switchAccountBtn: 'تبديل الحساب',
    },
    errors: {
      AUTH_REQUIRED: 'يجب تسجيل الدخول ببريد جوجل موثّق أولاً.',
      INVALID_CODE_FORMAT:
        'صيغة كود الدخول غير صحيحة. يجب أن يتكون من 4 إلى 32 حرفاً أو رقماً بالإنجليزية.',
      CODE_NOT_FOUND: 'كود الدخول غير موجود، تأكد من كتابته بشكل صحيح.',
      CODE_REVOKED: 'تم إلغاء هذا الكود من قِبل الإدارة.',
      CODE_EXHAUSTED: 'تم استهلاك هذا الكود بالكامل، اطلب كوداً جديداً من الإدارة.',
      ALREADY_REJECTED:
        'تم رفض الطلب مسبقاً. يمكنك إدخال كود دخول صالح أو التواصل مع learnwithbrotes@gmail.com',
      CODE_EXISTS: 'هذا الكود موجود مسبقاً، اختر كوداً آخر أو ولّد كوداً تلقائياً.',
      INVALID_EMAIL: 'يرجى إدخال بريد إلكتروني صحيح (مثل example@gmail.com).',
    },
  },

  en: {
    appTitle: 'Interactive Arabic Reading Game',
    appSubtitle: 'A joyful way to learn reading Arabic letters and words',
    languageName: 'English',
    languageMenuTitle: 'Interface Language',
    stages: {
      word: 'Word',
      syllable: 'Syllable',
      haraka: 'Harakat',
      madd: 'Long Vowel',
      tanween: 'Tanween',
    },
    ofLabel: 'of',
    header: {
      letterTooltip: 'Letter',
      profileTooltip: 'Profile',
      profileNameTooltip: 'Profile:',
      fontTooltip: 'Font Style',
      darkModeToDay: 'Light Mode',
      darkModeToNight: 'Dark Mode',
      fullscreenExit: 'Exit Fullscreen',
      fullscreenEnter: 'Fullscreen',
      audioTooltip: 'Audio, Volume & Speech Speed',
      audioPanelTitle: 'Audio & Pronunciation',
      audioMutedBtn: 'Muted (Click to unmute)',
      audioActiveBtn: 'Sound On (Click to mute)',
      speechRateLabel: 'Speech speed:',
      speechRateSlow: '0.5x (Very Slow)',
      speechRateNormal: '0.85x (Recommended)',
      speechRateFast: '1.3x (Fast)',
      helpTooltip: 'App Guide & Contact',
      adminTooltip: 'Manage Access & Invite Codes',
      accountTooltip: 'Google Account',
      googleAccountFallback: 'Google Account',
      manageAccessBtn: 'Manage Codes & Approvals',
      signOutBtn: 'Sign Out',
      unlockFullTooltip: 'Sign in or enter an access code to unlock all letters',
      guestBannerPrefix: '🎁 Free Visitor Mode: Only letters',
      guestBannerLetters: 'Dal (د) & Meem (م)',
      guestBannerSuffix: 'are unlocked',
      unlockAllLettersBtn: 'Unlock All Letters',
    },
    letterSelector: {
      title: 'Choose Target Letter',
      closeAria: 'Close menu',
      targetSkill: 'Target Skill:',
      skillHaraka: 'Harakat',
      skillMadd: 'Long Vowel',
      skillTanween: 'Tanween',
      skillSyllable: 'Syllables 🧩',
      skillWord: 'Read Words 📖',
      skillTexts: 'Read Texts',
      alphabetHeading: 'Arabic Alphabet:',
      sunLetter: '☀️ Sun Letter',
      moonLetter: '🌙 Moon Letter',
      letterPrefix: 'Letter',
      fullVersionOnlySuffix: '(Full version only)',
      freeBadge: 'Free',
      guestFooterPrefix: 'Free Visitor Mode: Only',
      guestFooterDal: 'Dal (د)',
      guestFooterAnd: '&',
      guestFooterMeem: 'Meem (م)',
      guestFooterOnly: 'available',
      masteredFooterPrefix: 'Mastered',
      masteredFooterOf: 'of',
      masteredFooterLetters: 'letters',
    },
    flashcard: {
      prevTitle: 'Previous item',
      nextTitle: 'Next item',
      tapToListen: 'Tap to hear pronunciation',
      listenFullWord: 'Listen to the full word',
      listenSyllablePrefix: 'Listen to syllable only:',
      correctTitle: 'Correct',
      hideBreakdown: 'Hide syllables',
      showBreakdown: 'Show syllables',
      speakTitle: 'Read / Listen',
      incorrectTitle: 'Needs Practice',
    },
    timer: {
      secShort: 's',
      resetTitle: 'Reset timer',
      displayDuration: 'Duration:',
      secondsUnit: 'sec',
      decreaseTime: 'Decrease time',
      increaseTime: 'Increase time',
      pause: 'Pause',
      autoPlay: 'Auto Play',
    },
    evalBar: {
      reviewMissed: 'Review Missed',
      progressBadges: 'Progress & Badges',
      settings: 'Settings',
    },
    authGate: {
      verifyingAccount: 'Verifying account and access...',
      googleOnlyTitle: 'Sign In with Google Required',
      googleOnlyDesc:
        'Sign in with your Google account, then enter your invite code or request approval directly.',
      signInWithGoogle: 'Sign in with Google',
      openingSignIn: 'Opening Google Sign-In...',
      orTryFree: 'Or try the app for free',
      guestBtnTitle: 'Free Visitor Trial (Letters Dal & Meem)',
      guestBtnSubtitle: 'Preview and test all reading stages and audio for د & م without signing in',
      contactForCode: 'Contact for access code:',
      googleUserFallback: 'Google User',
      switchAccount: 'Switch Account',
      enterWithCodeTitle: 'Enter Access Code',
      enterWithCodeDesc: 'If you received an access code from the admin, enter it to unlock immediately:',
      enterCodeBtn: 'Activate & Enter',
      enterCodeMissing: 'Please enter an access code first.',
      codeActivatedSuccess: 'Code activated! Opening the app...',
      codeVerifyFailed: 'Could not verify the code right now. Check your connection and try again.',
      orSeparator: 'OR',
      pendingTitle: 'Your Request Is Pending Approval',
      pendingDescPrefix: 'Once the administrator (',
      pendingDescSuffix: ') approves your account, the app will open automatically here.',
      sentNotePrefix: 'Your note:',
      rejectedTitle: 'Access Was Not Approved',
      rejectedDescPrefix: 'You can still enter a valid access code above or contact',
      requestAccessTitle: 'Request Access Without a Code',
      requestAccessDescPrefix: 'Send a request to the app owner (',
      requestAccessDescSuffix: ') to approve your Gmail account:',
      requestNotePlaceholder: 'Your name or student name (optional)',
      sendRequestBtn: 'Send Access Request',
      requestSentSuccess: 'Request sent! The app will open automatically once approved.',
      requestSendFailed: 'Could not send request right now. Please try again shortly.',
      tryGuestNowBtn: 'Or try Free Visitor Mode now (Dal & Meem)',
      verifiedEmailNotice: 'Please use a Google account with a verified email address.',
      popupClosed: 'Sign-in window was closed before completing login.',
      popupBlocked: 'Browser blocked the sign-in popup. Allow popups and try again.',
      networkFailed: 'Network error. Check your internet connection and retry.',
      unauthorizedDomain: 'This domain is not yet authorized in Firebase Auth.',
      signInGenericError: 'Could not sign in with Google. Please try again.',
    },
    adminModal: {
      title: 'Access & Invite Code Manager',
      closeAria: 'Close',
      tabCodes: 'Invite Codes',
      tabUsers: 'Users',
      tabPreapproved: 'Pre-approved',
      createCodeHeading: 'Generate an invite code to share with learners',
      recipientLabel: 'Recipient label or note (optional)',
      recipientPlaceholder: 'e.g. Student Omar',
      customCodeLabel: 'Custom code (English A-Z/0-9, or leave blank)',
      usesLabel: 'Max uses:',
      oneUse: '1 use',
      usesSuffix: 'uses',
      generateCodeBtn: 'Generate Code',
      codeCreateFailed: 'Could not create the code right now. Please try again.',
      codeCreatedSuccess: 'Code created successfully:',
      copiedBtn: 'Copied',
      copyCodeBtn: 'Copy Code',
      noCodesYet: 'You have not generated any invite codes yet.',
      statusActive: 'Active',
      statusUsed: 'Used',
      statusRevoked: 'Revoked',
      usagePrefix: 'Uses:',
      descriptionPrefix: 'Label:',
      copyCodeTitle: 'Copy code',
      activateBtn: 'Activate',
      disableBtn: 'Revoke',
      deleteCodeTitle: 'Delete code',
      noUsersYet: 'No access requests or approved users yet.',
      userFallback: 'User',
      statusApproved: 'Approved',
      statusPending: 'Pending',
      statusRejected: 'Rejected',
      sourceCode: 'Code',
      sourcePreapproved: 'Pre-approved',
      sourceAdmin: 'Admin',
      sourceRequest: 'Request',
      notePrefix: 'Note:',
      allowEntryBtn: 'Approve',
      stopBtn: 'Revoke',
      rejectBtn: 'Reject',
      deleteRecordTitle: 'Delete record',
      preapproveHeading: 'Pre-approve a Google Email (No Code Needed)',
      preapproveDesc: 'Add any Gmail address here so they enter automatically upon Google sign-in:',
      emailPlaceholder: 'student@gmail.com',
      emailNotePlaceholder: 'Name or note (optional)',
      addEmailBtn: 'Add to Pre-approved List',
      addEmailFailed: 'Could not add email right now. Please try again.',
      addEmailSuccessPrefix: 'Added',
      addEmailSuccessSuffix: 'to the pre-approved list.',
      noPreapprovalsYet: 'No pre-approved emails added yet.',
      statusClaimed: 'Claimed & Active',
      statusReady: 'Ready for Sign-In',
      revokeBtn: 'Revoke',
      deleteBtnTitle: 'Delete',
      closeBtn: 'Close',
    },
    settingsModal: {
      title: 'Game Settings & Customization',
      languageLabel: 'Interface Language',
      languageDesc: 'Choose UI language (Arabic reading content stays intact)',
      soundEffectsTitle: 'Sound Effects',
      soundEffectsDesc: 'Encouragement & feedback sounds',
      autoSpeakTitle: 'Interactive Auto-Pronunciation',
      autoSpeakDesc: 'Automatically speak letter or word when selected',
      speechSpeedTitle: 'Pronunciation Speed',
      speechSpeedDesc: 'Calm pacing suited for spelling practice',
      speedSlow: 'Slow (0.7x)',
      speedNormal: 'Normal (0.85x)',
      speedFast: 'Fast (1.0x)',
      colorCodingTitle: 'Color-Coded Letter & Diacritics',
      colorCodingDesc: 'Highlight target letter in blue and harakat in red',
      fontTitle: 'Reading Font Style',
      fontDesc: 'Sakkal Majalla, Readex Pro, Naskh, and more',
      changeFontBtn: 'Change Font',
      guestModeTitle: 'Free Visitor Mode',
      guestModeDesc: 'Dal (د) and Meem (م) are currently unlocked to try',
      unlockAllBtn: 'Sign In / Enter Code',
      connectedGoogleTitle: 'Connected Google Account',
      codesApprovalsBtn: 'Codes & Approvals',
      signOutShortBtn: 'Sign Out',
      saveAndCloseBtn: 'Save & Close',
    },
    fontModal: {
      title: 'Choose Educational Reading Font',
      subtitle: 'Clear Arabic fonts tailored for reading & spelling',
      closeAria: 'Close',
      previewLabel: 'Current Font Preview:',
      appliedNote: 'The selected font applies immediately to all cards',
      confirmBtn: 'Apply Font',
      fonts: {
        sakkal: {
          badge: 'Teacher Favorite ⭐',
          description: 'Famous Sakkal Majalla font: balanced, clear, and ideal for school curricula',
        },
        readex: {
          badge: 'Easy & Clean 👶',
          description: 'Specially designed for fast children reading and effortless letter recognition',
        },
        noto: {
          badge: 'Crisp Diacritics ✨',
          description: 'Digital Naskh font rendering harakat and tanween with zero overlap',
        },
        amiri: {
          badge: 'Classic Naskh 📖',
          description: 'Authentic classical Naskh style used in traditional Arabic textbooks',
        },
        cairo: {
          badge: 'Wide Shapes 👁️',
          description: 'Modern wide-aperture letterforms offering high visual comfort',
        },
        tajawal: {
          badge: 'Soft & Smooth 🌿',
          description: 'Simplified soft font great for flashcards and interactive boards',
        },
        almarai: {
          badge: 'Kid-Friendly 🎒',
          description: 'Clean rounded Arabic geometry loved by early-grade learners',
        },
        changa: {
          badge: 'Bold & Clear 🎯',
          description: 'Bold high-presence display font great for smartboards and low vision',
        },
      },
    },
    missedModal: {
      title: 'Review Missed Words & Syllables',
      emptyTitle: 'Awesome! No missed words right now',
      emptyDesc: 'The learner has read all words and syllables accurately!',
      introDesc:
        'This list collects items the learner stumbled on. Listen to them or start a focused practice session:',
      listenItemPrefix: 'Listen to',
      listenTitle: 'Listen',
      markMasteredTitle: 'Mark as mastered',
      clearListBtn: 'Clear List',
      startPracticeBtn: 'Start Focused Practice',
    },
    progressModal: {
      title: 'Achievement Log & Reading Badges',
      earnedCounterSuffix: 'earned badges',
      subtitle: 'Prestigious badges earned through steady effort and continuous practice',
      closeAria: 'Close',
      kpiSuccess: 'Total Read Correctly',
      kpiAccuracy: 'Accuracy Rate',
      kpiMastered: 'Mastered Letters (15 hits)',
      kpiBadges: 'Earned Badges',
      mapTitle: 'Mastered Arabic Letters Map',
      mapOf28: 'of 28',
      mapRequirement: '⭐ Mastering a letter requires 15 correct readings',
      masteredTag: '✓ Done',
      itemsMasteredTooltip: 'correct readings',
      badgesSectionTitle: 'Challenge & Mastery Badges',
      badgesSectionSuffix: 'achievement badges',
      badgesSectionSubtitle: 'Milestone badges rewarding real dedication and consistent reading effort',
      tabAll: 'All',
      tabEarned: 'Earned',
      tabBeginner: '🚀 Beginner',
      tabSkills: 'Skills',
      tabPerseverance: 'Persistence',
      tabMastery: 'Mastery',
      earnedBadgeStatus: 'Earned 🏆',
      inProgressStatus: 'In Progress ⏳',
      requirementLabel: '🎯 Goal:',
      completedEffort: 'Goal completed!',
      progressLabel: 'Progress:',
      resetConfirm: 'Reset all statistics and badges to start over?',
      resetStatsBtn: 'Reset Statistics',
      continueBtn: 'Continue Reading',
      tiers: {
        bronze: 'Bronze',
        silver: 'Silver',
        gold: 'Gold',
        diamond: 'Diamond',
        legendary: 'Legendary Crown',
      },
    },
    studentModal: {
      title: 'Learner Profiles',
      subtitle: 'Add, edit, or delete learner profiles',
      closeAria: 'Close',
      activeNow: 'Currently Active Learner',
      editTooltip: 'Edit learner details',
      addNewTitle: 'Add New Learner',
      editTitle: 'Edit Learner Details',
      cancelBtn: 'Cancel',
      nameLabel: 'Learner Name:',
      namePlaceholder: 'e.g. Ahmad, Sara...',
      schoolLabel: 'School / Institution:',
      schoolPlaceholder: 'e.g. Al-Najah School...',
      defaultSchool: 'Elementary School',
      avatarLabel: 'Choose Learner Avatar (Boy / Girl / Photo):',
      boy: 'Boy',
      girl: 'Girl',
      realPhoto: 'Real Photo',
      realPhotoDone: 'Photo Set ✓',
      realPhotoSelected: 'Custom photo selected from your device',
      changePhotoBtn: 'Change Photo',
      invalidImageError: 'Please choose a valid image file',
      missingNameError: 'Please enter the learner name',
      addStudentBtn: 'Add Learner',
      saveChangesBtn: 'Save Changes',
      registeredListPrefix: 'Registered Learners',
      registerNewBtn: 'New Learner',
      activeTag: 'Active',
      editInfoTooltip: 'Edit info',
      deleteConfirmPrefix: 'Are you sure you want to delete learner',
      deleteTooltip: 'Delete learner',
      closeBtn: 'Close',
    },
    helpModal: {
      title: 'Interactive Reading App Guide',
      subtitle: 'Teacher & learner guide for structured Arabic reading',
      closeAria: 'Close',
      contactTitle: 'Contact Us',
      contactPill: 'Your feedback matters',
      contactDesc: 'We welcome your suggestions and inquiries via email:',
      copiedBtn: 'Email Copied!',
      copyEmailBtn: 'Copy Email',
      copiedNote: 'Email address copied to clipboard.',
      welcomeTitle: 'Welcome to the Interactive Arabic Reading Game!',
      welcomeDesc:
        'An educational app designed to help learners master Arabic reading and spelling step by step, from single letters and syllables to full words.',
      step1Title: '1. Choose Target Letter & Type',
      step1Desc:
        'Select any of the 28 Arabic letters and learn whether it is a Sun ☀️ or Moon 🌙 letter for accurate "Al-" pronunciation.',
      step2Title: '2. Core Skills & Diacritics',
      step2Item1Title: 'Short Vowels (Harakat):',
      step2Item1Desc: 'Fatha, Damma, Kasra (a sukoon letter is never read alone).',
      step2Item2Title: 'Syllables:',
      step2Item2Desc: 'Sukoon pairs, Shadda syllables, and Sun/Moon Al- syllables.',
      step2Item3Title: 'Long Vowels & Tanween:',
      step2Item3Desc: 'Madd Alif/Waw/Yaa and Fath/Damm/Kasr Tanween.',
      step3Title: '3. Action Controls Under the Card',
      step3Listen: 'Listen: Clear pronunciation',
      step3Syllables: 'Syllables: Word breakdown',
      step3Correct: 'Correct: Record mastery',
      step3Wrong: 'Wrong: Save for review',
      step4Title: '4. Top Bar Icons',
      step4Desc:
        'Manage learner profiles, switch Day/Night mode, choose educational Arabic fonts, toggle fullscreen, and adjust speech speed.',
      gotItBtn: 'Got it',
    },
    workspace: {
      focusedPracticeBannerPrefix: '🎯 Focused Practice on Missed Words (',
      focusedPracticeBannerSuffix: 'items)',
      returnToLessonBtn: 'Back to Lesson',
      newBadgeToastHeader: 'New Achievement Badge Unlocked!',
      viewBadgesBtn: 'View Badges 🏆',
      lockedLetterFullNoticePrefix: 'This letter is available in the full version only. In',
      lockedLetterFullNoticeMiddle: 'you can explore and test letters',
      lockedLetterDal: 'Dal (د)',
      lockedLetterAnd: 'and',
      lockedLetterMeem: 'Meem (م)',
      lockedLetterFullNoticeEnd: 'with all stages and audio.',
      unlockAllFullBtn: 'Unlock All Letters (Google Sign-In / Code)',
      continueGuestBtn: 'Continue testing Dal & Meem',
      guestFreeLabel: 'Free Visitor Mode',
    },
    errorBoundary: {
      title: 'Application Notice',
      genericError: 'An error occurred while connecting. Please try again.',
      permissionError: 'You do not have permission or your session expired. Try refreshing.',
      offlineError: 'Could not reach database. Check your internet connection and retry.',
      retryBtn: 'Retry',
      switchAccountBtn: 'Switch Account',
    },
    errors: {
      AUTH_REQUIRED: 'Please sign in with a verified Google email first.',
      INVALID_CODE_FORMAT: 'Invalid code format. Use 4 to 32 English letters/numbers.',
      CODE_NOT_FOUND: 'Access code not found. Please check the spelling.',
      CODE_REVOKED: 'This access code has been revoked by the admin.',
      CODE_EXHAUSTED: 'This code has reached its usage limit. Request a new code.',
      ALREADY_REJECTED:
        'This request was previously declined. Enter a valid code or contact learnwithbrotes@gmail.com.',
      CODE_EXISTS: 'This code already exists. Choose another or auto-generate one.',
      INVALID_EMAIL: 'Please enter a valid email address (e.g. student@gmail.com).',
    },
  },

  es: {
    appTitle: 'Juego Interactivo de Lectura Árabe',
    appSubtitle: 'Una forma divertida de aprender a leer letras y palabras árabes',
    languageName: 'Español',
    languageMenuTitle: 'Idioma de la interfaz',
    stages: {
      word: 'Palabra',
      syllable: 'Sílaba',
      haraka: 'Vocales',
      madd: 'Alargamiento',
      tanween: 'Tanween',
    },
    ofLabel: 'de',
    header: {
      letterTooltip: 'Letra',
      profileTooltip: 'Perfil',
      profileNameTooltip: 'Perfil:',
      fontTooltip: 'Tipo de fuente',
      darkModeToDay: 'Modo Día',
      darkModeToNight: 'Modo Noche',
      fullscreenExit: 'Salir de pantalla completa',
      fullscreenEnter: 'Pantalla completa',
      audioTooltip: 'Audio, volumen y velocidad',
      audioPanelTitle: 'Control de audio y voz',
      audioMutedBtn: 'Silenciado (Clic para activar)',
      audioActiveBtn: 'Sonido activo (Clic para silenciar)',
      speechRateLabel: 'Velocidad de voz:',
      speechRateSlow: '0.5x (Muy lento)',
      speechRateNormal: '0.85x (Recomendado)',
      speechRateFast: '1.3x (Rápido)',
      helpTooltip: 'Guía y contacto',
      adminTooltip: 'Gestión de acceso y códigos',
      accountTooltip: 'Cuenta de Google',
      googleAccountFallback: 'Cuenta de Google',
      manageAccessBtn: 'Gestionar códigos y solicitudes',
      signOutBtn: 'Cerrar sesión',
      unlockFullTooltip: 'Inicia sesión o ingresa un código para desbloquear todas las letras',
      guestBannerPrefix: '🎁 Modo Visitante Gratis: Solo',
      guestBannerLetters: 'Dal (د) y Mim (م)',
      guestBannerSuffix: 'disponibles',
      unlockAllLettersBtn: 'Desbloquear todas',
    },
    letterSelector: {
      title: 'Elige la letra objetivo',
      closeAria: 'Cerrar menú',
      targetSkill: 'Habilidad objetivo:',
      skillHaraka: 'Vocales',
      skillMadd: 'Madd',
      skillTanween: 'Tanween',
      skillSyllable: 'Sílabas 🧩',
      skillWord: 'Leer palabras 📖',
      skillTexts: 'Leer textos',
      alphabetHeading: 'Alfabeto árabe:',
      sunLetter: '☀️ Letra solar',
      moonLetter: '🌙 Letra lunar',
      letterPrefix: 'Letra',
      fullVersionOnlySuffix: '(Solo versión completa)',
      freeBadge: 'Gratis',
      guestFooterPrefix: 'Modo Visitante Gratis: Solo',
      guestFooterDal: 'Dal (د)',
      guestFooterAnd: 'y',
      guestFooterMeem: 'Mim (م)',
      guestFooterOnly: 'disponibles',
      masteredFooterPrefix: 'Dominadas',
      masteredFooterOf: 'de',
      masteredFooterLetters: 'letras',
    },
    flashcard: {
      prevTitle: 'Elemento anterior',
      nextTitle: 'Siguiente elemento',
      tapToListen: 'Toca para escuchar la pronunciación',
      listenFullWord: 'Escuchar la palabra completa',
      listenSyllablePrefix: 'Escuchar solo la sílaba:',
      correctTitle: 'Correcto',
      hideBreakdown: 'Ocultar sílabas',
      showBreakdown: 'Ver sílabas',
      speakTitle: 'Leer / Escuchar',
      incorrectTitle: 'Por repasar',
    },
    timer: {
      secShort: 's',
      resetTitle: 'Reiniciar temporizador',
      displayDuration: 'Duración:',
      secondsUnit: 'seg',
      decreaseTime: 'Reducir tiempo',
      increaseTime: 'Aumentar tiempo',
      pause: 'Pausar',
      autoPlay: 'Reproducción auto',
    },
    evalBar: {
      reviewMissed: 'Repasar pendientes',
      progressBadges: 'Progreso y medallas',
      settings: 'Ajustes',
    },
    authGate: {
      verifyingAccount: 'Verificando cuenta y permisos...',
      googleOnlyTitle: 'Inicio de sesión con Google',
      googleOnlyDesc:
        'Inicia sesión con tu cuenta de Google, luego ingresa tu código de acceso o solicita autorización.',
      signInWithGoogle: 'Iniciar sesión con Google',
      openingSignIn: 'Abriendo Google...',
      orTryFree: 'O prueba la app gratis',
      guestBtnTitle: 'Prueba gratuita para visitantes (Dal y Mim)',
      guestBtnSubtitle: 'Explora todas las etapas y audio de las letras د y م sin registrarte',
      contactForCode: 'Contacto para solicitar código:',
      googleUserFallback: 'Usuario de Google',
      switchAccount: 'Cambiar cuenta',
      enterWithCodeTitle: 'Entrar con código',
      enterWithCodeDesc: 'Si recibiste un código de acceso, ingrésalo aquí para desbloquear al instante:',
      enterCodeBtn: 'Activar y entrar',
      enterCodeMissing: 'Por favor ingresa primero el código de acceso.',
      codeActivatedSuccess: '¡Código activado! Abriendo la aplicación...',
      codeVerifyFailed: 'No se pudo verificar el código ahora. Revisa tu conexión e inténtalo de nuevo.',
      orSeparator: 'O',
      pendingTitle: 'Tu solicitud está pendiente',
      pendingDescPrefix: 'En cuanto el administrador (',
      pendingDescSuffix: ') apruebe tu cuenta, la aplicación se abrirá automáticamente.',
      sentNotePrefix: 'Tu nota:',
      rejectedTitle: 'Solicitud no aprobada por ahora',
      rejectedDescPrefix: 'Puedes ingresar un código válido arriba o escribir a',
      requestAccessTitle: 'Solicitar acceso sin código',
      requestAccessDescPrefix: 'Envía una solicitud al responsable (',
      requestAccessDescSuffix: ') para autorizar tu correo:',
      requestNotePlaceholder: 'Tu nombre o nombre del alumno (opcional)',
      sendRequestBtn: 'Enviar solicitud de acceso',
      requestSentSuccess: '¡Solicitud enviada! Se abrirá automáticamente al ser aprobada.',
      requestSendFailed: 'No se pudo enviar la solicitud. Inténtalo de nuevo en un momento.',
      tryGuestNowBtn: 'O probar Modo Visitante gratis (Dal y Mim)',
      verifiedEmailNotice: 'Usa una cuenta de Google con correo verificado.',
      popupClosed: 'Se cerró la ventana de inicio de sesión antes de completar.',
      popupBlocked: 'El navegador bloqueó la ventana emergente. Permítela e inténtalo otra vez.',
      networkFailed: 'Error de red. Revisa tu conexión a internet.',
      unauthorizedDomain: 'Este dominio aún no está autorizado en Firebase Auth.',
      signInGenericError: 'No se pudo iniciar sesión con Google. Inténtalo de nuevo.',
    },
    adminModal: {
      title: 'Gestión de acceso y códigos',
      closeAria: 'Cerrar',
      tabCodes: 'Códigos',
      tabUsers: 'Usuarios',
      tabPreapproved: 'Preaprobados',
      createCodeHeading: 'Crear código de acceso para alumnos',
      recipientLabel: 'Nombre o descripción (opcional)',
      recipientPlaceholder: 'Ej. Alumno Omar',
      customCodeLabel: 'Código personalizado (A-Z/0-9 o dejar vacío)',
      usesLabel: 'Usos máximos:',
      oneUse: '1 uso',
      usesSuffix: 'usos',
      generateCodeBtn: 'Generar código',
      codeCreateFailed: 'No se pudo crear el código. Inténtalo de nuevo.',
      codeCreatedSuccess: 'Código creado con éxito:',
      copiedBtn: 'Copiado',
      copyCodeBtn: 'Copiar código',
      noCodesYet: 'Aún no has creado códigos de acceso.',
      statusActive: 'Activo',
      statusUsed: 'Usado',
      statusRevoked: 'Revocado',
      usagePrefix: 'Usos:',
      descriptionPrefix: 'Nota:',
      copyCodeTitle: 'Copiar código',
      activateBtn: 'Activar',
      disableBtn: 'Desactivar',
      deleteCodeTitle: 'Eliminar código',
      noUsersYet: 'Aún no hay solicitudes ni usuarios registrados.',
      userFallback: 'Usuario',
      statusApproved: 'Aprobado',
      statusPending: 'Pendiente',
      statusRejected: 'Rechazado',
      sourceCode: 'Código',
      sourcePreapproved: 'Preaprobado',
      sourceAdmin: 'Admin',
      sourceRequest: 'Solicitud',
      notePrefix: 'Nota:',
      allowEntryBtn: 'Permitir',
      stopBtn: 'Revocar',
      rejectBtn: 'Rechazar',
      deleteRecordTitle: 'Eliminar registro',
      preapproveHeading: 'Preaprobar correo de Google (sin código)',
      preapproveDesc: 'Agrega un correo Gmail aquí y el usuario entrará automáticamente al iniciar sesión:',
      emailPlaceholder: 'alumno@gmail.com',
      emailNotePlaceholder: 'Nombre o nota (opcional)',
      addEmailBtn: 'Agregar a preaprobados',
      addEmailFailed: 'No se pudo agregar el correo. Inténtalo de nuevo.',
      addEmailSuccessPrefix: 'Se agregó',
      addEmailSuccessSuffix: 'a la lista de acceso directo.',
      noPreapprovalsYet: 'No hay correos preaprobados todavía.',
      statusClaimed: 'Activado y en uso',
      statusReady: 'Listo para entrar',
      revokeBtn: 'Revocar',
      deleteBtnTitle: 'Eliminar',
      closeBtn: 'Cerrar',
    },
    settingsModal: {
      title: 'Ajustes y personalización',
      languageLabel: 'Idioma de la interfaz',
      languageDesc: 'Cambia el idioma de los menús (el árabe de lectura no cambia)',
      soundEffectsTitle: 'Efectos de sonido',
      soundEffectsDesc: 'Sonidos de estímulo y acierto',
      autoSpeakTitle: 'Pronunciación automática',
      autoSpeakDesc: 'Pronunciar letra o palabra automáticamente al elegirla',
      speechSpeedTitle: 'Velocidad de pronunciación',
      speechSpeedDesc: 'Ritmo pausado ideal para aprender a leer',
      speedSlow: 'Lento (0.7x)',
      speedNormal: 'Normal (0.85x)',
      speedFast: 'Rápido (1.0x)',
      colorCodingTitle: 'Colores en letra y vocales',
      colorCodingDesc: 'Resaltar la letra en azul y las marcas en rojo',
      fontTitle: 'Fuente de lectura',
      fontDesc: 'Sakkal Majalla, Readex Pro, Naskh y más',
      changeFontBtn: 'Cambiar fuente',
      guestModeTitle: 'Modo Visitante Gratis',
      guestModeDesc: 'Actualmente disponibles las letras Dal (د) y Mim (م)',
      unlockAllBtn: 'Entrar / Código',
      connectedGoogleTitle: 'Cuenta de Google conectada',
      codesApprovalsBtn: 'Códigos y permisos',
      signOutShortBtn: 'Salir',
      saveAndCloseBtn: 'Guardar y cerrar',
    },
    fontModal: {
      title: 'Elegir fuente de lectura educativa',
      subtitle: 'Fuentes árabes claras para aprender a leer y deletrear',
      closeAria: 'Cerrar',
      previewLabel: 'Vista previa de la fuente actual:',
      appliedNote: 'La fuente seleccionada se aplica de inmediato a todas las tarjetas',
      confirmBtn: 'Confirmar fuente',
      fonts: {
        sakkal: {
          badge: 'Favorita docente ⭐',
          description: 'Famosa fuente Sakkal Majalla, clara y equilibrada para enseñanza infantil',
        },
        readex: {
          badge: 'Fácil y limpia 👶',
          description: 'Diseñada para facilitar la lectura rápida y reducir confusiones',
        },
        noto: {
          badge: 'Vocales nítidas ✨',
          description: 'Fuente Naskh digital que muestra harakat y tanween con total nitidez',
        },
        amiri: {
          badge: 'Naskh clásico 📖',
          description: 'Estilo clásico auténtico usado en libros escolares tradicionales',
        },
        cairo: {
          badge: 'Trazos amplios 👁️',
          description: 'Fuente moderna de formas abiertas que brinda gran descanso visual',
        },
        tajawal: {
          badge: 'Suave y cómoda 🌿',
          description: 'Fuente simplificada ideal para tarjetas educativas y pizarras',
        },
        almarai: {
          badge: 'Amigable 🎒',
          description: 'Trazos árabes limpios y redondeados ideales para primaria',
        },
        changa: {
          badge: 'Gruesa y clara 🎯',
          description: 'Fuente audaz de alta presencia ideal para pizarras digitales',
        },
      },
    },
    missedModal: {
      title: 'Repasar palabras y sílabas pendientes',
      emptyTitle: '¡Excelente! No hay palabras pendientes',
      emptyDesc: '¡El estudiante ha leído todas las palabras y sílabas correctamente!',
      introDesc:
        'Esta lista reúne los elementos que presentaron dificultad. Escúchalos o inicia una práctica enfocada:',
      listenItemPrefix: 'Escuchar',
      listenTitle: 'Escuchar',
      markMasteredTitle: 'Marcar como dominada',
      clearListBtn: 'Limpiar lista',
      startPracticeBtn: 'Iniciar práctica enfocada',
    },
    progressModal: {
      title: 'Registro de logros e insignias de lectura',
      earnedCounterSuffix: 'insignias ganadas',
      subtitle: 'Insignias obtenidas con constancia y práctica continua',
      closeAria: 'Cerrar',
      kpiSuccess: 'Lecturas correctas',
      kpiAccuracy: 'Porcentaje de precisión',
      kpiMastered: 'Letras dominadas (15 aciertos)',
      kpiBadges: 'Insignias ganadas',
      mapTitle: 'Mapa de letras árabes dominadas',
      mapOf28: 'de 28',
      mapRequirement: '⭐ Dominar una letra requiere 15 lecturas correctas',
      masteredTag: '✓ Listo',
      itemsMasteredTooltip: 'lecturas logradas',
      badgesSectionTitle: 'Insignias de reto y dominio',
      badgesSectionSuffix: 'insignias totales',
      badgesSectionSubtitle: 'Reconocimientos que premian el esfuerzo real y la perseverancia',
      tabAll: 'Todas',
      tabEarned: 'Ganadas',
      tabBeginner: '🚀 Inicio',
      tabSkills: 'Habilidades',
      tabPerseverance: 'Constancia',
      tabMastery: 'Dominio',
      earnedBadgeStatus: '¡Ganada! 🏆',
      inProgressStatus: 'En progreso ⏳',
      requirementLabel: '🎯 Meta:',
      completedEffort: '¡Meta completada!',
      progressLabel: 'Progreso:',
      resetConfirm: '¿Reiniciar todas las estadísticas e insignias para empezar de cero?',
      resetStatsBtn: 'Reiniciar estadísticas',
      continueBtn: 'Seguir leyendo',
      tiers: {
        bronze: 'Bronce',
        silver: 'Plata',
        gold: 'Oro',
        diamond: 'Diamante',
        legendary: 'Corona Legendaria',
      },
    },
    studentModal: {
      title: 'Perfiles de estudiantes',
      subtitle: 'Agregar, editar o eliminar perfiles',
      closeAria: 'Cerrar',
      activeNow: 'Estudiante activo actual',
      editTooltip: 'Editar datos del estudiante',
      addNewTitle: 'Nuevo estudiante',
      editTitle: 'Editar estudiante',
      cancelBtn: 'Cancelar',
      nameLabel: 'Nombre del estudiante:',
      namePlaceholder: 'Ej. Ahmad, Sara...',
      schoolLabel: 'Escuela / Institución:',
      schoolPlaceholder: 'Ej. Colegio Al-Najah...',
      defaultSchool: 'Escuela Primaria',
      avatarLabel: 'Avatar (Niño / Niña / Foto real):',
      boy: 'Niño',
      girl: 'Niña',
      realPhoto: 'Foto real',
      realPhotoDone: 'Foto lista ✓',
      realPhotoSelected: 'Foto personalizada seleccionada',
      changePhotoBtn: 'Cambiar foto',
      invalidImageError: 'Elige un archivo de imagen válido',
      missingNameError: 'Por favor escribe el nombre del estudiante',
      addStudentBtn: 'Agregar estudiante',
      saveChangesBtn: 'Guardar cambios',
      registeredListPrefix: 'Estudiantes registrados',
      registerNewBtn: 'Nuevo estudiante',
      activeTag: 'Activo',
      editInfoTooltip: 'Editar información',
      deleteConfirmPrefix: '¿Seguro que deseas eliminar al estudiante',
      deleteTooltip: 'Eliminar estudiante',
      closeBtn: 'Cerrar',
    },
    helpModal: {
      title: 'Guía de la aplicación de lectura',
      subtitle: 'Manual para docentes y alumnos sobre lectura árabe interactiva',
      closeAria: 'Cerrar',
      contactTitle: 'Contáctanos',
      contactPill: 'Tu opinión importa',
      contactDesc: 'Nos encanta recibir tus sugerencias y comentarios por correo:',
      copiedBtn: '¡Correo copiado!',
      copyEmailBtn: 'Copiar correo',
      copiedNote: 'Correo electrónico copiado al portapapeles.',
      welcomeTitle: '¡Bienvenido al Juego Interactivo de Lectura!',
      welcomeDesc:
        'Aplicación educativa diseñada para dominar la lectura y el deletreo árabe paso a paso, desde letras y sílabas hasta palabras completas.',
      step1Title: '1. Elegir la letra y su tipo',
      step1Desc:
        'Selecciona cualquiera de las 28 letras del alfabeto árabe y distingue entre letra solar ☀️ y lunar 🌙 para aplicar bien el artículo "Al-".',
      step2Title: '2. Habilidades y reglas clave',
      step2Item1Title: 'Vocales cortas (Harakat):',
      step2Item1Desc: 'Fatha, Damma, Kasra (una letra con sukoon no se lee aislada).',
      step2Item2Title: 'Sílabas:',
      step2Item2Desc: 'Sílabas con sukoon, shadda y artículo solar/lunar.',
      step2Item3Title: 'Vocales largas y Tanween:',
      step2Item3Desc: 'Madd con Alif/Waw/Yaa y Tanween de apertura, cierre y quiebre.',
      step3Title: '3. Botones debajo de la tarjeta',
      step3Listen: 'Escuchar: Pronunciación clara',
      step3Syllables: 'Sílabas: Ver separación',
      step3Correct: 'Correcto: Registrar avance',
      step3Wrong: 'Error: Guardar para repaso',
      step4Title: '4. Iconos de la barra superior',
      step4Desc:
        'Gestiona perfiles, activa el modo nocturno, cambia entre fuentes escolares árabes, usa pantalla completa y ajusta la velocidad de voz.',
      gotItBtn: 'Entendido',
    },
    workspace: {
      focusedPracticeBannerPrefix: '🎯 Práctica enfocada en palabras pendientes (',
      focusedPracticeBannerSuffix: 'elementos)',
      returnToLessonBtn: 'Volver a la lección',
      newBadgeToastHeader: '¡Nueva insignia desbloqueada!',
      viewBadgesBtn: 'Ver insignias 🏆',
      lockedLetterFullNoticePrefix: 'Esta letra está disponible solo en la versión completa. En el',
      lockedLetterFullNoticeMiddle: 'puedes probar las letras',
      lockedLetterDal: 'Dal (د)',
      lockedLetterAnd: 'y',
      lockedLetterMeem: 'Mim (م)',
      lockedLetterFullNoticeEnd: 'con todas sus actividades.',
      unlockAllFullBtn: 'Desbloquear todo (Google / Código)',
      continueGuestBtn: 'Seguir probando Dal y Mim',
      guestFreeLabel: 'Modo Visitante Gratis',
    },
    errorBoundary: {
      title: 'Aviso de la aplicación',
      genericError: 'Ocurrió un error de conexión. Por favor intenta nuevamente.',
      permissionError: 'Sin permisos o sesión expirada. Prueba recargando la página.',
      offlineError: 'No se pudo conectar a la base de datos. Revisa tu internet.',
      retryBtn: 'Reintentar',
      switchAccountBtn: 'Cambiar cuenta',
    },
    errors: {
      AUTH_REQUIRED: 'Debes iniciar sesión con una cuenta de Google verificada primero.',
      INVALID_CODE_FORMAT: 'Formato de código inválido. Usa de 4 a 32 letras o números en inglés.',
      CODE_NOT_FOUND: 'Código de acceso no encontrado. Verifica cómo está escrito.',
      CODE_REVOKED: 'Este código fue revocado por el administrador.',
      CODE_EXHAUSTED: 'Este código ya alcanzó su límite de usos. Solicita uno nuevo.',
      ALREADY_REJECTED:
        'Esta solicitud fue rechazada antes. Ingresa un código válido o escribe a learnwithbrotes@gmail.com.',
      CODE_EXISTS: 'Este código ya existe. Elige otro o genera uno automático.',
      INVALID_EMAIL: 'Ingresa un correo electrónico válido (ej. alumno@gmail.com).',
    },
  },

  fr: {
    appTitle: 'Jeu Interactif de Lecture Arabe',
    appSubtitle: 'Une façon ludique d’apprendre à lire les lettres et mots arabes',
    languageName: 'Français',
    languageMenuTitle: 'Langue de l’interface',
    stages: {
      word: 'Mot',
      syllable: 'Syllabe',
      haraka: 'Voyelles',
      madd: 'Allongement',
      tanween: 'Tanween',
    },
    ofLabel: 'sur',
    header: {
      letterTooltip: 'Lettre',
      profileTooltip: 'Profil',
      profileNameTooltip: 'Profil :',
      fontTooltip: 'Police d’écriture',
      darkModeToDay: 'Mode Jour',
      darkModeToNight: 'Mode Nuit',
      fullscreenExit: 'Quitter plein écran',
      fullscreenEnter: 'Plein écran',
      audioTooltip: 'Audio, volume et vitesse',
      audioPanelTitle: 'Contrôle audio et voix',
      audioMutedBtn: 'Son coupé (Cliquer pour activer)',
      audioActiveBtn: 'Son activé (Cliquer pour couper)',
      speechRateLabel: 'Vitesse de lecture :',
      speechRateSlow: '0.5x (Très lent)',
      speechRateNormal: '0.85x (Recommandé)',
      speechRateFast: '1.3x (Rapide)',
      helpTooltip: 'Guide et contact',
      adminTooltip: 'Gérer codes et accès',
      accountTooltip: 'Compte Google',
      googleAccountFallback: 'Compte Google',
      manageAccessBtn: 'Gérer les codes et demandes',
      signOutBtn: 'Déconnexion',
      unlockFullTooltip: 'Connectez-vous ou entrez un code pour débloquer toutes les lettres',
      guestBannerPrefix: '🎁 Mode Visiteur Gratuit : Seulement',
      guestBannerLetters: 'Dal (د) et Mim (م)',
      guestBannerSuffix: 'accessibles',
      unlockAllLettersBtn: 'Tout débloquer',
    },
    letterSelector: {
      title: 'Choisir la lettre cible',
      closeAria: 'Fermer le menu',
      targetSkill: 'Compétence ciblée :',
      skillHaraka: 'Voyelles',
      skillMadd: 'Madd',
      skillTanween: 'Tanween',
      skillSyllable: 'Syllabes 🧩',
      skillWord: 'Lire des mots 📖',
      skillTexts: 'Lire des textes',
      alphabetHeading: 'Alphabet arabe :',
      sunLetter: '☀️ Lettre solaire',
      moonLetter: '🌙 Lettre lunaire',
      letterPrefix: 'Lettre',
      fullVersionOnlySuffix: '(Version complète uniquement)',
      freeBadge: 'Gratuit',
      guestFooterPrefix: 'Mode Visiteur Gratuit : Seulement',
      guestFooterDal: 'Dal (د)',
      guestFooterAnd: 'et',
      guestFooterMeem: 'Mim (م)',
      guestFooterOnly: 'disponibles',
      masteredFooterPrefix: 'Maîtrisées',
      masteredFooterOf: 'sur',
      masteredFooterLetters: 'lettres',
    },
    flashcard: {
      prevTitle: 'Élément précédent',
      nextTitle: 'Élément suivant',
      tapToListen: 'Appuyer pour écouter la prononciation',
      listenFullWord: 'Écouter le mot entier',
      listenSyllablePrefix: 'Écouter la syllabe seule :',
      correctTitle: 'Correct',
      hideBreakdown: 'Masquer syllabes',
      showBreakdown: 'Voir syllabes',
      speakTitle: 'Lire / Écouter',
      incorrectTitle: 'À revoir',
    },
    timer: {
      secShort: 's',
      resetTitle: 'Réinitialiser le minuteur',
      displayDuration: 'Durée :',
      secondsUnit: 'sec',
      decreaseTime: 'Diminuer le temps',
      increaseTime: 'Augmenter le temps',
      pause: 'Pause',
      autoPlay: 'Lecture auto',
    },
    evalBar: {
      reviewMissed: 'Revoir les difficultés',
      progressBadges: 'Progrès et badges',
      settings: 'Paramètres',
    },
    authGate: {
      verifyingAccount: 'Vérification du compte et des accès...',
      googleOnlyTitle: 'Connexion Google requise',
      googleOnlyDesc:
        'Connectez-vous avec votre compte Google, puis saisissez votre code d’accès ou demandez une autorisation.',
      signInWithGoogle: 'Se connecter avec Google',
      openingSignIn: 'Ouverture de Google...',
      orTryFree: 'Ou essayez gratuitement',
      guestBtnTitle: 'Essai gratuit visiteur (Lettres Dal et Mim)',
      guestBtnSubtitle: 'Testez toutes les étapes et l’audio pour د et م sans inscription',
      contactForCode: 'Contact pour obtenir un code :',
      googleUserFallback: 'Utilisateur Google',
      switchAccount: 'Changer de compte',
      enterWithCodeTitle: 'Entrer avec un code',
      enterWithCodeDesc: 'Si vous avez reçu un code d’accès, saisissez-le ici pour entrer immédiatement :',
      enterCodeBtn: 'Activer et entrer',
      enterCodeMissing: 'Veuillez d’abord saisir un code d’accès.',
      codeActivatedSuccess: 'Code activé ! Ouverture de l’application...',
      codeVerifyFailed: 'Impossible de vérifier le code. Vérifiez votre connexion et réessayez.',
      orSeparator: 'OU',
      pendingTitle: 'Demande en attente d’approbation',
      pendingDescPrefix: 'Dès que l’administrateur (',
      pendingDescSuffix: ') approuvera votre compte, l’application s’ouvrira automatiquement.',
      sentNotePrefix: 'Votre note :',
      rejectedTitle: 'Accès non approuvé pour le moment',
      rejectedDescPrefix: 'Vous pouvez saisir un code valide ci-dessus ou contacter',
      requestAccessTitle: 'Demander l’accès sans code',
      requestAccessDescPrefix: 'Envoyez une demande au responsable (',
      requestAccessDescSuffix: ') pour autoriser votre adresse Google :',
      requestNotePlaceholder: 'Votre nom ou prénom de l’élève (facultatif)',
      sendRequestBtn: 'Envoyer la demande d’accès',
      requestSentSuccess: 'Demande envoyée ! L’application s’ouvrira dès validation.',
      requestSendFailed: 'Impossible d’envoyer la demande maintenant. Réessayez plus tard.',
      tryGuestNowBtn: 'Ou essayer en Mode Visiteur gratuit (Dal et Mim)',
      verifiedEmailNotice: 'Veuillez utiliser un compte Google avec une adresse e-mail vérifiée.',
      popupClosed: 'La fenêtre de connexion a été fermée avant la fin.',
      popupBlocked: 'Le navigateur a bloqué la fenêtre. Autorisez les pop-ups puis réessayez.',
      networkFailed: 'Erreur réseau. Vérifiez votre connexion internet.',
      unauthorizedDomain: 'Ce domaine n’est pas encore autorisé dans Firebase Auth.',
      signInGenericError: 'Échec de connexion avec Google. Veuillez réessayer.',
    },
    adminModal: {
      title: 'Gestion des accès et codes',
      closeAria: 'Fermer',
      tabCodes: 'Codes d’accès',
      tabUsers: 'Utilisateurs',
      tabPreapproved: 'Pré-autorisés',
      createCodeHeading: 'Créer un code d’accès pour les élèves',
      recipientLabel: 'Nom ou description (facultatif)',
      recipientPlaceholder: 'Ex : Élève Omar',
      customCodeLabel: 'Code personnalisé (A-Z/0-9 ou laisser vide)',
      usesLabel: 'Utilisations max :',
      oneUse: '1 fois',
      usesSuffix: 'fois',
      generateCodeBtn: 'Générer un code',
      codeCreateFailed: 'Impossible de créer le code. Veuillez réessayer.',
      codeCreatedSuccess: 'Code créé avec succès :',
      copiedBtn: 'Copié',
      copyCodeBtn: 'Copier le code',
      noCodesYet: 'Aucun code d’accès créé pour le moment.',
      statusActive: 'Actif',
      statusUsed: 'Utilisé',
      statusRevoked: 'Révoqué',
      usagePrefix: 'Utilisations :',
      descriptionPrefix: 'Note :',
      copyCodeTitle: 'Copier le code',
      activateBtn: 'Activer',
      disableBtn: 'Désactiver',
      deleteCodeTitle: 'Supprimer le code',
      noUsersYet: 'Aucune demande ni utilisateur enregistré pour l’instant.',
      userFallback: 'Utilisateur',
      statusApproved: 'Autorisé',
      statusPending: 'En attente',
      statusRejected: 'Refusé',
      sourceCode: 'Code',
      sourcePreapproved: 'Pré-autorisé',
      sourceAdmin: 'Admin',
      sourceRequest: 'Demande',
      notePrefix: 'Note :',
      allowEntryBtn: 'Autoriser',
      stopBtn: 'Suspendre',
      rejectBtn: 'Refuser',
      deleteRecordTitle: 'Supprimer la fiche',
      preapproveHeading: 'Pré-autoriser une adresse Google (sans code)',
      preapproveDesc: 'Ajoutez un e-mail Gmail ici pour permettre l’accès automatique à la connexion :',
      emailPlaceholder: 'eleve@gmail.com',
      emailNotePlaceholder: 'Nom ou note (facultatif)',
      addEmailBtn: 'Ajouter à la liste',
      addEmailFailed: 'Impossible d’ajouter cet e-mail maintenant.',
      addEmailSuccessPrefix: 'Ajouté :',
      addEmailSuccessSuffix: 'à la liste d’accès direct.',
      noPreapprovalsYet: 'Aucune adresse pré-autorisée pour le moment.',
      statusClaimed: 'Activé et connecté',
      statusReady: 'Prêt pour connexion',
      revokeBtn: 'Révoquer',
      deleteBtnTitle: 'Supprimer',
      closeBtn: 'Fermer',
    },
    settingsModal: {
      title: 'Paramètres et personnalisation',
      languageLabel: 'Langue de l’interface',
      languageDesc: 'Choisir la langue des menus (les textes arabes à lire restent intacts)',
      soundEffectsTitle: 'Effets sonores',
      soundEffectsDesc: 'Sons d’encouragement et de réussite',
      autoSpeakTitle: 'Prononciation automatique',
      autoSpeakDesc: 'Prononcer automatiquement la lettre ou le mot choisi',
      speechSpeedTitle: 'Vitesse de prononciation',
      speechSpeedDesc: 'Rythme posé adapté à l’apprentissage',
      speedSlow: 'Lent (0.7x)',
      speedNormal: 'Normal (0.85x)',
      speedFast: 'Rapide (1.0x)',
      colorCodingTitle: 'Couleurs sur lettre et voyelles',
      colorCodingDesc: 'Mettre la lettre en bleu et les signes en rouge',
      fontTitle: 'Police de lecture',
      fontDesc: 'Sakkal Majalla, Readex Pro, Naskh, etc.',
      changeFontBtn: 'Changer la police',
      guestModeTitle: 'Mode Visiteur Gratuit',
      guestModeDesc: 'Lettres Dal (د) et Mim (م) débloquées pour essai',
      unlockAllBtn: 'Connexion / Code',
      connectedGoogleTitle: 'Compte Google connecté',
      codesApprovalsBtn: 'Codes et accès',
      signOutShortBtn: 'Quitter',
      saveAndCloseBtn: 'Enregistrer et fermer',
    },
    fontModal: {
      title: 'Choisir la police de lecture',
      subtitle: 'Polices arabes claires et adaptées à l’apprentissage',
      closeAria: 'Fermer',
      previewLabel: 'Aperçu de la police sélectionnée :',
      appliedNote: 'La police choisie s’applique immédiatement aux cartes',
      confirmBtn: 'Valider la police',
      fonts: {
        sakkal: {
          badge: 'Préférée des profs ⭐',
          description: 'Célèbre police Sakkal Majalla, claire et équilibrée pour l’école',
        },
        readex: {
          badge: 'Simple et nette 👶',
          description: 'Conçue pour faciliter la lecture rapide et le déchiffrage',
        },
        noto: {
          badge: 'Voyelles très nettes ✨',
          description: 'Police Naskh numérique affichant les harakat sans chevauchement',
        },
        amiri: {
          badge: 'Naskh classique 📖',
          description: 'Style classique authentique des manuels scolaires arabes',
        },
        cairo: {
          badge: 'Formes ouvertes 👁️',
          description: 'Police moderne aux caractères larges offrant un grand confort visuel',
        },
        tajawal: {
          badge: 'Douce et fluide 🌿',
          description: 'Police simplifiée idéale pour les cartes éducatives et écrans',
        },
        almarai: {
          badge: 'Adaptée aux enfants 🎒',
          description: 'Tracé arabe propre et arrondi apprécié des jeunes apprenants',
        },
        changa: {
          badge: 'Épaisse et lisible 🎯',
          description: 'Police grasse très visible pour tableaux interactifs',
        },
      },
    },
    missedModal: {
      title: 'Revoir les mots et syllabes manqués',
      emptyTitle: 'Bravo ! Aucun mot à revoir pour le moment',
      emptyDesc: 'L’apprenant a lu tous les mots et syllabes avec succès !',
      introDesc:
        'Cette liste regroupe les éléments ayant posé difficulté. Écoutez-les ou lancez une séance ciblée :',
      listenItemPrefix: 'Écouter',
      listenTitle: 'Écouter',
      markMasteredTitle: 'Marquer comme maîtrisé',
      clearListBtn: 'Vider la liste',
      startPracticeBtn: 'Démarrer l’entraînement ciblé',
    },
    progressModal: {
      title: 'Bilan des progrès et badges de lecture',
      earnedCounterSuffix: 'badges obtenus',
      subtitle: 'Badges de mérite obtenus grâce à une pratique régulière',
      closeAria: 'Fermer',
      kpiSuccess: 'Total lu avec succès',
      kpiAccuracy: 'Taux de précision',
      kpiMastered: 'Lettres maîtrisées (15 réussites)',
      kpiBadges: 'Badges obtenus',
      mapTitle: 'Carte des lettres arabes maîtrisées',
      mapOf28: 'sur 28',
      mapRequirement: '⭐ Maîtriser une lettre demande 15 lectures correctes',
      masteredTag: '✓ Acquis',
      itemsMasteredTooltip: 'lectures réussies',
      badgesSectionTitle: 'Badges de défi et maîtrise',
      badgesSectionSuffix: 'badges au total',
      badgesSectionSubtitle: 'Récompenses valorisant la persévérance et les progrès réels',
      tabAll: 'Tous',
      tabEarned: 'Obtenus',
      tabBeginner: '🚀 Débuts',
      tabSkills: 'Compétences',
      tabPerseverance: 'Persévérance',
      tabMastery: 'Maîtrise',
      earnedBadgeStatus: 'Obtenu 🏆',
      inProgressStatus: 'En cours ⏳',
      requirementLabel: '🎯 Objectif :',
      completedEffort: 'Objectif atteint !',
      progressLabel: 'Progrès :',
      resetConfirm: 'Réinitialiser toutes les statistiques et les badges ?',
      resetStatsBtn: 'Réinitialiser',
      continueBtn: 'Continuer la lecture',
      tiers: {
        bronze: 'Bronze',
        silver: 'Argent',
        gold: 'Or',
        diamond: 'Diamant',
        legendary: 'Couronne Légendaire',
      },
    },
    studentModal: {
      title: 'Gestion des apprenants',
      subtitle: 'Ajouter, modifier ou supprimer un profil',
      closeAria: 'Fermer',
      activeNow: 'Apprenant actif',
      editTooltip: 'Modifier le profil',
      addNewTitle: 'Nouvel apprenant',
      editTitle: 'Modifier les informations',
      cancelBtn: 'Annuler',
      nameLabel: 'Nom de l’apprenant :',
      namePlaceholder: 'Ex : Ahmad, Sara...',
      schoolLabel: 'École / Établissement :',
      schoolPlaceholder: 'Ex : École Al-Najah...',
      defaultSchool: 'École Primaire',
      avatarLabel: 'Avatar (Garçon / Fille / Photo) :',
      boy: 'Garçon',
      girl: 'Fille',
      realPhoto: 'Vraie photo',
      realPhotoDone: 'Photo définie ✓',
      realPhotoSelected: 'Photo sélectionnée depuis votre appareil',
      changePhotoBtn: 'Changer la photo',
      invalidImageError: 'Veuillez choisir une image valide',
      missingNameError: 'Veuillez saisir le nom de l’apprenant',
      addStudentBtn: 'Ajouter',
      saveChangesBtn: 'Enregistrer',
      registeredListPrefix: 'Apprenants enregistrés',
      registerNewBtn: 'Nouveau profil',
      activeTag: 'Actif',
      editInfoTooltip: 'Modifier',
      deleteConfirmPrefix: 'Voulez-vous vraiment supprimer le profil',
      deleteTooltip: 'Supprimer',
      closeBtn: 'Fermer',
    },
    helpModal: {
      title: 'Guide de l’application de lecture',
      subtitle: 'Manuel enseignant et élève pour la lecture arabe interactive',
      closeAria: 'Fermer',
      contactTitle: 'Nous contacter',
      contactPill: 'Vos avis comptent',
      contactDesc: 'Nous serons ravis de recevoir vos suggestions par e-mail :',
      copiedBtn: 'E-mail copié !',
      copyEmailBtn: 'Copier l’e-mail',
      copiedNote: 'Adresse e-mail copiée dans le presse-papiers.',
      welcomeTitle: 'Bienvenue dans le Jeu Interactif de Lecture !',
      welcomeDesc:
        'Application éducative conçue pour maîtriser la lecture et le déchiffrage de l’arabe étape par étape, des lettres aux syllabes puis aux mots complets.',
      step1Title: '1. Choisir la lettre cible et son type',
      step1Desc:
        'Choisissez parmi les 28 lettres arabes et identifiez si elle est solaire ☀️ ou lunaire 🌙 pour bien prononcer l’article « Al- ».',
      step2Title: '2. Compétences et règles essentielles',
      step2Item1Title: 'Voyelles courtes (Harakat) :',
      step2Item1Desc: 'Fatha, Damma, Kasra (une lettre avec soukoun ne se lit pas seule).',
      step2Item2Title: 'Syllabes :',
      step2Item2Desc: 'Syllabes avec soukoun, chadda et article solaire/lunaire.',
      step2Item3Title: 'Voyelles longues et Tanween :',
      step2Item3Desc: 'Madd Alif/Waw/Yaa et Tanween Fath/Damm/Kasr.',
      step3Title: '3. Boutons sous la carte de lecture',
      step3Listen: 'Écouter : Prononciation claire',
      step3Syllables: 'Syllabes : Découpage du mot',
      step3Correct: 'Correct : Valider l’acquis',
      step3Wrong: 'Erreur : Garder pour réviser',
      step4Title: '4. Icônes de la barre supérieure',
      step4Desc:
        'Gérez les profils, activez le mode nuit, changez de police arabe scolaire, passez en plein écran et ajustez la vitesse vocale.',
      gotItBtn: 'Compris',
    },
    workspace: {
      focusedPracticeBannerPrefix: '🎯 Entraînement ciblé sur les mots à revoir (',
      focusedPracticeBannerSuffix: 'éléments)',
      returnToLessonBtn: 'Retour à la leçon',
      newBadgeToastHeader: 'Nouveau badge obtenu !',
      viewBadgesBtn: 'Voir les badges 🏆',
      lockedLetterFullNoticePrefix: 'Cette lettre est réservée à la version complète. En',
      lockedLetterFullNoticeMiddle: 'vous pouvez tester librement les lettres',
      lockedLetterDal: 'Dal (د)',
      lockedLetterAnd: 'et',
      lockedLetterMeem: 'Mim (م)',
      lockedLetterFullNoticeEnd: 'avec toutes leurs activités.',
      unlockAllFullBtn: 'Tout débloquer (Google / Code)',
      continueGuestBtn: 'Continuer avec Dal et Mim',
      guestFreeLabel: 'Mode Visiteur Gratuit',
    },
    errorBoundary: {
      title: 'Avis de l’application',
      genericError: 'Une erreur de connexion est survenue. Veuillez réessayer.',
      permissionError: 'Autorisation refusée ou session expirée. Actualisez la page.',
      offlineError: 'Connexion à la base impossible. Vérifiez votre accès internet.',
      retryBtn: 'Réessayer',
      switchAccountBtn: 'Changer de compte',
    },
    errors: {
      AUTH_REQUIRED: 'Veuillez d’abord vous connecter avec un compte Google vérifié.',
      INVALID_CODE_FORMAT: 'Format de code invalide. Utilisez 4 à 32 lettres/chiffres anglais.',
      CODE_NOT_FOUND: 'Code d’accès introuvable. Vérifiez votre saisie.',
      CODE_REVOKED: 'Ce code d’accès a été désactivé par l’administrateur.',
      CODE_EXHAUSTED: 'Ce code a atteint sa limite d’utilisations. Demandez un nouveau code.',
      ALREADY_REJECTED:
        'Cette demande a été refusée précédemment. Saisissez un code valide ou écrivez à learnwithbrotes@gmail.com.',
      CODE_EXISTS: 'Ce code existe déjà. Choisissez-en un autre ou générez-le.',
      INVALID_EMAIL: 'Veuillez saisir une adresse e-mail valide (ex. eleve@gmail.com).',
    },
  },
};
