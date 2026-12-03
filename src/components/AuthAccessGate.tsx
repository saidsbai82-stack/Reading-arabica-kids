/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KidsBackground } from './KidsBackground';
import React, { useState } from 'react';
import { signInWithPopup, signOut, User } from 'firebase/auth';
import {
  KeyRound,
  LogOut,
  Clock,
  Send,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Mail,
  Loader2,
  Ban,
  Sparkles,
} from 'lucide-react';
import { auth, googleProvider, OWNER_ADMIN_EMAIL } from '../firebase';
import {
  AccessGrantRecord,
  InviteCodeError,
  redeemInviteCode,
  requestEntryApproval,
} from '../services/accessControl';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface AuthAccessGateProps {
  user: User | null;
  isLoadingAuth: boolean;
  isCheckingGrant: boolean;
  grant: AccessGrantRecord | null;
  authNotice?: string | null;
  onEnterGuestTrial?: () => void;
}

export const AuthAccessGate: React.FC<AuthAccessGateProps> = ({
  user,
  isLoadingAuth,
  isCheckingGrant,
  grant,
  authNotice,
  onEnterGuestTrial,
}) => {
  const { dir, t } = useLanguage();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);

  const [codeInput, setCodeInput] = useState('');
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [codeSuccess, setCodeSuccess] = useState<string | null>(null);

  const [requestNote, setRequestNote] = useState('');
  const [isRequesting, setIsRequesting] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [requestSuccess, setRequestSuccess] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setSignInError(null);
    setIsSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const firebaseCode =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: unknown }).code)
          : '';
      if (firebaseCode === 'auth/popup-closed-by-user' || firebaseCode === 'auth/cancelled-popup-request') {
        setSignInError(t.authGate.popupClosed);
      } else if (firebaseCode === 'auth/popup-blocked') {
        setSignInError(t.authGate.popupBlocked);
      } else if (firebaseCode === 'auth/network-request-failed') {
        setSignInError(t.authGate.networkFailed);
      } else if (firebaseCode === 'auth/unauthorized-domain') {
        setSignInError(t.authGate.unauthorizedDomain);
      } else {
        setSignInError(t.authGate.signInGenericError);
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setCodeError(null);
    setCodeSuccess(null);
    setRequestError(null);
    setRequestSuccess(null);
    setSignInError(null);
    try {
      await signOut(auth);
    } catch {
      // Ignore sign-out errors
    }
  };

  const handleRedeemCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setCodeError(null);
    setCodeSuccess(null);

    if (!codeInput.trim()) {
      setCodeError(t.authGate.enterCodeMissing);
      return;
    }

    setIsRedeeming(true);
    try {
      await redeemInviteCode(user, codeInput);
      setCodeSuccess(t.authGate.codeActivatedSuccess);
      setCodeInput('');
    } catch (err: unknown) {
      if (err instanceof InviteCodeError) {
        setCodeError(err.errorCode ? t.errors[err.errorCode] : err.message);
      } else {
        setCodeError(t.authGate.codeVerifyFailed);
      }
    } finally {
      setIsRedeeming(false);
    }
  };

  const handleRequestAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setRequestError(null);
    setRequestSuccess(null);
    setIsRequesting(true);
    try {
      await requestEntryApproval(user, requestNote);
      setRequestSuccess(t.authGate.requestSentSuccess);
    } catch (err: unknown) {
      if (err instanceof InviteCodeError) {
        setRequestError(err.errorCode ? t.errors[err.errorCode] : err.message);
      } else {
        setRequestError(t.authGate.requestSendFailed);
      }
    } finally {
      setIsRequesting(false);
    }
  };

  if (isLoadingAuth || (user && isCheckingGrant)) {
    return (
      <div
        dir={dir}
        className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      >
        <KidsBackground />
        <div className="bg-white/95 border-3 border-amber-300 rounded-3xl p-8 shadow-2xl max-w-sm w-full text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
          <h2 className="text-lg font-black text-amber-950">{t.appTitle}</h2>
          <p className="text-sm font-bold text-slate-600">{t.authGate.verifyingAccount}</p>
        </div>
      </div>
    );
  }

  // Unauthenticated Screen: Google Sign-In
  if (!user) {
    return (
      <div
        dir={dir}
        className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden"
      >
        <KidsBackground />
        <div className="w-full max-w-md flex justify-end mb-2.5">
          <LanguageSwitcher />
        </div>

        <div className="w-full max-w-md bg-white/95 border-3 border-amber-400 rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
          {/* Header Banner */}
          <div className="bg-gradient-to-l from-amber-700 via-amber-800 to-amber-900 text-white p-6 text-center space-y-2">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-yellow-300 to-amber-400 border-2 border-yellow-100 flex items-center justify-center shadow-lg">
              <span dir="rtl" lang="ar" className="font-arabic-reading text-4xl font-black text-amber-950 leading-none">
                اقْرَأْ
              </span>
            </div>
            <h1 className="text-2xl font-black tracking-tight">{t.appTitle}</h1>
            <p className="text-xs sm:text-sm text-amber-100 font-bold">{t.appSubtitle}</p>
          </div>

          <div className="p-6 space-y-5">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-1.5 text-center">
              <div className="flex items-center justify-center gap-1.5 text-amber-900 font-black text-sm">
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                <span>{t.authGate.googleOnlyTitle}</span>
              </div>
              <p className="text-xs font-bold text-slate-600 leading-relaxed">
                {t.authGate.googleOnlyDesc}
              </p>
            </div>

            {authNotice && (
              <div className="bg-amber-100 border border-amber-300 text-amber-950 rounded-2xl p-3 text-xs font-bold flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                <span>{authNotice}</span>
              </div>
            )}

            {signInError && (
              <div className="bg-rose-50 border border-rose-300 text-rose-800 rounded-2xl p-3 text-xs font-bold flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                <span>{signInError}</span>
              </div>
            )}

            <button
              onClick={handleGoogleSignIn}
              disabled={isSigningIn}
              className="w-full py-3.5 px-5 rounded-2xl bg-white hover:bg-slate-50 active:scale-99 border-2 border-slate-300 hover:border-amber-400 shadow-md transition flex items-center justify-center gap-3 font-black text-slate-800 text-sm sm:text-base cursor-pointer disabled:opacity-60"
            >
              {isSigningIn ? (
                <Loader2 className="w-5 h-5 animate-spin text-amber-700" />
              ) : (
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
              )}
              <span>{isSigningIn ? t.authGate.openingSignIn : t.authGate.signInWithGoogle}</span>
            </button>

            {onEnterGuestTrial && (
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center gap-3 text-xs font-black text-slate-400">
                  <div className="flex-1 h-px bg-amber-200" />
                  <span>{t.authGate.orTryFree}</span>
                  <div className="flex-1 h-px bg-amber-200" />
                </div>

                <button
                  type="button"
                  onClick={onEnterGuestTrial}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-l from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md transition flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                >
                  <span className="font-black text-sm sm:text-base flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-yellow-200 shrink-0" />
                    <span>{t.authGate.guestBtnTitle}</span>
                  </span>
                  <span className="text-[11px] font-bold text-emerald-50">
                    {t.authGate.guestBtnSubtitle}
                  </span>
                </button>
              </div>
            )}

            <div className="pt-2 border-t border-amber-100 text-center text-[11px] font-bold text-slate-500 flex flex-wrap items-center justify-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-amber-600" />
              <span>{t.authGate.contactForCode}</span>
              <span dir="ltr" className="text-amber-900 font-black">
                {OWNER_ADMIN_EMAIL}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated, awaiting invite code or admin approval
  const isPending = grant?.status === 'pending';
  const isRejected = grant?.status === 'rejected';

  return (
    <div
      dir={dir}
      className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden"
    >
      <KidsBackground />
      <div className="w-full max-w-lg flex justify-end mb-2.5">
        <LanguageSwitcher />
      </div>

      <div className="w-full max-w-lg bg-white/95 border-3 border-amber-400 rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
        {/* User Identity Header */}
        <div className="bg-gradient-to-l from-amber-700 via-amber-800 to-amber-900 text-white p-4 sm:p-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || t.authGate.googleUserFallback}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-2xl border-2 border-amber-200 object-cover shrink-0"
              />
            ) : (
              <div className="w-11 h-11 rounded-2xl bg-amber-300 text-amber-950 font-black text-lg flex items-center justify-center shrink-0">
                {(user.displayName || user.email || 'U').slice(0, 1).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <div className="text-sm font-black truncate">
                {user.displayName || t.authGate.googleUserFallback}
              </div>
              <div dir="ltr" className="text-xs text-amber-200 font-bold truncate text-start">
                {user.email}
              </div>
            </div>
          </div>

          <button
            onClick={handleSignOut}
            className="bg-black/25 hover:bg-black/40 text-white text-xs font-bold px-3 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.authGate.switchAccount}</span>
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Option 1: Enter Invite Code */}
          <form
            onSubmit={handleRedeemCode}
            className="bg-amber-50/90 border-2 border-amber-200 rounded-2xl p-4 space-y-3"
          >
            <div className="flex items-center gap-2 text-amber-950 font-black text-sm sm:text-base">
              <div className="p-1.5 bg-amber-200/80 text-amber-900 rounded-xl">
                <KeyRound className="w-4 h-4" />
              </div>
              <span>{t.authGate.enterWithCodeTitle}</span>
            </div>
            <p className="text-xs font-bold text-slate-600">{t.authGate.enterWithCodeDesc}</p>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                dir="ltr"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value.toUpperCase());
                  if (codeError) setCodeError(null);
                }}
                placeholder="BRT-XXXX-XXXX"
                maxLength={32}
                className="flex-1 bg-white border-2 border-amber-300 focus:border-amber-600 focus:outline-none rounded-xl px-3.5 py-2.5 text-center font-mono font-black tracking-wider text-slate-900 text-sm uppercase"
              />
              <button
                type="submit"
                disabled={isRedeeming}
                className="bg-amber-700 hover:bg-amber-800 text-white font-black text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-xs transition cursor-pointer disabled:opacity-60 flex items-center justify-center gap-1.5 shrink-0"
              >
                {isRedeeming ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
                <span>{t.authGate.enterCodeBtn}</span>
              </button>
            </div>

            {codeError && (
              <div className="bg-rose-50 border border-rose-300 text-rose-800 rounded-xl px-3 py-2 text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{codeError}</span>
              </div>
            )}

            {codeSuccess && (
              <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl px-3 py-2 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{codeSuccess}</span>
              </div>
            )}
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 text-xs font-black text-slate-400">
            <div className="flex-1 h-px bg-amber-200" />
            <span>{t.authGate.orSeparator}</span>
            <div className="flex-1 h-px bg-amber-200" />
          </div>

          {/* Option 2: Admin Approval Request / Current Status */}
          {isPending ? (
            <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4 space-y-2.5 text-center">
              <div className="w-11 h-11 mx-auto rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-sm sm:text-base font-black text-blue-950">
                {t.authGate.pendingTitle}
              </h3>
              <p className="text-xs font-bold text-blue-900/80 leading-relaxed">
                {t.authGate.pendingDescPrefix}
                <span dir="ltr">{OWNER_ADMIN_EMAIL}</span>
                {t.authGate.pendingDescSuffix}
              </p>
              {grant?.note && (
                <div className="text-[11px] font-bold bg-white/80 border border-blue-200 rounded-xl px-3 py-1.5 text-slate-700">
                  {t.authGate.sentNotePrefix} {grant.note}
                </div>
              )}
            </div>
          ) : isRejected ? (
            <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 space-y-2 text-center">
              <div className="w-11 h-11 mx-auto rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
                <Ban className="w-6 h-6" />
              </div>
              <h3 className="text-sm sm:text-base font-black text-rose-950">
                {t.authGate.rejectedTitle}
              </h3>
              <p className="text-xs font-bold text-rose-800 leading-relaxed">
                {t.authGate.rejectedDescPrefix}{' '}
                <span dir="ltr" className="font-black">
                  {OWNER_ADMIN_EMAIL}
                </span>
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleRequestAccess}
              className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 space-y-3"
            >
              <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
                <Send className="w-4 h-4 text-emerald-700" />
                <span>{t.authGate.requestAccessTitle}</span>
              </div>
              <p className="text-xs font-bold text-slate-600">
                {t.authGate.requestAccessDescPrefix}
                <span dir="ltr">{OWNER_ADMIN_EMAIL}</span>
                {t.authGate.requestAccessDescSuffix}
              </p>
              <input
                type="text"
                value={requestNote}
                onChange={(e) => setRequestNote(e.target.value)}
                maxLength={200}
                placeholder={t.authGate.requestNotePlaceholder}
                className="w-full bg-white border border-slate-300 focus:border-emerald-600 focus:outline-none rounded-xl px-3 py-2 text-xs sm:text-sm font-bold text-slate-800"
              />
              <button
                type="submit"
                disabled={isRequesting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm py-2.5 px-4 rounded-xl shadow-xs transition cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {isRequesting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                <span>{t.authGate.sendRequestBtn}</span>
              </button>

              {requestError && (
                <div className="bg-rose-50 border border-rose-300 text-rose-800 rounded-xl px-3 py-2 text-xs font-bold">
                  {requestError}
                </div>
              )}
              {requestSuccess && (
                <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl px-3 py-2 text-xs font-bold">
                  {requestSuccess}
                </div>
              )}
            </form>
          )}

          {onEnterGuestTrial && (
            <button
              type="button"
              onClick={onEnterGuestTrial}
              className="w-full py-2.5 px-4 rounded-2xl bg-amber-100/90 hover:bg-amber-200/80 border border-amber-300 text-amber-950 font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-700" />
              <span>{t.authGate.tryGuestNowBtn}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
