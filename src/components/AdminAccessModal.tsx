/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  X,
  KeyRound,
  Users,
  MailPlus,
  Plus,
  Copy,
  Check,
  Ban,
  RotateCcw,
  Trash2,
  CheckCircle2,
  XCircle,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import {
  AccessGrantRecord,
  addPreapprovedEmail,
  createInviteCode,
  deleteAccessGrant,
  deleteInviteCode,
  deletePreapprovedEmail,
  InviteCodeError,
  InviteCodeRecord,
  PreapprovedEmailRecord,
  updateAccessGrantStatus,
  updateInviteCodeStatus,
  updatePreapprovedEmailStatus,
} from '../services/accessControl';
import { OWNER_ADMIN_EMAIL } from '../firebase';
import { useLanguage } from '../i18n/LanguageContext';

interface AdminAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  adminUid: string;
  adminEmail: string;
  grants: AccessGrantRecord[];
  codes: InviteCodeRecord[];
  preapprovals: PreapprovedEmailRecord[];
}

type AdminTab = 'codes' | 'users' | 'preapproved';

export const AdminAccessModal: React.FC<AdminAccessModalProps> = ({
  isOpen,
  onClose,
  adminUid,
  adminEmail,
  grants,
  codes,
  preapprovals,
}) => {
  const { dir, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<AdminTab>('codes');

  // Create invite code state
  const [codeLabel, setCodeLabel] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [maxUses, setMaxUses] = useState<number>(1);
  const [isCreatingCode, setIsCreatingCode] = useState(false);
  const [codeFormError, setCodeFormError] = useState<string | null>(null);
  const [latestCreatedCode, setLatestCreatedCode] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Add preapproved email state
  const [emailInput, setEmailInput] = useState('');
  const [emailNote, setEmailNote] = useState('');
  const [isAddingEmail, setIsAddingEmail] = useState(false);
  const [emailFormError, setEmailFormError] = useState<string | null>(null);
  const [emailFormSuccess, setEmailFormSuccess] = useState<string | null>(null);

  // Action feedback
  const [busyActionId, setBusyActionId] = useState<string | null>(null);

  if (!isOpen) return null;

  const pendingCount = grants.filter((g) => g.status === 'pending').length;

  const handleCopyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleCreateCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setCodeFormError(null);
    setLatestCreatedCode(null);
    setIsCreatingCode(true);
    try {
      const created = await createInviteCode(adminUid, {
        customCode: customCode.trim() || undefined,
        label: codeLabel,
        maxUses,
      });
      setLatestCreatedCode(created);
      setCodeLabel('');
      setCustomCode('');
    } catch (err: unknown) {
      if (err instanceof InviteCodeError) {
        setCodeFormError(err.errorCode ? t.errors[err.errorCode] : err.message);
      } else {
        setCodeFormError(t.adminModal.codeCreateFailed);
      }
    } finally {
      setIsCreatingCode(false);
    }
  };

  const handleAddPreapprovedEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailFormError(null);
    setEmailFormSuccess(null);
    setIsAddingEmail(true);
    try {
      await addPreapprovedEmail(adminUid, emailInput, emailNote);
      setEmailFormSuccess(
        `${t.adminModal.addEmailSuccessPrefix} ${emailInput.trim().toLowerCase()} ${t.adminModal.addEmailSuccessSuffix}`
      );
      setEmailInput('');
      setEmailNote('');
    } catch (err: unknown) {
      if (err instanceof InviteCodeError) {
        setEmailFormError(err.errorCode ? t.errors[err.errorCode] : err.message);
      } else {
        setEmailFormError(t.adminModal.addEmailFailed);
      }
    } finally {
      setIsAddingEmail(false);
    }
  };

  const runBusyAction = async (id: string, fn: () => Promise<void>) => {
    setBusyActionId(id);
    try {
      await fn();
    } finally {
      setBusyActionId(null);
    }
  };

  const getGrantedByLabel = (source: AccessGrantRecord['grantedBy'], inviteCode: string) => {
    if (source === 'code') {
      return inviteCode ? `${t.adminModal.sourceCode}: ${inviteCode}` : t.adminModal.sourceCode;
    }
    if (source === 'preapproved') return t.adminModal.sourcePreapproved;
    if (source === 'admin') return t.adminModal.sourceAdmin;
    return t.adminModal.sourceRequest;
  };

  return (
    <div
      dir={dir}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
    >
      <div className="bg-amber-50 border-3 border-amber-400 rounded-3xl w-full max-w-2xl max-h-[88vh] flex flex-col shadow-2xl overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-700 to-amber-900 text-white p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 bg-amber-500/30 rounded-xl shrink-0">
              <ShieldCheck className="w-5 h-5 text-yellow-200" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black truncate">{t.adminModal.title}</h2>
              <p dir="ltr" className="text-[11px] text-amber-200 font-bold truncate text-start">
                {adminEmail || OWNER_ADMIN_EMAIL}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-black/20 hover:bg-black/35 transition cursor-pointer shrink-0"
            aria-label={t.adminModal.closeAria}
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-amber-100/90 border-b border-amber-200 p-2 grid grid-cols-3 gap-2">
          <button
            onClick={() => setActiveTab('codes')}
            className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeTab === 'codes'
                ? 'bg-amber-700 text-white shadow-xs'
                : 'bg-white/80 hover:bg-white text-amber-950 border border-amber-200'
            }`}
          >
            <KeyRound className="w-4 h-4 shrink-0" />
            <span>
              {t.adminModal.tabCodes} ({codes.length})
            </span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition cursor-pointer relative ${
              activeTab === 'users'
                ? 'bg-amber-700 text-white shadow-xs'
                : 'bg-white/80 hover:bg-white text-amber-950 border border-amber-200'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>
              {t.adminModal.tabUsers} ({grants.length})
            </span>
            {pendingCount > 0 && (
              <span className="bg-rose-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full leading-none">
                {pendingCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('preapproved')}
            className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeTab === 'preapproved'
                ? 'bg-amber-700 text-white shadow-xs'
                : 'bg-white/80 hover:bg-white text-amber-950 border border-amber-200'
            }`}
          >
            <MailPlus className="w-4 h-4 shrink-0" />
            <span>
              {t.adminModal.tabPreapproved} ({preapprovals.length})
            </span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {activeTab === 'codes' && (
            <>
              {/* Create Code Form */}
              <form
                onSubmit={handleCreateCode}
                className="bg-white border-2 border-amber-200 rounded-2xl p-4 space-y-3"
              >
                <div className="text-sm font-black text-amber-950 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-amber-700" />
                  <span>{t.adminModal.createCodeHeading}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {t.adminModal.recipientLabel}
                    </label>
                    <input
                      type="text"
                      value={codeLabel}
                      onChange={(e) => setCodeLabel(e.target.value)}
                      maxLength={80}
                      placeholder={t.adminModal.recipientPlaceholder}
                      className="w-full bg-amber-50/50 border border-amber-200 focus:border-amber-500 focus:outline-none rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {t.adminModal.customCodeLabel}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={customCode}
                      onChange={(e) => setCustomCode(e.target.value.toUpperCase())}
                      maxLength={32}
                      placeholder="BRT-..."
                      className="w-full bg-amber-50/50 border border-amber-200 focus:border-amber-500 focus:outline-none rounded-xl px-3 py-2 text-xs font-mono font-bold uppercase text-slate-800"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-bold text-slate-600">
                      {t.adminModal.usesLabel}
                    </span>
                    {[1, 5, 20].map((num) => (
                      <button
                        type="button"
                        key={num}
                        onClick={() => setMaxUses(num)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-black border transition cursor-pointer ${
                          maxUses === num
                            ? 'bg-amber-700 text-white border-amber-800'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {num === 1 ? t.adminModal.oneUse : `${num} ${t.adminModal.usesSuffix}`}
                      </button>
                    ))}
                    <input
                      type="number"
                      min={1}
                      max={500}
                      value={maxUses}
                      onChange={(e) => setMaxUses(Math.min(500, Math.max(1, Number(e.target.value) || 1)))}
                      className="w-16 bg-amber-50/50 border border-amber-200 rounded-lg px-2 py-1 text-xs font-black text-center text-slate-800"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isCreatingCode}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-4 py-2 rounded-xl transition cursor-pointer disabled:opacity-60 flex items-center gap-1.5"
                  >
                    {isCreatingCode ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                    <span>{t.adminModal.generateCodeBtn}</span>
                  </button>
                </div>

                {codeFormError && (
                  <div className="bg-rose-50 border border-rose-300 text-rose-800 rounded-xl px-3 py-2 text-xs font-bold">
                    {codeFormError}
                  </div>
                )}

                {latestCreatedCode && (
                  <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-bold text-emerald-800">
                        {t.adminModal.codeCreatedSuccess}
                      </div>
                      <div dir="ltr" className="text-base font-mono font-black text-emerald-950">
                        {latestCreatedCode}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyText(latestCreatedCode, 'latest-code')}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black px-3 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedId === 'latest-code' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.adminModal.copiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.adminModal.copyCodeBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </form>

              {/* Invite Codes List */}
              <div className="space-y-2.5">
                {codes.length === 0 ? (
                  <div className="bg-white/80 border border-amber-200 rounded-2xl p-6 text-center text-xs font-bold text-slate-500">
                    {t.adminModal.noCodesYet}
                  </div>
                ) : (
                  codes.map((c) => {
                    const isActive = c.status === 'active';
                    const isRevoked = c.status === 'revoked';
                    const isUsed = c.status === 'used';
                    const isBusy = busyActionId === `code-${c.code}`;
                    return (
                      <div
                        key={c.code}
                        className="bg-white border border-amber-200 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              dir="ltr"
                              className="font-mono font-black text-sm bg-amber-100 text-amber-950 px-2.5 py-0.5 rounded-lg border border-amber-300"
                            >
                              {c.code}
                            </span>
                            <span
                              className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${
                                isActive
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : isUsed
                                  ? 'bg-slate-200 text-slate-700'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {isActive
                                ? t.adminModal.statusActive
                                : isUsed
                                ? t.adminModal.statusUsed
                                : t.adminModal.statusRevoked}
                            </span>
                            <span className="text-[11px] font-bold text-slate-500">
                              {t.adminModal.usagePrefix} {c.usedCount} / {c.maxUses}
                            </span>
                          </div>
                          {c.label && (
                            <div className="text-xs font-bold text-slate-700">
                              {t.adminModal.descriptionPrefix} {c.label}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleCopyText(c.code, `copy-${c.code}`)}
                            className="p-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 transition cursor-pointer"
                            title={t.adminModal.copyCodeTitle}
                          >
                            {copiedId === `copy-${c.code}` ? (
                              <Check className="w-4 h-4 text-emerald-700" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>

                          {!isUsed && (
                            <button
                              disabled={isBusy}
                              onClick={() =>
                                runBusyAction(`code-${c.code}`, () =>
                                  updateInviteCodeStatus(c.code, isRevoked ? 'active' : 'revoked')
                                )
                              }
                              className={`px-2.5 py-1.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1 ${
                                isRevoked
                                  ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800'
                                  : 'bg-amber-100 hover:bg-amber-200 text-amber-900'
                              }`}
                            >
                              {isRevoked ? (
                                <>
                                  <RotateCcw className="w-3.5 h-3.5" />
                                  <span>{t.adminModal.activateBtn}</span>
                                </>
                              ) : (
                                <>
                                  <Ban className="w-3.5 h-3.5" />
                                  <span>{t.adminModal.disableBtn}</span>
                                </>
                              )}
                            </button>
                          )}

                          <button
                            disabled={isBusy}
                            onClick={() =>
                              runBusyAction(`code-${c.code}`, () => deleteInviteCode(c.code))
                            }
                            className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition cursor-pointer"
                            title={t.adminModal.deleteCodeTitle}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}

          {activeTab === 'users' && (
            <div className="space-y-2.5">
              {grants.length === 0 ? (
                <div className="bg-white/80 border border-amber-200 rounded-2xl p-6 text-center text-xs font-bold text-slate-500">
                  {t.adminModal.noUsersYet}
                </div>
              ) : (
                grants.map((g) => {
                  const isBusy = busyActionId === `grant-${g.uid}`;
                  return (
                    <div
                      key={g.uid}
                      className={`bg-white border-2 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 ${
                        g.status === 'pending'
                          ? 'border-blue-300'
                          : g.status === 'approved'
                          ? 'border-emerald-200'
                          : 'border-rose-200'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-black text-slate-900">
                            {g.displayName || t.adminModal.userFallback}
                          </span>
                          <span
                            className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${
                              g.status === 'approved'
                                ? 'bg-emerald-100 text-emerald-800'
                                : g.status === 'pending'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {g.status === 'approved'
                              ? t.adminModal.statusApproved
                              : g.status === 'pending'
                              ? t.adminModal.statusPending
                              : t.adminModal.statusRejected}
                          </span>
                          <span className="text-[11px] font-bold text-slate-500">
                            ({getGrantedByLabel(g.grantedBy, g.inviteCode)})
                          </span>
                        </div>
                        <div dir="ltr" className="text-xs font-bold text-slate-600 text-start">
                          {g.email}
                        </div>
                        {g.note && (
                          <div className="text-xs font-bold text-amber-900 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-100">
                            {t.adminModal.notePrefix} {g.note}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        {g.status !== 'approved' && (
                          <button
                            disabled={isBusy}
                            onClick={() =>
                              runBusyAction(`grant-${g.uid}`, () =>
                                updateAccessGrantStatus(g.uid, 'approved')
                              )
                            }
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{t.adminModal.allowEntryBtn}</span>
                          </button>
                        )}
                        {g.status !== 'rejected' && (
                          <button
                            disabled={isBusy}
                            onClick={() =>
                              runBusyAction(`grant-${g.uid}`, () =>
                                updateAccessGrantStatus(g.uid, 'rejected')
                              )
                            }
                            className="bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-black px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>
                              {g.status === 'approved'
                                ? t.adminModal.stopBtn
                                : t.adminModal.rejectBtn}
                            </span>
                          </button>
                        )}
                        <button
                          disabled={isBusy}
                          onClick={() =>
                            runBusyAction(`grant-${g.uid}`, () => deleteAccessGrant(g.uid))
                          }
                          className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 transition cursor-pointer"
                          title={t.adminModal.deleteRecordTitle}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'preapproved' && (
            <>
              <form
                onSubmit={handleAddPreapprovedEmail}
                className="bg-white border-2 border-amber-200 rounded-2xl p-4 space-y-3"
              >
                <div className="text-sm font-black text-amber-950 flex items-center gap-2">
                  <MailPlus className="w-4 h-4 text-emerald-700" />
                  <span>{t.adminModal.preapproveHeading}</span>
                </div>
                <p className="text-xs font-bold text-slate-600">{t.adminModal.preapproveDesc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="email"
                    dir="ltr"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder={t.adminModal.emailPlaceholder}
                    maxLength={160}
                    className="w-full bg-amber-50/50 border border-amber-200 focus:border-amber-500 focus:outline-none rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                  />
                  <input
                    type="text"
                    value={emailNote}
                    onChange={(e) => setEmailNote(e.target.value)}
                    placeholder={t.adminModal.emailNotePlaceholder}
                    maxLength={100}
                    className="w-full bg-amber-50/50 border border-amber-200 focus:border-amber-500 focus:outline-none rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isAddingEmail}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-4 py-2 rounded-xl transition cursor-pointer disabled:opacity-60 flex items-center gap-1.5"
                  >
                    {isAddingEmail ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                    <span>{t.adminModal.addEmailBtn}</span>
                  </button>
                </div>

                {emailFormError && (
                  <div className="bg-rose-50 border border-rose-300 text-rose-800 rounded-xl px-3 py-2 text-xs font-bold">
                    {emailFormError}
                  </div>
                )}
                {emailFormSuccess && (
                  <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl px-3 py-2 text-xs font-bold">
                    {emailFormSuccess}
                  </div>
                )}
              </form>

              <div className="space-y-2.5">
                {preapprovals.length === 0 ? (
                  <div className="bg-white/80 border border-amber-200 rounded-2xl p-6 text-center text-xs font-bold text-slate-500">
                    {t.adminModal.noPreapprovalsYet}
                  </div>
                ) : (
                  preapprovals.map((item) => {
                    const isBusy = busyActionId === `pre-${item.id}`;
                    const isActive = item.status === 'active';
                    const isClaimed = item.status === 'claimed';
                    const isRevoked = item.status === 'revoked';
                    return (
                      <div
                        key={item.id}
                        className="bg-white border border-amber-200 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span dir="ltr" className="text-xs sm:text-sm font-black text-slate-900">
                              {item.email}
                            </span>
                            <span
                              className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${
                                isClaimed
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : isActive
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {isClaimed
                                ? t.adminModal.statusClaimed
                                : isActive
                                ? t.adminModal.statusReady
                                : t.adminModal.statusRevoked}
                            </span>
                          </div>
                          {item.note && (
                            <div className="text-xs font-bold text-slate-600">{item.note}</div>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          {!isClaimed && (
                            <button
                              disabled={isBusy}
                              onClick={() =>
                                runBusyAction(`pre-${item.id}`, () =>
                                  updatePreapprovedEmailStatus(
                                    item.id,
                                    isRevoked ? 'active' : 'revoked'
                                  )
                                )
                              }
                              className={`px-2.5 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${
                                isRevoked
                                  ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800'
                                  : 'bg-amber-100 hover:bg-amber-200 text-amber-900'
                              }`}
                            >
                              {isRevoked ? t.adminModal.activateBtn : t.adminModal.revokeBtn}
                            </button>
                          )}
                          <button
                            disabled={isBusy}
                            onClick={() =>
                              runBusyAction(`pre-${item.id}`, () => deletePreapprovedEmail(item.id))
                            }
                            className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition cursor-pointer"
                            title={t.adminModal.deleteBtnTitle}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="bg-amber-100/80 p-3 border-t border-amber-200 flex justify-end">
          <button
            onClick={onClose}
            className="bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs sm:text-sm px-6 py-2 rounded-xl transition cursor-pointer"
          >
            {t.adminModal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
