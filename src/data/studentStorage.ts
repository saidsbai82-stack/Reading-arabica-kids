/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string;
  name: string;
  school: string;
  avatar: string; // '👦' | '👧' | data:image/... base64
  createdAt: number;
}

const STORAGE_KEY = 'arabic_reading_students_v2';
const ACTIVE_STUDENT_KEY = 'arabic_reading_active_student_v2';

export const DEFAULT_STUDENTS: Student[] = [
  {
    id: 'student-1',
    name: 'أحمد',
    school: 'المدرسة الابتدائية',
    avatar: '👦',
    createdAt: Date.now(),
  },
  {
    id: 'student-2',
    name: 'سارة',
    school: 'المدرسة الابتدائية',
    avatar: '👧',
    createdAt: Date.now() - 10000,
  },
];

export function isPhotoUrl(avatar: string): boolean {
  return typeof avatar === 'string' && (avatar.startsWith('data:image') || avatar.startsWith('http') || avatar.startsWith('/'));
}

export function loadStudents(): Student[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveStudents(DEFAULT_STUDENTS);
      return DEFAULT_STUDENTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_STUDENTS;
  } catch {
    return DEFAULT_STUDENTS;
  }
}

export function saveStudents(students: Student[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (e) {
    console.error('Failed to save students', e);
  }
}

export function loadActiveStudentId(students: Student[]): string {
  try {
    const saved = localStorage.getItem(ACTIVE_STUDENT_KEY);
    if (saved && students.some((s) => s.id === saved)) {
      return saved;
    }
    return students[0]?.id || 'student-1';
  } catch {
    return students[0]?.id || 'student-1';
  }
}

export function saveActiveStudentId(id: string): void {
  try {
    localStorage.setItem(ACTIVE_STUDENT_KEY, id);
  } catch (e) {
    console.error('Failed to save active student ID', e);
  }
}
