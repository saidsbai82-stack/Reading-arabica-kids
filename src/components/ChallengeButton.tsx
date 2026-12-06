/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Trophy } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

// التحدي ديال المشروع الثاني (alifba-2): كيتعرض فنافذة متوسطة والواجهة الرئيسية مظللة
const SITE = 'https://alifba1.onrender.com';

const LABELS: Record<string, { title: string; loading: string }> = {
  ar: { title: 'تحدي', loading: 'جارٍ التحميل...' },
  en: { title: 'Challenge', loading: 'Loading...' },
  es: { title: 'Desafío', loading: 'Cargando...' },
  fr: { title: 'Défi', loading: 'Chargement...' },
};

interface ChallengeButtonProps {
  /** الحرف الحالي (isolated)، التحدي كيتبنى عليه */
  letter?: string;
  /** واش المستعمل عندو وصول كامل (مسجل ومفعّل) فالتطبيق الأول */
  fullAccess?: boolean;
  onOpen?: () => void;
}

export const ChallengeButton: React.FC<ChallengeButtonProps> = ({ letter = 'أ', fullAccess = false, onOpen }) => {
  const { lang } = useLanguage();
  const label = LABELS[lang] || LABELS.ar;
  const [isOpen, setIsOpen] = useState(false);
  const [src, setSrc] = useState('');
  const frameRef = useRef<HTMLIFrameElement | null>(null);
  const fullAccessRef = useRef(fullAccess);
  fullAccessRef.current = fullAccess;

  const open = () => {
    onOpen?.();
    setSrc(`${SITE}/?embed=quiz&letter=${encodeURIComponent(letter)}`);
    setIsOpen(true);
    // مدخل فـ history باش زر الرجوع ديال الهاتف يسد النافذة فقط
    try {
      window.history.pushState({ challenge: 1 }, '');
    } catch {
      // ignore
    }
  };

  const close = useCallback(() => {
    if (window.history.state && window.history.state.challenge) {
      window.history.back(); // popstate غادي يسد النافذة
    } else {
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onPop = () => setIsOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    // النافذة (iframe) كتبعث رسالة ملي المستعمل كيسدها
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== SITE) return;
      if (frameRef.current && e.source !== frameRef.current.contentWindow) return;
      if (e.data && e.data.type === 'close-quiz') close();
      // النافذة كتسول واش المستعمل مفعّل: كنجاوبوها باش ما يعاودش تسجيل الدخول
      if (e.data && e.data.type === 'embed-ready') {
        frameRef.current?.contentWindow?.postMessage(
          { type: 'access', fullAccess: fullAccessRef.current },
          SITE
        );
      }
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('keydown', onKey);
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('message', onMessage);
    };
  }, [isOpen, close]);

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="mt-1.5 w-full py-2 px-2 rounded-2xl text-xs sm:text-sm leading-tight font-extrabold flex items-center justify-center gap-1.5 min-h-[44px] text-center transition cursor-pointer bg-rose-50 hover:bg-rose-100 text-rose-800 border-2 border-rose-100 shadow-[0_3px_0_#f6cdd5] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
      >
        <Trophy className="w-4 h-4" />
        <span>{label.title}</span>
      </button>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            style={{ zIndex: 2147482000, height: '100dvh' }}
            role="dialog"
            aria-label={label.title}
          >
            <div className="absolute inset-0 flex items-center justify-center text-white font-bold">
              {label.loading}
            </div>
            <iframe
              ref={frameRef}
              src={src}
              title={label.title}
              allow="fullscreen; autoplay"
              className="absolute inset-0 w-full h-full border-0 bg-transparent"
              style={{ colorScheme: 'normal' }}
            />
          </div>,
          document.body
        )}
    </>
  );
};
