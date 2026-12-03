/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType, OWNER_ADMIN_EMAIL } from '../firebase';
import { AccessErrorCode } from '../i18n/translations';

export const GUEST_ALLOWED_LETTER_IDS: ReadonlySet<string> = new Set(['daal', 'meem']);

export function isGuestLetterAllowed(letterId: string): boolean {
  return GUEST_ALLOWED_LETTER_IDS.has(letterId);
}

export type AccessStatus = 'pending' | 'approved' | 'rejected';
export type GrantSource = 'request' | 'code' | 'admin' | 'preapproved';
export type InviteCodeStatus = 'active' | 'used' | 'revoked';
export type PreapprovalStatus = 'active' | 'claimed' | 'revoked';

export interface AccessGrantRecord {
  uid: string;
  email: string;
  displayName: string;
  status: AccessStatus;
  grantedBy: GrantSource;
  inviteCode: string;
  preapprovalId: string;
  note: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface InviteCodeRecord {
  code: string;
  label: string;
  status: InviteCodeStatus;
  maxUses: number;
  usedCount: number;
  createdByUid: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface PreapprovedEmailRecord {
  id: string;
  email: string;
  note: string;
  status: PreapprovalStatus;
  createdByUid: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export class InviteCodeError extends Error {
  errorCode?: AccessErrorCode;
  constructor(message: string, errorCode?: AccessErrorCode) {
    super(message);
    this.name = 'InviteCodeError';
    this.errorCode = errorCode;
  }
}

export function normalizeEmail(email: string | null | undefined): string {
  return (email || '').trim().toLowerCase();
}

export function isOwnerAdminEmail(email: string | null | undefined): boolean {
  return normalizeEmail(email) === OWNER_ADMIN_EMAIL;
}

export function normalizeInviteCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '');
}

export function isValidInviteCodeFormat(code: string): boolean {
  return /^[A-Z0-9_-]{4,32}$/.test(code);
}

export function isValidEmailAddress(email: string): boolean {
  return email.length >= 3 && email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function cleanDisplayName(user: User): string {
  return (user.displayName || user.email || 'متعلم').trim().slice(0, 120);
}

function randomChars(alphabet: string, length: number): string {
  const values = new Uint32Array(length);
  crypto.getRandomValues(values);
  let out = '';
  for (let i = 0; i < length; i++) {
    out += alphabet[values[i] % alphabet.length];
  }
  return out;
}

export function generateRandomInviteCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return `BRT-${randomChars(alphabet, 4)}-${randomChars(alphabet, 4)}`;
}

function generatePreapprovalId(): string {
  const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return `pre_${randomChars(alphabet, 18)}`;
}

export async function checkUserIsAdmin(user: User): Promise<boolean> {
  if (!user.emailVerified) {
    return false;
  }
  if (isOwnerAdminEmail(user.email)) {
    return true;
  }
  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export function subscribeToMyAccessGrant(
  uid: string,
  onData: (grant: AccessGrantRecord | null) => void,
  onError: (err: Error) => void
): () => void {
  const path = `accessGrants/${uid}`;
  return onSnapshot(
    doc(db, 'accessGrants', uid),
    (snap) => {
      if (!snap.exists()) {
        onData(null);
        return;
      }
      onData(snap.data() as AccessGrantRecord);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function claimPreapprovedEmailIfAny(user: User): Promise<boolean> {
  if (!user.email || !user.emailVerified) {
    return false;
  }
  const emailLower = normalizeEmail(user.email);
  const path = 'preapprovedEmails';

  try {
    const q = query(collection(db, 'preapprovedEmails'), where('email', '==', emailLower));
    const snap = await getDocs(q);
    const activeDoc = snap.docs.find((d) => d.data()?.status === 'active');
    if (!activeDoc) {
      return false;
    }

    const claimed = await runTransaction(db, async (tx) => {
      const preRef = doc(db, 'preapprovedEmails', activeDoc.id);
      const grantRef = doc(db, 'accessGrants', user.uid);
      const preSnap = await tx.get(preRef);
      const grantSnap = await tx.get(grantRef);

      if (!preSnap.exists()) return false;
      const preData = preSnap.data();
      if (preData.status !== 'active' || preData.email !== emailLower) {
        return false;
      }

      if (grantSnap.exists() && grantSnap.data().status === 'approved') {
        return false;
      }

      tx.update(preRef, {
        status: 'claimed',
        updatedAt: serverTimestamp(),
      });

      if (grantSnap.exists()) {
        tx.update(grantRef, {
          status: 'approved',
          grantedBy: 'preapproved',
          displayName: cleanDisplayName(user),
          inviteCode: '',
          preapprovalId: activeDoc.id,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.set(grantRef, {
          uid: user.uid,
          email: emailLower,
          displayName: cleanDisplayName(user),
          status: 'approved',
          grantedBy: 'preapproved',
          inviteCode: '',
          preapprovalId: activeDoc.id,
          note: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      return true;
    });

    return claimed;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function requestEntryApproval(user: User, note: string): Promise<void> {
  if (!user.email || !user.emailVerified) {
    throw new InviteCodeError('يجب تسجيل الدخول ببريد جوجل موثّق أولاً.', 'AUTH_REQUIRED');
  }

  const emailLower = normalizeEmail(user.email);
  const displayName = cleanDisplayName(user);
  const cleanNote = note.trim().slice(0, 200);
  const grantRef = doc(db, 'accessGrants', user.uid);
  const path = `accessGrants/${user.uid}`;

  try {
    const existingSnap = await getDoc(grantRef);
    if (existingSnap.exists()) {
      const data = existingSnap.data() as AccessGrantRecord;
      if (data.status === 'approved') {
        return;
      }
      if (data.status === 'rejected') {
        throw new InviteCodeError(
          `تم رفض الطلب مسبقاً. يمكنك إدخال كود دخول صالح أو التواصل مع ${OWNER_ADMIN_EMAIL}`,
          'ALREADY_REJECTED'
        );
      }
      await updateDoc(grantRef, {
        status: 'pending',
        grantedBy: 'request',
        displayName,
        note: cleanNote,
        inviteCode: '',
        preapprovalId: '',
        updatedAt: serverTimestamp(),
      });
      return;
    }

    await setDoc(grantRef, {
      uid: user.uid,
      email: emailLower,
      displayName,
      status: 'pending',
      grantedBy: 'request',
      inviteCode: '',
      preapprovalId: '',
      note: cleanNote,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    if (error instanceof InviteCodeError) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function redeemInviteCode(user: User, rawCode: string): Promise<void> {
  if (!user.email || !user.emailVerified) {
    throw new InviteCodeError('يجب تسجيل الدخول ببريد جوجل موثّق أولاً.', 'AUTH_REQUIRED');
  }

  const code = normalizeInviteCode(rawCode);
  if (!isValidInviteCodeFormat(code)) {
    throw new InviteCodeError(
      'صيغة كود الدخول غير صحيحة. يجب أن يتكون من 4 إلى 32 حرفاً أو رقماً بالإنجليزية.',
      'INVALID_CODE_FORMAT'
    );
  }

  const emailLower = normalizeEmail(user.email);
  const displayName = cleanDisplayName(user);
  const codeRef = doc(db, 'inviteCodes', code);
  const grantRef = doc(db, 'accessGrants', user.uid);

  try {
    await runTransaction(db, async (tx) => {
      const codeSnap = await tx.get(codeRef);
      const grantSnap = await tx.get(grantRef);

      if (grantSnap.exists() && grantSnap.data().status === 'approved') {
        return;
      }

      if (!codeSnap.exists()) {
        throw new InviteCodeError(
          'كود الدخول غير موجود، تأكد من كتابته بشكل صحيح.',
          'CODE_NOT_FOUND'
        );
      }

      const codeData = codeSnap.data() as InviteCodeRecord;
      if (codeData.status === 'revoked') {
        throw new InviteCodeError('تم إلغاء هذا الكود من قِبل الإدارة.', 'CODE_REVOKED');
      }
      if (codeData.status === 'used' || codeData.usedCount >= codeData.maxUses) {
        throw new InviteCodeError(
          'تم استهلاك هذا الكود بالكامل، اطلب كوداً جديداً من الإدارة.',
          'CODE_EXHAUSTED'
        );
      }

      const nextUsedCount = codeData.usedCount + 1;
      const nextStatus: InviteCodeStatus = nextUsedCount >= codeData.maxUses ? 'used' : 'active';

      tx.update(codeRef, {
        usedCount: nextUsedCount,
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });

      if (grantSnap.exists()) {
        tx.update(grantRef, {
          status: 'approved',
          grantedBy: 'code',
          displayName,
          inviteCode: code,
          preapprovalId: '',
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.set(grantRef, {
          uid: user.uid,
          email: emailLower,
          displayName,
          status: 'approved',
          grantedBy: 'code',
          inviteCode: code,
          preapprovalId: '',
          note: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    if (error instanceof InviteCodeError) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, `inviteCodes/${code}`);
  }
}

function getTimestampMillis(ts?: Timestamp | null): number {
  if (!ts) return 0;
  try {
    return ts.toMillis();
  } catch {
    return 0;
  }
}

export function subscribeToAdminCollections(
  onGrants: (grants: AccessGrantRecord[]) => void,
  onCodes: (codes: InviteCodeRecord[]) => void,
  onPreapprovals: (items: PreapprovedEmailRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const unsubGrants = onSnapshot(
    collection(db, 'accessGrants'),
    (snap) => {
      const list = snap.docs.map((d) => d.data() as AccessGrantRecord);
      list.sort((a, b) => getTimestampMillis(b.updatedAt) - getTimestampMillis(a.updatedAt));
      onGrants(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'accessGrants');
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );

  const unsubCodes = onSnapshot(
    collection(db, 'inviteCodes'),
    (snap) => {
      const list = snap.docs.map((d) => d.data() as InviteCodeRecord);
      list.sort((a, b) => getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt));
      onCodes(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'inviteCodes');
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );

  const unsubPreapprovals = onSnapshot(
    collection(db, 'preapprovedEmails'),
    (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<PreapprovedEmailRecord, 'id'>),
      }));
      list.sort((a, b) => getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt));
      onPreapprovals(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'preapprovedEmails');
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );

  return () => {
    unsubGrants();
    unsubCodes();
    unsubPreapprovals();
  };
}

export async function createInviteCode(
  adminUid: string,
  options: { customCode?: string; label: string; maxUses: number }
): Promise<string> {
  const maxUses = Math.min(500, Math.max(1, Math.floor(options.maxUses || 1)));
  const label = options.label.trim().slice(0, 80);
  const code = options.customCode?.trim()
    ? normalizeInviteCode(options.customCode)
    : generateRandomInviteCode();

  if (!isValidInviteCodeFormat(code)) {
    throw new InviteCodeError(
      'الكود يجب أن يتكون من 4 إلى 32 حرفاً أو رقماً بالإنجليزية (A-Z, 0-9, -, _) فقط.',
      'INVALID_CODE_FORMAT'
    );
  }

  const codeRef = doc(db, 'inviteCodes', code);
  const path = `inviteCodes/${code}`;

  try {
    const existingSnap = await getDoc(codeRef);
    if (existingSnap.exists()) {
      throw new InviteCodeError(
        'هذا الكود موجود مسبقاً، اختر كوداً آخر أو ولّد كوداً تلقائياً.',
        'CODE_EXISTS'
      );
    }

    await setDoc(codeRef, {
      code,
      label,
      status: 'active',
      maxUses,
      usedCount: 0,
      createdByUid: adminUid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return code;
  } catch (error) {
    if (error instanceof InviteCodeError) {
      throw error;
    }
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateInviteCodeStatus(
  codeId: string,
  status: 'active' | 'revoked'
): Promise<void> {
  const path = `inviteCodes/${codeId}`;
  try {
    await updateDoc(doc(db, 'inviteCodes', codeId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInviteCode(codeId: string): Promise<void> {
  const path = `inviteCodes/${codeId}`;
  try {
    await deleteDoc(doc(db, 'inviteCodes', codeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateAccessGrantStatus(
  userId: string,
  status: AccessStatus,
  note?: string
): Promise<void> {
  const path = `accessGrants/${userId}`;
  try {
    const payload: Record<string, unknown> = {
      status,
      grantedBy: 'admin',
      updatedAt: serverTimestamp(),
    };
    if (typeof note === 'string') {
      payload.note = note.trim().slice(0, 200);
    }
    await updateDoc(doc(db, 'accessGrants', userId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteAccessGrant(userId: string): Promise<void> {
  const path = `accessGrants/${userId}`;
  try {
    await deleteDoc(doc(db, 'accessGrants', userId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function addPreapprovedEmail(
  adminUid: string,
  rawEmail: string,
  note: string
): Promise<void> {
  const emailLower = normalizeEmail(rawEmail);
  if (!isValidEmailAddress(emailLower)) {
    throw new InviteCodeError(
      'يرجى إدخال بريد إلكتروني صحيح (مثل example@gmail.com).',
      'INVALID_EMAIL'
    );
  }

  const id = generatePreapprovalId();
  const path = `preapprovedEmails/${id}`;
  try {
    await setDoc(doc(db, 'preapprovedEmails', id), {
      email: emailLower,
      note: note.trim().slice(0, 100),
      status: 'active',
      createdByUid: adminUid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updatePreapprovedEmailStatus(
  id: string,
  status: 'active' | 'revoked'
): Promise<void> {
  const path = `preapprovedEmails/${id}`;
  try {
    await updateDoc(doc(db, 'preapprovedEmails', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deletePreapprovedEmail(id: string): Promise<void> {
  const path = `preapprovedEmails/${id}`;
  try {
    await deleteDoc(doc(db, 'preapprovedEmails', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
