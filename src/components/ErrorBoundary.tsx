/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { signOut } from 'firebase/auth';
import { RefreshCw, LogOut, AlertTriangle } from 'lucide-react';
import { auth } from '../firebase';
import { useLanguage } from '../i18n/LanguageContext';
import { AppTranslations } from '../i18n/translations';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  dir: 'rtl' | 'ltr';
  strings: AppTranslations['errorBoundary'];
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorType: 'generic' | 'permission' | 'offline';
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorType: 'generic',
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let errorType: 'generic' | 'permission' | 'offline' = 'generic';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed && typeof parsed.error === 'string') {
        if (parsed.error.toLowerCase().includes('permission')) {
          errorType = 'permission';
        } else if (parsed.error.toLowerCase().includes('offline')) {
          errorType = 'offline';
        }
      }
    } catch {
      // Keep default generic type
    }
    return {
      hasError: true,
      errorType,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleSignOutAndReload = async () => {
    try {
      await signOut(auth);
    } catch {
      // Ignore sign-out errors during recovery
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const { strings, dir } = this.props;
      const message =
        this.state.errorType === 'permission'
          ? strings.permissionError
          : this.state.errorType === 'offline'
          ? strings.offlineError
          : strings.genericError;

      return (
        <div
          dir={dir}
          className="min-h-screen bg-amber-50 flex items-center justify-center p-4 text-slate-900"
        >
          <div className="w-full max-w-md bg-white border-3 border-amber-400 rounded-3xl p-6 shadow-2xl text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h1 className="text-xl font-black text-amber-950">{strings.title}</h1>
            <p className="text-sm font-bold text-slate-600 leading-relaxed">{message}</p>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                onClick={this.handleReload}
                className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-black text-sm py-2.5 px-4 rounded-xl transition cursor-pointer flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{strings.retryBtn}</span>
              </button>
              <button
                onClick={this.handleSignOutAndReload}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm py-2.5 px-4 rounded-xl transition cursor-pointer flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>{strings.switchAccountBtn}</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export const LocalizedErrorBoundary: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { dir, t } = useLanguage();
  return (
    <ErrorBoundary dir={dir} strings={t.errorBoundary}>
      {children}
    </ErrorBoundary>
  );
};
