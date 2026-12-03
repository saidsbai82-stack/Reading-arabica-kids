/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { X, UserPlus, Trash2, Check, UserCheck, School, Sparkles, Edit3, Camera } from 'lucide-react';
import { Student, isPhotoUrl } from '../data/studentStorage';
import { soundManager } from '../utils/audioSystem';
import { useLanguage } from '../i18n/LanguageContext';

interface StudentProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  students: Student[];
  activeStudentId: string;
  onSelectStudent: (id: string) => void;
  onAddStudent: (name: string, school: string, avatar: string) => void;
  onUpdateStudent: (id: string, name: string, school: string, avatar: string) => void;
  onDeleteStudent: (id: string) => void;
}

export const StudentProfileModal: React.FC<StudentProfileModalProps> = ({
  isOpen,
  onClose,
  students,
  activeStudentId,
  onSelectStudent,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
}) => {
  const { dir, t } = useLanguage();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Form states
  const [formName, setFormName] = useState('');
  const [formSchool, setFormSchool] = useState('');
  const [formAvatar, setFormAvatar] = useState('👦');
  const [formError, setFormError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleStartAdd = () => {
    soundManager.playClick();
    setIsAddingNew(true);
    setEditingId(null);
    setFormName('');
    setFormSchool('');
    setFormAvatar('👦');
    setFormError('');
  };

  const handleStartEdit = (st: Student) => {
    soundManager.playClick();
    setEditingId(st.id);
    setIsAddingNew(false);
    setFormName(st.name);
    setFormSchool(st.school);
    setFormAvatar(st.avatar);
    setFormError('');
  };

  const handleCancelForm = () => {
    setIsAddingNew(false);
    setEditingId(null);
    setFormError('');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setFormError(t.studentModal.invalidImageError);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxDim = 250;
          let w = img.width;
          let h = img.height;
          if (w > h && w > maxDim) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else if (h > maxDim) {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, w, h);
            const compressed = canvas.toDataURL('image/jpeg', 0.85);
            setFormAvatar(compressed);
            setFormError('');
          } else {
            setFormAvatar(reader.result as string);
          }
        };
        img.src = reader.result as string;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      setFormError(t.studentModal.missingNameError);
      return;
    }

    soundManager.playSuccess();
    if (isAddingNew) {
      onAddStudent(formName.trim(), formSchool.trim() || t.studentModal.defaultSchool, formAvatar);
    } else if (editingId) {
      onUpdateStudent(editingId, formName.trim(), formSchool.trim() || t.studentModal.defaultSchool, formAvatar);
    }
    handleCancelForm();
  };

  const activeStudent = students.find((s) => s.id === activeStudentId) || students[0];

  const renderAvatarPreview = (avatarStr: string, sizeClass = 'w-14 h-14') => {
    if (isPhotoUrl(avatarStr)) {
      return (
        <img
          src={avatarStr}
          alt={activeStudent?.name || t.studentModal.realPhoto}
          className={`${sizeClass} rounded-2xl object-cover border-2 border-amber-400 shadow-xs`}
        />
      );
    }
    return (
      <span className={`${sizeClass} rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-3xl shadow-xs`}>
        {avatarStr === '👧' ? '👧' : '👦'}
      </span>
    );
  };

  return (
    <div
      dir={dir}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
    >
      <div className="bg-amber-50 border-3 border-amber-400 rounded-3xl w-full max-w-lg max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🧑‍🎓</span>
            <div>
              <h2 className="text-base sm:text-lg font-black">{t.studentModal.title}</h2>
              <p className="text-[11px] text-amber-200">{t.studentModal.subtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-black/20 hover:bg-black/30 text-white transition cursor-pointer"
            aria-label={t.studentModal.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* Active Student Highlight Card */}
          {activeStudent && !isAddingNew && !editingId && (
            <div className="bg-white border-2 border-emerald-400 rounded-2xl p-3.5 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                {renderAvatarPreview(activeStudent.avatar, 'w-14 h-14')}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <UserCheck className="w-3 h-3" />
                      {t.studentModal.activeNow}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mt-0.5">{activeStudent.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <School className="w-3 h-3 text-slate-400" />
                    {activeStudent.school}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleStartEdit(activeStudent)}
                className="p-2 text-amber-800 hover:bg-amber-100 rounded-xl transition cursor-pointer border border-amber-200"
                title={t.studentModal.editTooltip}
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Form: Add or Edit Student */}
          {isAddingNew || editingId ? (
            <form onSubmit={handleSubmit} className="bg-white border-2 border-amber-300 rounded-2xl p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-amber-100">
                <h3 className="text-sm font-black text-amber-950 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>{isAddingNew ? t.studentModal.addNewTitle : t.studentModal.editTitle}</span>
                </h3>
                <button
                  type="button"
                  onClick={handleCancelForm}
                  className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  {t.studentModal.cancelBtn}
                </button>
              </div>

              {formError && (
                <div className="bg-rose-50 border border-rose-300 text-rose-700 text-xs font-bold px-3 py-1.5 rounded-xl">
                  {formError}
                </div>
              )}

              {/* Student Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.studentModal.nameLabel}
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder={t.studentModal.namePlaceholder}
                  className="w-full bg-slate-50 border border-slate-300 focus:border-amber-500 focus:bg-white rounded-xl px-3 py-2 text-sm font-bold text-slate-800 outline-none transition"
                  autoFocus
                />
              </div>

              {/* School Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.studentModal.schoolLabel}
                </label>
                <input
                  type="text"
                  value={formSchool}
                  onChange={(e) => setFormSchool(e.target.value)}
                  placeholder={t.studentModal.schoolPlaceholder}
                  className="w-full bg-slate-50 border border-slate-300 focus:border-amber-500 focus:bg-white rounded-xl px-3 py-2 text-sm font-bold text-slate-800 outline-none transition"
                />
              </div>

              {/* Avatar Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.studentModal.avatarLabel}
                </label>

                <div className="grid grid-cols-3 gap-2">
                  {/* Option 1: Boy */}
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setFormAvatar('👦');
                    }}
                    className={`p-3 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition cursor-pointer border-2 ${
                      formAvatar === '👦'
                        ? 'bg-amber-100 border-amber-600 shadow-xs scale-102 font-black text-amber-950'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="text-3xl">👦</span>
                    <span className="text-xs font-bold">{t.studentModal.boy}</span>
                  </button>

                  {/* Option 2: Girl */}
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setFormAvatar('👧');
                    }}
                    className={`p-3 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition cursor-pointer border-2 ${
                      formAvatar === '👧'
                        ? 'bg-amber-100 border-amber-600 shadow-xs scale-102 font-black text-amber-950'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="text-3xl">👧</span>
                    <span className="text-xs font-bold">{t.studentModal.girl}</span>
                  </button>

                  {/* Option 3: Real Photo */}
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      fileInputRef.current?.click();
                    }}
                    className={`p-3 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition cursor-pointer border-2 relative ${
                      isPhotoUrl(formAvatar)
                        ? 'bg-emerald-50 border-emerald-600 shadow-xs scale-102 font-black text-emerald-950'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    {isPhotoUrl(formAvatar) ? (
                      <img
                        src={formAvatar}
                        alt={t.studentModal.realPhoto}
                        className="w-8 h-8 rounded-full object-cover border border-emerald-500"
                      />
                    ) : (
                      <Camera className="w-7 h-7 text-amber-700" />
                    )}
                    <span className="text-xs font-bold">
                      {isPhotoUrl(formAvatar) ? t.studentModal.realPhotoDone : t.studentModal.realPhoto}
                    </span>
                  </button>
                </div>

                {/* Hidden File Input for Real Photo Upload */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />

                {isPhotoUrl(formAvatar) && (
                  <div className="mt-2 flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5 text-xs text-emerald-900">
                    <span className="font-bold">{t.studentModal.realPhotoSelected}</span>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-emerald-700 underline font-bold cursor-pointer"
                    >
                      {t.studentModal.changePhotoBtn}
                    </button>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center gap-2">
                <button
                  type="submit"
                  className="btn-tactile-green flex-1 py-2.5 rounded-xl text-white font-black text-xs sm:text-sm border-2 border-emerald-800 shadow-sm transition hover:scale-102 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>{isAddingNew ? t.studentModal.addStudentBtn : t.studentModal.saveChangesBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCancelForm}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  {t.studentModal.cancelBtn}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700">
                  {t.studentModal.registeredListPrefix} ({students.length}):
                </span>
                <button
                  onClick={handleStartAdd}
                  className="flex items-center gap-1 text-xs font-extrabold text-white bg-amber-600 hover:bg-amber-700 px-3 py-1.5 rounded-xl transition shadow-xs cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>{t.studentModal.registerNewBtn}</span>
                </button>
              </div>

              {/* Students List */}
              <div className="space-y-2">
                {students.map((st) => {
                  const isActive = st.id === activeStudentId;
                  return (
                    <div
                      key={st.id}
                      className={`p-3 rounded-2xl border-2 transition flex items-center justify-between ${
                        isActive
                          ? 'bg-emerald-50/70 border-emerald-400 shadow-2xs'
                          : 'bg-white hover:bg-amber-50/50 border-amber-200/80'
                      }`}
                    >
                      <button
                        onClick={() => {
                          soundManager.playClick();
                          onSelectStudent(st.id);
                        }}
                        className="flex-1 flex items-center gap-3 text-start cursor-pointer"
                      >
                        {renderAvatarPreview(st.avatar, 'w-11 h-11')}
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-black text-slate-900 text-sm">{st.name}</span>
                            {isActive && (
                              <span className="text-[10px] bg-emerald-600 text-white font-black px-1.5 py-0.2 rounded-md">
                                {t.studentModal.activeTag}
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-slate-500 block">{st.school}</span>
                        </div>
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleStartEdit(st)}
                          className="p-1.5 text-slate-600 hover:text-amber-800 hover:bg-amber-100 rounded-lg transition cursor-pointer"
                          title={t.studentModal.editInfoTooltip}
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {students.length > 1 && (
                          <button
                            onClick={() => {
                              if (confirm(`${t.studentModal.deleteConfirmPrefix} "${st.name}"?`)) {
                                soundManager.playClick();
                                onDeleteStudent(st.id);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                            title={t.studentModal.deleteTooltip}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-amber-100/70 p-3 border-t border-amber-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold text-xs sm:text-sm transition cursor-pointer shadow-xs"
          >
            {t.studentModal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
