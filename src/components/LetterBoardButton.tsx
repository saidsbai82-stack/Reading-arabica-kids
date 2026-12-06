/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { LayoutGrid, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

// لوحة الحروف (المشروع الثاني) في وضع embed: كتبان غير لوحة الحروف وشريط الحروف
const SITE = 'https://alifba1.onrender.com';
const BOARD_URL = `${SITE}/?embed=1`;

const LABELS: Record<string, { title: string; close: string; loading: string }> = {
  ar: { title: 'قراءة لوحة الحروف', close: 'إغلاق', loading: 'جارٍ التحميل...' },
  en: { title: 'Letter Board Reading', close: 'Close', loading: 'Loading...' },
  es: { title: 'Lectura del tablero de letras', close: 'Cerrar', loading: 'Cargando...' },
  fr: { title: 'Lecture du tableau des lettres', close: 'Fermer', loading: 'Chargement...' },
};

interface LetterBoardButtonProps {
  /** واش المستعمل عندو وصول كامل (مسجل ومفعّل) فالتطبيق الأول */
  fullAccess?: boolean;
  onOpen?: () => void;
}

export const LetterBoardButton: React.FC<LetterBoardButtonProps> = ({ fullAccess = false, onOpen }) => {
  const { lang } = useLanguage();
  const label = LABELS[lang] || LABELS.ar;
  const [isOpen, setIsOpen] = useState(false);
  const frameRef = useRef<HTMLIFrameElement | null>(null);
  const fullAccessRef = useRef(fullAccess);
  fullAccessRef.current = fullAccess;

  const open = () => {
    onOpen?.();
    setIsOpen(true);
    // نزيدو مدخل فـ history باش زر الرجوع ديال الهاتف يسد اللوحة وما يخرجش من التطبيق
    try {
      window.history.pushState({ letterBoard: 1 }, '');
    } catch {
      // ignore
    }
  };

  const close = useCallback(() => {
    if (window.history.state && window.history.state.letterBoard) {
      window.history.back(); // popstate غادي يسد اللوحة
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
    // اللوحة كتسول واش المستعمل مفعّل: كنجاوبوها باش ما يعاودش تسجيل الدخول
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== SITE) return;
      if (frameRef.current && e.source !== frameRef.current.contentWindow) return;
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
        className="mt-1.5 w-full py-2 px-2 rounded-2xl text-xs sm:text-sm leading-tight font-extrabold flex items-center justify-center gap-1.5 min-h-[44px] text-center transition cursor-pointer bg-violet-50 hover:bg-violet-100 text-violet-800 border-2 border-violet-100 shadow-[0_3px_0_#d9d0f5] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
      >
        <LayoutGrid className="w-4 h-4" />
        <span>{label.title}</span>
      </button>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 flex flex-col bg-[#bde6fb]"
            style={{ zIndex: 2147482000, height: '100dvh' }}
            role="dialog"
            aria-label={label.title}
          >
            <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-white/95 border-b-2 border-sky-200 shadow-sm">
              <h2 className="text-sm sm:text-base font-black text-sky-900 truncate">{label.title}</h2>
              <button
                type="button"
                onClick={close}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs sm:text-sm font-extrabold cursor-pointer"
                aria-label={label.close}
              >
                <X className="w-4 h-4" />
                <span>{label.close}</span>
              </button>
            </div>
            <div className="relative flex-1 min-h-0">
              <div className="absolute inset-0 flex items-center justify-center text-sky-800 font-bold">
                {label.loading}
              </div>
              <iframe
                ref={frameRef}
                src={BOARD_URL}
                title={label.title}
                allow="fullscreen; autoplay"
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
