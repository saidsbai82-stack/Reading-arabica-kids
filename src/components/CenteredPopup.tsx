/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface CenteredPopupProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  widthClassName?: string;
}

/**
 * Small popup window shown in the center of the screen, on top of the app.
 * Rendered with a portal into <body> so that parent styles (transform,
 * backdrop-filter, overflow...) in the header cannot move or clip it.
 * Closes on backdrop click or Escape key.
 */
export const CenteredPopup: React.FC<CenteredPopupProps> = ({
  open,
  onClose,
  children,
  widthClassName = 'w-72',
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`${widthClassName} max-w-[calc(100vw-2rem)] max-h-[85vh] overflow-y-auto bg-white dark:bg-slate-900 border-4 border-white dark:border-slate-600 rounded-3xl p-4 shadow-2xl animate-fadeIn`}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
};
