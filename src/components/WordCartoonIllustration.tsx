/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { getAdditionalCartoon } from './additionalCartoons';

interface WordCartoonIllustrationProps {
  wordText: string;
  wordMeaning?: string;
  icon?: string;
  imageUrl?: string;
  className?: string;
}

/**
 * High-fidelity, child-friendly vector cartoon illustrations crafted specifically
 * for early childhood literacy and Arabic vocabulary words.
 */
export const WordCartoonIllustration: React.FC<WordCartoonIllustrationProps> = ({
  wordText,
  wordMeaning,
  icon,
  imageUrl,
  className = 'w-full h-full',
}) => {
  // Normalize Arabic text to find matching cartoon
  const cleanText = wordText.replace(/[ًٌٍَُِّْ]/g, '').trim();

  // Render dedicated cartoon scene based on the word
  const renderCartoon = () => {
    if (imageUrl) {
      return (
        <img
          src={imageUrl}
          alt={wordMeaning || wordText}
          className="w-full h-full object-contain rounded-2xl drop-shadow-sm select-none"
          loading="lazy"
        />
      );
    }

    const additional = getAdditionalCartoon(cleanText);
    if (additional) {
      return additional;
    }

    switch (cleanText) {
      case 'قرد':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEF3C7" />
            <circle cx="58" cy="80" r="14" fill="#B45309" />
            <circle cx="58" cy="80" r="8" fill="#FDE68A" />
            <circle cx="142" cy="80" r="14" fill="#B45309" />
            <circle cx="142" cy="80" r="8" fill="#FDE68A" />
            <circle cx="100" cy="95" r="42" fill="#92400E" />
            <ellipse cx="100" cy="105" rx="30" ry="24" fill="#FDE68A" />
            <ellipse cx="100" cy="98" rx="5" ry="3.5" fill="#1E293B" />
            <circle cx="86" cy="88" r="5" fill="#1E293B" />
            <circle cx="85" cy="86" r="1.5" fill="#FFFFFF" />
            <circle cx="114" cy="88" r="5" fill="#1E293B" />
            <circle cx="113" cy="86" r="1.5" fill="#FFFFFF" />
            <path d="M88 114 Q100 126 112 114" stroke="#92400E" strokeWidth="3" strokeLinecap="round" fill="none" />
            <ellipse cx="100" cy="155" rx="34" ry="26" fill="#92400E" />
            <ellipse cx="100" cy="155" rx="20" ry="16" fill="#FDE68A" />
          </svg>
        );

      case 'شمس':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEFCE8" />
            {/* Sun Rays */}
            <g stroke="#F59E0B" strokeWidth="5" strokeLinecap="round">
              <line x1="100" y1="25" x2="100" y2="40" />
              <line x1="100" y1="160" x2="100" y2="175" />
              <line x1="25" y1="100" x2="40" y2="100" />
              <line x1="160" y1="100" x2="175" y2="100" />
              <line x1="45" y1="45" x2="58" y2="58" />
              <line x1="142" y1="142" x2="155" y2="155" />
              <line x1="155" y1="45" x2="142" y2="58" />
              <line x1="58" y1="142" x2="45" y2="155" />
            </g>
            <circle cx="100" cy="100" r="48" fill="#FBBF24" stroke="#F59E0B" strokeWidth="3" />
            <circle cx="84" cy="92" r="5" fill="#78350F" />
            <circle cx="116" cy="92" r="5" fill="#78350F" />
            <circle cx="75" cy="102" r="6" fill="#F87171" opacity="0.6" />
            <circle cx="125" cy="102" r="6" fill="#F87171" opacity="0.6" />
            <path d="M88 112 Q100 125 112 112" stroke="#78350F" strokeWidth="3" strokeLinecap="round" fill="none" />
          </svg>
        );

      case 'سمك':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#E0F2FE" />
            <circle cx="50" cy="60" r="5" fill="#BAE6FD" />
            <circle cx="65" cy="45" r="8" fill="#BAE6FD" />
            <polygon points="150,105 185,75 185,135" fill="#F97316" />
            <ellipse cx="105" cy="105" rx="55" ry="38" fill="#FB923C" stroke="#EA580C" strokeWidth="3" />
            <circle cx="75" cy="95" r="6" fill="#FFFFFF" />
            <circle cx="73" cy="95" r="3.5" fill="#1E293B" />
            <path d="M72 115 Q82 120 90 115" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M110 90 Q125 105 110 120" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" fill="none" />
          </svg>
        );

      case 'قلم':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#F0FDF4" />
            <g transform="rotate(-40 100 100)">
              <polygon points="100,30 85,60 115,60" fill="#FDE68A" />
              <polygon points="100,30 92,45 108,45" fill="#1E293B" />
              <rect x="85" y="60" width="30" height="85" fill="#F59E0B" stroke="#D97706" strokeWidth="2" />
              <rect x="85" y="145" width="30" height="15" fill="#94A3B8" />
              <rect x="85" y="160" width="30" height="20" rx="6" fill="#F43F5E" />
            </g>
          </svg>
        );

      case 'هدية':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FDF2F8" />
            <ellipse cx="85" cy="65" rx="15" ry="10" fill="#EC4899" transform="rotate(-20 85 65)" />
            <ellipse cx="115" cy="65" rx="15" ry="10" fill="#EC4899" transform="rotate(20 115 65)" />
            <circle cx="100" cy="68" r="6" fill="#DB2777" />
            <rect x="55" y="75" width="90" height="20" rx="4" fill="#F43F5E" />
            <rect x="60" y="95" width="80" height="70" rx="6" fill="#FB7185" stroke="#E11D48" strokeWidth="2.5" />
            <rect x="92" y="75" width="16" height="90" fill="#FDE047" />
            <rect x="60" y="125" width="80" height="14" fill="#FDE047" />
          </svg>
        );

      case 'فيل':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#EFF6FF" />
            <ellipse cx="115" cy="120" rx="50" ry="38" fill="#94A3B8" stroke="#64748B" strokeWidth="3" />
            <circle cx="75" cy="95" r="32" fill="#94A3B8" stroke="#64748B" strokeWidth="3" />
            <ellipse cx="100" cy="90" rx="18" ry="24" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            <path d="M60 100 Q45 110 50 135 Q55 145 65 138" stroke="#64748B" strokeWidth="6" strokeLinecap="round" fill="none" />
            <circle cx="70" cy="85" r="4.5" fill="#1E293B" />
            <circle cx="68.5" cy="83.5" r="1.5" fill="#FFFFFF" />
            <rect x="90" y="150" width="14" height="28" rx="5" fill="#94A3B8" stroke="#64748B" strokeWidth="2" />
            <rect x="130" y="150" width="14" height="28" rx="5" fill="#94A3B8" stroke="#64748B" strokeWidth="2" />
          </svg>
        );

      case 'دار':
      case 'داري':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEF3C7" />
            <circle cx="165" cy="40" r="18" fill="#FBBF24" />
            <polygon points="100,45 30,105 170,105" fill="#DC2626" stroke="#991B1B" strokeWidth="3" />
            <rect x="45" y="105" width="110" height="75" rx="6" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
            <rect x="85" y="125" width="30" height="55" rx="4" fill="#2563EB" stroke="#1D4ED8" strokeWidth="2" />
            <circle cx="92" cy="155" r="3.5" fill="#FDE047" />
            <rect x="55" y="120" width="22" height="22" rx="4" fill="#93C5FD" stroke="#1E40AF" strokeWidth="1.5" />
            <rect x="123" y="120" width="22" height="22" rx="4" fill="#93C5FD" stroke="#1E40AF" strokeWidth="1.5" />
            <rect x="0" y="178" width="200" height="22" fill="#16A34A" />
          </svg>
        );

      case 'ديك':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEF2F2" />
            {/* Rooster comb */}
            <path d="M85 52 C75 35 90 28 95 38 C102 25 118 30 115 42 C125 35 132 45 125 55 Z" fill="#DC2626" />
            {/* Body */}
            <ellipse cx="100" cy="115" rx="45" ry="35" fill="#D97706" stroke="#B45309" strokeWidth="2" />
            {/* Head */}
            <circle cx="108" cy="72" r="22" fill="#F59E0B" />
            {/* Eye */}
            <circle cx="116" cy="68" r="4" fill="#1E293B" />
            <circle cx="118" cy="66" r="1.5" fill="#FFFFFF" />
            {/* Beak */}
            <polygon points="128,72 144,76 128,82" fill="#EA580C" />
            {/* Wattle */}
            <path d="M125 80 C130 95 115 98 118 85 Z" fill="#DC2626" />
            {/* Colorful tail feathers */}
            <path d="M60 110 C35 90 30 60 50 65 C35 75 25 110 58 125 Z" fill="#2563EB" />
            <path d="M55 118 C30 110 25 140 55 130 Z" fill="#16A34A" />
            {/* Wing */}
            <ellipse cx="92" cy="115" rx="22" ry="16" fill="#B45309" />
            {/* Legs */}
            <line x1="90" y1="150" x2="85" y2="175" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
            <line x1="110" y1="150" x2="115" y2="175" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
          </svg>
        );

      case 'دلو':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#EFF6FF" />
            {/* Water drops */}
            <path d="M100 35 C100 35 90 55 90 62 C90 68 95 72 100 72 C105 72 110 68 110 62 C110 55 100 35 100 35 Z" fill="#38BDF8" />
            {/* Bucket Handle */}
            <path d="M55 95 C55 45 145 45 145 95" stroke="#64748B" strokeWidth="5" fill="none" strokeLinecap="round" />
            {/* Bucket Body */}
            <polygon points="50,90 150,90 135,175 65,175" fill="#0284C7" stroke="#0369A1" strokeWidth="3" />
            {/* Water rim */}
            <ellipse cx="100" cy="92" rx="46" ry="10" fill="#38BDF8" />
            {/* Shine */}
            <path d="M72 105 L68 165" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          </svg>
        );

      case 'دجاجة':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEF3C7" />
            <path d="M85 45 C80 32 95 32 98 42 C105 32 115 36 112 46 Z" fill="#DC2626" />
            <circle cx="100" cy="70" r="24" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
            <ellipse cx="100" cy="120" rx="48" ry="36" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <ellipse cx="95" cy="120" rx="24" ry="18" fill="#F87171" opacity="0.3" />
            <circle cx="110" cy="66" r="4" fill="#1E293B" />
            <polygon points="122,70 138,75 122,80" fill="#EA580C" />
            <line x1="90" y1="155" x2="88" y2="180" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
            <line x1="110" y1="155" x2="112" y2="180" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          </svg>
        );

      case 'دراجة':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#F0FDF4" />
            {/* Wheels */}
            <circle cx="55" cy="140" r="28" stroke="#334155" strokeWidth="6" fill="#F1F5F9" />
            <circle cx="55" cy="140" r="6" fill="#0284C7" />
            <circle cx="145" cy="140" r="28" stroke="#334155" strokeWidth="6" fill="#F1F5F9" />
            <circle cx="145" cy="140" r="6" fill="#0284C7" />
            {/* Frame */}
            <path d="M55 140 L95 140 L125 95 L85 95 Z" stroke="#DC2626" strokeWidth="6" strokeLinejoin="round" fill="none" />
            <line x1="55" y1="140" x2="85" y2="95" stroke="#DC2626" strokeWidth="6" />
            <line x1="145" y1="140" x2="135" y2="75" stroke="#DC2626" strokeWidth="6" />
            {/* Handlebar */}
            <path d="M125 72 L145 72 L150 82" stroke="#475569" strokeWidth="5" strokeLinecap="round" fill="none" />
            {/* Seat */}
            <path d="M75 90 L98 90" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          </svg>
        );

      case 'دود':
      case 'دودة':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#ECFDF5" />
            {/* Caterpillar body parts */}
            <circle cx="45" cy="135" r="16" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.5" />
            <circle cx="70" cy="120" r="18" fill="#4ADE80" stroke="#16A34A" strokeWidth="2.5" />
            <circle cx="98" cy="125" r="18" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.5" />
            <circle cx="125" cy="115" r="19" fill="#4ADE80" stroke="#16A34A" strokeWidth="2.5" />
            <circle cx="152" cy="100" r="22" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
            {/* Eyes */}
            <circle cx="156" cy="92" r="4.5" fill="#FFFFFF" />
            <circle cx="157" cy="92" r="2.5" fill="#1E293B" />
            <circle cx="166" cy="94" r="4.5" fill="#FFFFFF" />
            <circle cx="167" cy="94" r="2.5" fill="#1E293B" />
            {/* Smile */}
            <path d="M155 106 Q162 114 170 106" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Antennae */}
            <path d="M155 80 Q150 65 142 68" stroke="#15803D" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="140" cy="68" r="4" fill="#EA580C" />
            <path d="M165 82 Q172 65 180 70" stroke="#15803D" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="180" cy="70" r="4" fill="#EA580C" />
          </svg>
        );

      case 'موز':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEFCE8" />
            <path d="M50 145 C80 175 145 155 160 75 C145 125 90 140 50 145 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
            <path d="M60 135 C85 155 135 140 148 85 C135 118 92 130 60 135 Z" fill="#FEF08A" />
            <circle cx="160" cy="74" r="5" fill="#713F12" />
            <circle cx="48" cy="146" r="4" fill="#713F12" />
          </svg>
        );

      case 'رمان':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FFF1F2" />
            {/* Crown */}
            <polygon points="100,50 92,35 100,42 108,35" fill="#991B1B" />
            <circle cx="100" cy="115" r="55" fill="#E11D48" stroke="#9F1239" strokeWidth="3" />
            <circle cx="85" cy="100" r="22" fill="#BE123C" />
            {/* Cute seeds */}
            <circle cx="85" cy="95" r="4" fill="#FDA4AF" />
            <circle cx="95" cy="105" r="4" fill="#FDA4AF" />
            <circle cx="78" cy="108" r="4" fill="#FDA4AF" />
          </svg>
        );

      case 'باب': // Door
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            {/* Background wall */}
            <rect width="200" height="200" rx="24" fill="#FEF3C7" />
            {/* Door Frame */}
            <rect x="45" y="25" width="110" height="155" rx="16" fill="#78350F" />
            <rect x="52" y="32" width="96" height="148" rx="12" fill="#B45309" />
            {/* Door Panels */}
            <rect x="62" y="44" width="34" height="42" rx="6" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <rect x="104" y="44" width="34" height="42" rx="6" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <rect x="62" y="100" width="34" height="64" rx="6" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <rect x="104" y="100" width="34" height="64" rx="6" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            {/* Golden Door Knob */}
            <circle cx="68" cy="115" r="7" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
            <circle cx="66" cy="113" r="2" fill="#FFFFFF" />
            {/* Welcome Mat */}
            <rect x="40" y="172" width="120" height="14" rx="7" fill="#047857" />
            <text x="100" y="182" textAnchor="middle" fontSize="8" fill="#A7F3D0" fontWeight="bold">مَرْحَبًا</text>
            {/* Cute flower pot beside door */}
            <path d="M152 155 L164 155 L161 175 L155 175 Z" fill="#EA580C" />
            <circle cx="158" cy="148" r="8" fill="#10B981" />
            <circle cx="158" cy="144" r="4" fill="#F43F5E" />
          </svg>
        );

      case 'بيت': // House
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#E0F2FE" />
            {/* Sun & Cloud */}
            <circle cx="165" cy="35" r="16" fill="#FBBF24" />
            <circle cx="45" cy="40" r="14" fill="#FFFFFF" />
            <circle cx="60" cy="38" r="16" fill="#FFFFFF" />
            <circle cx="75" cy="42" r="12" fill="#FFFFFF" />
            {/* Chimney */}
            <rect x="125" y="45" width="16" height="30" fill="#991B1B" rx="3" />
            <circle cx="133" cy="38" r="5" fill="#E2E8F0" opacity="0.8" />
            <circle cx="137" cy="28" r="7" fill="#E2E8F0" opacity="0.6" />
            {/* Roof */}
            <polygon points="100,50 35,105 165,105" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
            {/* House Body */}
            <rect x="48" y="102" width="104" height="78" rx="6" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
            {/* Door */}
            <rect x="85" y="125" width="30" height="55" rx="6" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2" />
            <circle cx="92" cy="155" r="3" fill="#FDE047" />
            {/* Window */}
            <rect x="58" y="115" width="22" height="22" rx="4" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.5" />
            <line x1="69" y1="115" x2="69" y2="137" stroke="#1D4ED8" strokeWidth="1.5" />
            <line x1="58" y1="126" x2="80" y2="126" stroke="#1D4ED8" strokeWidth="1.5" />
            {/* Green Lawn */}
            <rect x="0" y="176" width="200" height="24" rx="6" fill="#22C55E" />
            <circle cx="150" cy="165" r="12" fill="#15803D" />
            <circle cx="150" cy="160" r="5" fill="#EC4899" />
          </svg>
        );

      case 'بقرة': // Cow
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#ECFDF5" />
            {/* Grass hill */}
            <ellipse cx="100" cy="195" rx="120" ry="40" fill="#86EFAC" />
            {/* Cow Body */}
            <ellipse cx="100" cy="120" rx="55" ry="42" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            {/* Spots */}
            <path d="M70 100 Q80 85 95 100 Q85 115 70 100 Z" fill="#1E293B" />
            <path d="M125 110 Q145 100 135 130 Q120 135 125 110 Z" fill="#1E293B" />
            {/* Legs */}
            <rect x="68" y="150" width="14" height="32" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="68" y="174" width="14" height="8" rx="2" fill="#1E293B" />
            <rect x="118" y="150" width="14" height="32" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="118" y="174" width="14" height="8" rx="2" fill="#1E293B" />
            {/* Cow Head */}
            <circle cx="100" cy="72" r="32" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            {/* Horns */}
            <path d="M80 50 Q75 35 88 44 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
            <path d="M120 50 Q125 35 112 44 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
            {/* Ears */}
            <ellipse cx="68" cy="62" rx="12" ry="6" transform="rotate(-20 68 62)" fill="#F472B6" stroke="#1E293B" strokeWidth="2" />
            <ellipse cx="132" cy="62" rx="12" ry="6" transform="rotate(20 132 62)" fill="#F472B6" stroke="#1E293B" strokeWidth="2" />
            {/* Snout */}
            <ellipse cx="100" cy="85" rx="22" ry="14" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2" />
            <circle cx="93" cy="84" r="3" fill="#BE185D" />
            <circle cx="107" cy="84" r="3" fill="#BE185D" />
            {/* Eyes */}
            <circle cx="88" cy="66" r="5" fill="#1E293B" />
            <circle cx="86" cy="64" r="1.5" fill="#FFFFFF" />
            <circle cx="112" cy="66" r="5" fill="#1E293B" />
            <circle cx="110" cy="64" r="1.5" fill="#FFFFFF" />
            {/* Bell */}
            <circle cx="100" cy="112" r="7" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
          </svg>
        );

      case 'برتقال': // Orange
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FFFBEB" />
            {/* Leaves */}
            <path d="M100 48 Q125 25 140 38 Q125 55 100 48 Z" fill="#15803D" stroke="#14532D" strokeWidth="2" />
            <path d="M100 48 Q85 30 70 40 Q85 55 100 48 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
            {/* Stem */}
            <rect x="97" y="42" width="6" height="14" rx="2" fill="#78350F" />
            {/* Orange Body */}
            <circle cx="100" cy="115" r="62" fill="#F97316" stroke="#EA580C" strokeWidth="3" />
            {/* Highlight */}
            <ellipse cx="78" cy="88" rx="18" ry="10" transform="rotate(-30 78 88)" fill="#FDBA74" opacity="0.6" />
            {/* Smiling Face */}
            <circle cx="82" cy="112" r="5" fill="#7C2D12" />
            <circle cx="80" cy="110" r="1.5" fill="#FFFFFF" />
            <circle cx="118" cy="112" r="5" fill="#7C2D12" />
            <circle cx="116" cy="110" r="1.5" fill="#FFFFFF" />
            {/* Rosy Cheeks */}
            <circle cx="72" cy="122" r="6" fill="#FB7185" opacity="0.6" />
            <circle cx="128" cy="122" r="6" fill="#FB7185" opacity="0.6" />
            {/* Big Smile */}
            <path d="M88 126 Q100 142 112 126" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" fill="none" />
          </svg>
        );

      case 'بطة': // Duck
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#E0F2FE" />
            {/* Water Waves */}
            <path d="M20 155 Q50 145 80 155 T140 155 T200 155 L200 200 L0 200 L0 155 Z" fill="#38BDF8" opacity="0.4" />
            <path d="M0 168 Q40 158 80 168 T160 168 T200 168 L200 200 L0 200 Z" fill="#0284C7" opacity="0.3" />
            {/* Duck Body */}
            <ellipse cx="105" cy="130" rx="46" ry="34" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
            {/* Tail */}
            <path d="M60 120 Q45 105 55 135 Z" fill="#EAB308" stroke="#CA8A04" strokeWidth="2" />
            {/* Wing */}
            <ellipse cx="98" cy="132" rx="24" ry="16" transform="rotate(-10 98 132)" fill="#EAB308" stroke="#A16207" strokeWidth="2" />
            {/* Duck Head */}
            <circle cx="132" cy="85" r="26" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
            {/* Eye */}
            <circle cx="138" cy="80" r="5" fill="#1E293B" />
            <circle cx="136" cy="78" r="1.5" fill="#FFFFFF" />
            {/* Beak */}
            <path d="M154 85 Q178 88 156 98 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
            {/* Water ripples */}
            <ellipse cx="105" cy="162" rx="55" ry="6" fill="none" stroke="#BAE6FD" strokeWidth="2" />
          </svg>
        );

      case 'بنت': // Girl
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FDF2F8" />
            {/* Pigtails */}
            <circle cx="58" cy="82" r="18" fill="#78350F" />
            <circle cx="142" cy="82" r="18" fill="#78350F" />
            {/* Bows */}
            <circle cx="68" cy="75" r="6" fill="#EC4899" />
            <circle cx="132" cy="75" r="6" fill="#EC4899" />
            {/* Head */}
            <circle cx="100" cy="90" r="36" fill="#FED7AA" stroke="#FDBA74" strokeWidth="2" />
            {/* Hair bangs */}
            <path d="M68 80 Q100 60 132 80 Q100 70 68 80 Z" fill="#78350F" />
            {/* Eyes */}
            <circle cx="86" cy="90" r="4.5" fill="#1E293B" />
            <circle cx="84.5" cy="88" r="1.5" fill="#FFFFFF" />
            <circle cx="114" cy="90" r="4.5" fill="#1E293B" />
            <circle cx="112.5" cy="88" r="1.5" fill="#FFFFFF" />
            {/* Cheeks */}
            <circle cx="78" cy="100" r="5" fill="#F472B6" opacity="0.6" />
            <circle cx="122" cy="100" r="5" fill="#F472B6" opacity="0.6" />
            {/* Smile */}
            <path d="M92 104 Q100 114 108 104" stroke="#BE185D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Dress */}
            <path d="M80 126 L65 178 L135 178 L120 126 Z" fill="#F43F5E" stroke="#BE123C" strokeWidth="2" />
            <circle cx="100" cy="142" r="4" fill="#FDE047" />
            <circle cx="100" cy="158" r="4" fill="#FDE047" />
          </svg>
        );

      case 'كتاب': // Book
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#EFF6FF" />
            {/* Sparks */}
            <polygon points="100,28 103,36 111,39 103,42 100,50 97,42 89,39 97,36" fill="#F59E0B" />
            <polygon points="45,45 47,50 52,52 47,54 45,59 43,54 38,52 43,50" fill="#3B82F6" />
            <polygon points="155,50 157,55 162,57 157,59 155,64 153,59 148,57 153,55" fill="#EC4899" />
            {/* Open Book Cover */}
            <path d="M25 155 Q100 145 100 165 Q100 145 175 155 L170 85 Q100 75 100 95 Q100 75 30 85 Z" fill="#1E3A8A" stroke="#172554" strokeWidth="3" />
            {/* Pages Left */}
            <path d="M32 82 Q100 72 100 92 L100 160 Q100 140 28 150 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
            {/* Pages Right */}
            <path d="M168 82 Q100 72 100 92 L100 160 Q100 140 172 150 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            {/* Text lines */}
            <line x1="45" y1="102" x2="85" y2="102" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="45" y1="114" x2="80" y2="114" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="45" y1="126" x2="85" y2="126" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="115" y1="102" x2="155" y2="102" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="115" y1="114" x2="150" y2="114" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="115" y1="126" x2="155" y2="126" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            {/* Bookmark ribbon */}
            <path d="M100 90 L100 172 L106 166 L112 172 L112 90 Z" fill="#EF4444" />
          </svg>
        );

      case 'أرنب': // Rabbit
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#F0FDF4" />
            {/* Ears */}
            <ellipse cx="80" cy="45" rx="12" ry="34" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2.5" />
            <ellipse cx="80" cy="46" rx="6" ry="24" fill="#F472B6" />
            <ellipse cx="120" cy="45" rx="12" ry="34" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2.5" />
            <ellipse cx="120" cy="46" rx="6" ry="24" fill="#F472B6" />
            {/* Body */}
            <ellipse cx="100" cy="138" rx="42" ry="36" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.5" />
            {/* Head */}
            <circle cx="100" cy="95" r="32" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
            {/* Eyes */}
            <circle cx="86" cy="92" r="4.5" fill="#1E293B" />
            <circle cx="84.5" cy="90" r="1.5" fill="#FFFFFF" />
            <circle cx="114" cy="92" r="4.5" fill="#1E293B" />
            <circle cx="112.5" cy="90" r="1.5" fill="#FFFFFF" />
            {/* Nose & mouth */}
            <polygon points="100,102 96,97 104,97" fill="#F43F5E" />
            <path d="M96 104 Q100 109 104 104" stroke="#64748B" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Whiskers */}
            <line x1="68" y1="98" x2="88" y2="101" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="68" y1="106" x2="88" y2="105" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="132" y1="98" x2="112" y2="101" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="132" y1="106" x2="112" y2="105" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Carrot */}
            <path d="M95 142 L132 122 L138 128 L102 148 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" />
            <path d="M135 125 L145 120" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M135 125 L142 116" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );

      case 'عنب': // Grapes
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FAF5FF" />
            {/* Vine stem & leaf */}
            <path d="M100 35 Q115 15 130 30" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M96 36 Q75 25 70 45 Q85 55 96 36 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
            {/* Grapes Top Row */}
            <circle cx="80" cy="72" r="16" fill="#9333EA" stroke="#6B21A8" strokeWidth="2" />
            <circle cx="102" cy="68" r="17" fill="#A855F7" stroke="#6B21A8" strokeWidth="2" />
            <circle cx="124" cy="72" r="16" fill="#9333EA" stroke="#6B21A8" strokeWidth="2" />
            {/* 2nd Row */}
            <circle cx="70" cy="98" r="16" fill="#A855F7" stroke="#6B21A8" strokeWidth="2" />
            <circle cx="92" cy="95" r="17" fill="#7E22CE" stroke="#581C87" strokeWidth="2" />
            <circle cx="114" cy="95" r="17" fill="#9333EA" stroke="#6B21A8" strokeWidth="2" />
            <circle cx="134" cy="98" r="16" fill="#A855F7" stroke="#6B21A8" strokeWidth="2" />
            {/* 3rd Row */}
            <circle cx="82" cy="122" r="16" fill="#7E22CE" stroke="#581C87" strokeWidth="2" />
            <circle cx="104" cy="120" r="17" fill="#9333EA" stroke="#6B21A8" strokeWidth="2" />
            <circle cx="124" cy="122" r="16" fill="#7E22CE" stroke="#581C87" strokeWidth="2" />
            {/* 4th Row */}
            <circle cx="92" cy="146" r="15" fill="#A855F7" stroke="#6B21A8" strokeWidth="2" />
            <circle cx="112" cy="146" r="15" fill="#9333EA" stroke="#6B21A8" strokeWidth="2" />
            {/* Bottom Grape */}
            <circle cx="102" cy="168" r="14" fill="#7E22CE" stroke="#581C87" strokeWidth="2" />
            {/* Sparkle highlights on grapes */}
            <circle cx="75" cy="68" r="3" fill="#E9D5FF" opacity="0.8" />
            <circle cx="97" cy="64" r="3" fill="#E9D5FF" opacity="0.8" />
            <circle cx="87" cy="91" r="3" fill="#E9D5FF" opacity="0.8" />
          </svg>
        );

      case 'طبيب': // Doctor
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#F0FDFA" />
            {/* Head */}
            <circle cx="100" cy="70" r="30" fill="#FED7AA" stroke="#FDBA74" strokeWidth="2" />
            {/* Doctor Cap */}
            <path d="M72 65 Q100 48 128 65 L124 50 Q100 40 76 50 Z" fill="#0284C7" />
            <circle cx="100" cy="52" r="6" fill="#FFFFFF" />
            <line x1="97" y1="52" x2="103" y2="52" stroke="#EF4444" strokeWidth="2" />
            <line x1="100" y1="49" x2="100" y2="55" stroke="#EF4444" strokeWidth="2" />
            {/* Eyes & Smile */}
            <circle cx="88" cy="72" r="3.5" fill="#1E293B" />
            <circle cx="112" cy="72" r="3.5" fill="#1E293B" />
            <path d="M94 82 Q100 90 106 82" stroke="#B45309" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* White Coat */}
            <path d="M65 105 L50 180 L150 180 L135 105 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
            {/* Blue Shirt Collar */}
            <polygon points="100,105 85,130 115,130" fill="#38BDF8" />
            {/* Stethoscope */}
            <path d="M82 108 Q82 145 96 150 Q110 145 110 108" stroke="#334155" strokeWidth="3" fill="none" />
            <circle cx="96" cy="156" r="6" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          </svg>
        );

      case 'صابون': // Soap
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#F0FDF4" />
            {/* Soap bubbles */}
            <circle cx="50" cy="45" r="14" fill="#BAE6FD" opacity="0.6" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="46" cy="40" r="3" fill="#FFFFFF" />
            <circle cx="150" cy="55" r="18" fill="#FBCFE8" opacity="0.6" stroke="#F472B6" strokeWidth="1.5" />
            <circle cx="145" cy="48" r="4" fill="#FFFFFF" />
            <circle cx="158" cy="140" r="12" fill="#BAE6FD" opacity="0.6" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Soap bar */}
            <rect x="45" y="85" width="110" height="65" rx="22" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
            <ellipse cx="100" cy="117" rx="42" ry="20" fill="#7DD3FC" opacity="0.8" />
            {/* Sparkles on soap */}
            <polygon points="100,105 103,113 111,116 103,119 100,127 97,119 89,116 97,113" fill="#FFFFFF" />
          </svg>
        );

      case 'حليب': // Milk
      case 'لبن':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#EFF6FF" />
            {/* Milk Carton */}
            <polygon points="80,45 100,25 120,45" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2" />
            <rect x="70" y="45" width="60" height="120" rx="8" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
            {/* Blue Banner */}
            <rect x="70" y="80" width="60" height="40" fill="#3B82F6" />
            <circle cx="100" cy="100" r="14" fill="#FFFFFF" />
            {/* Cute Cow Icon on bottle */}
            <circle cx="100" cy="100" r="9" fill="#1E293B" />
            <circle cx="98" cy="98" r="2" fill="#FFFFFF" />
            <text x="100" y="145" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontWeight="bold">حَلِيبٌ</text>
          </svg>
        );

      case 'بحر': // Sea
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#BAE6FD" />
            {/* Sun */}
            <circle cx="45" cy="45" r="20" fill="#FBBF24" />
            {/* Sea Waves */}
            <path d="M0 100 Q50 90 100 100 T200 100 L200 200 L0 200 Z" fill="#38BDF8" />
            <path d="M0 125 Q50 115 100 125 T200 125 L200 200 L0 200 Z" fill="#0284C7" />
            <path d="M0 155 Q50 145 100 155 T200 155 L200 200 L0 200 Z" fill="#0369A1" />
            {/* Cute Sailboat */}
            <path d="M115 110 L145 110 L140 122 L120 122 Z" fill="#B45309" stroke="#78350F" strokeWidth="1.5" />
            <polygon points="130,85 130,108 142,108" fill="#EF4444" />
            <polygon points="128,88 128,108 118,108" fill="#F8FAFC" />
          </svg>
        );

      case 'بطيخ': // Watermelon
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEF2F2" />
            {/* Watermelon Slice */}
            <path d="M30 80 Q100 185 170 80 Z" fill="#15803D" stroke="#14532D" strokeWidth="3" />
            <path d="M36 80 Q100 172 164 80 Z" fill="#BBF7D0" />
            <path d="M42 80 Q100 160 158 80 Z" fill="#EF4444" />
            {/* Seeds */}
            <circle cx="75" cy="100" r="3" fill="#1E293B" />
            <circle cx="125" cy="100" r="3" fill="#1E293B" />
            <circle cx="100" cy="115" r="3" fill="#1E293B" />
            <circle cx="85" cy="128" r="3" fill="#1E293B" />
            <circle cx="115" cy="128" r="3" fill="#1E293B" />
            {/* Big Cute Eyes & Smile */}
            <circle cx="90" cy="92" r="4.5" fill="#1E293B" />
            <circle cx="88.5" cy="90" r="1.5" fill="#FFFFFF" />
            <circle cx="110" cy="92" r="4.5" fill="#1E293B" />
            <circle cx="108.5" cy="90" r="1.5" fill="#FFFFFF" />
            <path d="M96 98 Q100 104 104 98" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>
        );

      case 'قلب': // Heart
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FFF1F2" />
            {/* Big Cute Heart */}
            <path
              d="M100 160 C40 120 20 80 50 48 C75 25 100 55 100 55 C100 55 125 25 150 48 C180 80 160 120 100 160 Z"
              fill="#F43F5E"
              stroke="#E11D48"
              strokeWidth="4"
            />
            {/* Highlight */}
            <path d="M55 52 Q65 42 75 48" stroke="#FDA4AF" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Eyes & Smile */}
            <circle cx="85" cy="88" r="5" fill="#881337" />
            <circle cx="83.5" cy="86" r="1.5" fill="#FFFFFF" />
            <circle cx="115" cy="88" r="5" fill="#881337" />
            <circle cx="113.5" cy="86" r="1.5" fill="#FFFFFF" />
            {/* Cheeks */}
            <circle cx="76" cy="96" r="6" fill="#FDA4AF" opacity="0.8" />
            <circle cx="124" cy="96" r="6" fill="#FDA4AF" opacity="0.8" />
            <path d="M93 100 Q100 110 107 100" stroke="#881337" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </svg>
        );

      case 'مكتب': // Desk
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEF3C7" />
            {/* Lamp */}
            <path d="M60 90 L50 65 L65 60 L75 85" stroke="#334155" strokeWidth="3" fill="none" />
            <polygon points="40,65 75,55 65,45" fill="#EF4444" />
            {/* Desk Top */}
            <rect x="30" y="88" width="140" height="18" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
            {/* Desk Drawers & Legs */}
            <rect x="42" y="106" width="12" height="65" fill="#B45309" rx="3" />
            <rect x="115" y="106" width="45" height="65" rx="4" fill="#B45309" stroke="#92400E" strokeWidth="2" />
            {/* Drawer Handles */}
            <rect x="120" y="116" width="35" height="14" rx="3" fill="#D97706" />
            <circle cx="137" cy="123" r="2.5" fill="#FDE047" />
            <rect x="120" y="136" width="35" height="14" rx="3" fill="#D97706" />
            <circle cx="137" cy="143" r="2.5" fill="#FDE047" />
            {/* Pencil Cup */}
            <rect x="135" y="66" width="16" height="22" rx="3" fill="#3B82F6" />
            <line x1="139" y1="52" x2="139" y2="66" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="145" y1="50" x2="145" y2="66" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );

      case 'حبل': // Rope
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FFFBEB" />
            {/* Coiled Rope */}
            <ellipse cx="100" cy="100" rx="60" ry="45" stroke="#B45309" strokeWidth="12" strokeDasharray="8 4" fill="none" />
            <ellipse cx="100" cy="100" rx="45" ry="32" stroke="#D97706" strokeWidth="10" strokeDasharray="6 3" fill="none" />
            <ellipse cx="100" cy="100" rx="30" ry="20" stroke="#92400E" strokeWidth="8" strokeDasharray="5 2" fill="none" />
            {/* Handles */}
            <rect x="145" y="65" width="22" height="14" rx="4" transform="rotate(25 145 65)" fill="#EF4444" stroke="#B91C1C" strokeWidth="2" />
            <rect x="35" y="115" width="22" height="14" rx="4" transform="rotate(-25 35 115)" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2" />
          </svg>
        );

      case 'بلبل': // Bird
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#F0FDF4" />
            {/* Branch */}
            <path d="M20 150 Q100 140 180 155" stroke="#78350F" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M130 145 Q145 130 155 140 Q145 150 130 145 Z" fill="#22C55E" />
            {/* Bird Body */}
            <ellipse cx="95" cy="115" rx="36" ry="28" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
            {/* Wing */}
            <ellipse cx="88" cy="118" rx="20" ry="14" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            {/* Tail */}
            <polygon points="60,118 35,105 40,125" fill="#D97706" />
            {/* Bird Head */}
            <circle cx="125" cy="95" r="20" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
            {/* Eye */}
            <circle cx="130" cy="92" r="3.5" fill="#1E293B" />
            <circle cx="129" cy="91" r="1" fill="#FFFFFF" />
            {/* Beak & Song Notes */}
            <polygon points="145,95 160,98 145,103" fill="#EA580C" />
            <text x="160" y="80" fontSize="18" fill="#8B5CF6">🎵</text>
            <text x="172" y="65" fontSize="14" fill="#EC4899">🎶</text>
          </svg>
        );

      case 'كلب': // Puppy
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEF3C7" />
            {/* Floppy Ears */}
            <ellipse cx="62" cy="78" rx="14" ry="28" fill="#92400E" transform="rotate(-15 62 78)" />
            <ellipse cx="138" cy="78" rx="14" ry="28" fill="#92400E" transform="rotate(15 138 78)" />
            {/* Head */}
            <circle cx="100" cy="92" r="38" fill="#D97706" stroke="#92400E" strokeWidth="3" />
            {/* Snout */}
            <ellipse cx="100" cy="106" rx="18" ry="14" fill="#FEF3C7" />
            <ellipse cx="100" cy="100" rx="6" ry="4" fill="#1E293B" />
            <path d="M100 104 L100 112 M94 110 Q100 115 106 110" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Eyes */}
            <circle cx="85" cy="85" r="4.5" fill="#1E293B" />
            <circle cx="83.5" cy="83.5" r="1.5" fill="#FFFFFF" />
            <circle cx="115" cy="85" r="4.5" fill="#1E293B" />
            <circle cx="113.5" cy="83.5" r="1.5" fill="#FFFFFF" />
            {/* Body */}
            <ellipse cx="100" cy="155" rx="34" ry="26" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
            <circle cx="100" cy="150" r="12" fill="#FEF3C7" />
            {/* Red Collar */}
            <rect x="80" y="128" width="40" height="8" rx="4" fill="#EF4444" />
            <circle cx="100" cy="136" r="4" fill="#FDE047" />
          </svg>
        );

      case 'دب': // Teddy Bear
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEF2F2" />
            {/* Ears */}
            <circle cx="68" cy="62" r="16" fill="#92400E" stroke="#78350F" strokeWidth="2" />
            <circle cx="68" cy="62" r="8" fill="#FED7AA" />
            <circle cx="132" cy="62" r="16" fill="#92400E" stroke="#78350F" strokeWidth="2" />
            <circle cx="132" cy="62" r="8" fill="#FED7AA" />
            {/* Head */}
            <circle cx="100" cy="95" r="40" fill="#B45309" stroke="#78350F" strokeWidth="3" />
            {/* Snout */}
            <ellipse cx="100" cy="108" rx="18" ry="14" fill="#FED7AA" />
            <ellipse cx="100" cy="102" rx="6" ry="4" fill="#1E293B" />
            <path d="M100 106 L100 114 M94 112 Q100 118 106 112" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Eyes */}
            <circle cx="85" cy="88" r="4" fill="#1E293B" />
            <circle cx="115" cy="88" r="4" fill="#1E293B" />
            {/* Body */}
            <ellipse cx="100" cy="160" rx="38" ry="28" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
            <circle cx="100" cy="155" r="14" fill="#FED7AA" />
          </svg>
        );

      case 'بيض': // Eggs
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEF3C7" />
            {/* Nest */}
            <ellipse cx="100" cy="150" rx="65" ry="24" fill="#92400E" stroke="#78350F" strokeWidth="3" />
            <ellipse cx="100" cy="146" rx="55" ry="18" fill="#B45309" />
            {/* Egg 1 */}
            <ellipse cx="78" cy="120" rx="18" ry="26" transform="rotate(-15 78 120)" fill="#FED7AA" stroke="#FDBA74" strokeWidth="2" />
            {/* Egg 2 */}
            <ellipse cx="122" cy="120" rx="18" ry="26" transform="rotate(15 122 120)" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            {/* Egg 3 (Center) */}
            <ellipse cx="100" cy="112" rx="20" ry="28" fill="#FEF08A" stroke="#FACC15" strokeWidth="2" />
            {/* Happy Face on center egg */}
            <circle cx="94" cy="108" r="2" fill="#854D0E" />
            <circle cx="106" cy="108" r="2" fill="#854D0E" />
            <path d="M97 114 Q100 118 103 114" stroke="#854D0E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </svg>
        );

      case 'بسمة': // Smile
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FFFBEB" />
            {/* Sunshine Rays */}
            <circle cx="100" cy="100" r="70" stroke="#FDE047" strokeWidth="4" strokeDasharray="12 8" />
            {/* Sun Face */}
            <circle cx="100" cy="100" r="55" fill="#FACC15" stroke="#EAB308" strokeWidth="3" />
            {/* Eyes */}
            <ellipse cx="80" cy="90" rx="5" ry="7" fill="#1E293B" />
            <circle cx="78" cy="87" r="2" fill="#FFFFFF" />
            <ellipse cx="120" cy="90" rx="5" ry="7" fill="#1E293B" />
            <circle cx="118" cy="87" r="2" fill="#FFFFFF" />
            {/* Rosy Cheeks */}
            <circle cx="72" cy="104" r="8" fill="#FB7185" opacity="0.6" />
            <circle cx="128" cy="104" r="8" fill="#FB7185" opacity="0.6" />
            {/* Big Smile */}
            <path d="M78 108 Q100 138 122 108" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" fill="#FFFFFF" />
          </svg>
        );

      case 'أسد': // Lion
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FFF7ED" />
            {/* Big Mane */}
            <circle cx="100" cy="100" r="62" fill="#EA580C" stroke="#C2410C" strokeWidth="3" />
            {/* Head */}
            <circle cx="100" cy="100" r="42" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
            {/* Ears */}
            <circle cx="70" cy="65" r="10" fill="#FBBF24" />
            <circle cx="70" cy="65" r="5" fill="#EA580C" />
            <circle cx="130" cy="65" r="10" fill="#FBBF24" />
            <circle cx="130" cy="65" r="5" fill="#EA580C" />
            {/* Snout */}
            <ellipse cx="100" cy="110" rx="16" ry="12" fill="#FEF3C7" />
            <polygon points="100,105 94,98 106,98" fill="#7C2D12" />
            <path d="M100 105 L100 114 M94 112 Q100 118 106 112" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Eyes */}
            <circle cx="86" cy="92" r="4" fill="#1E293B" />
            <circle cx="84.5" cy="90.5" r="1.5" fill="#FFFFFF" />
            <circle cx="114" cy="92" r="4" fill="#1E293B" />
            <circle cx="112.5" cy="90.5" r="1.5" fill="#FFFFFF" />
          </svg>
        );

      case 'تاج': // Crown
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEFCE8" />
            {/* Gold Crown */}
            <polygon points="40,140 160,140 170,80 135,105 100,60 65,105 30,80" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
            <rect x="40" y="132" width="120" height="18" rx="4" fill="#EAB308" stroke="#CA8A04" strokeWidth="2" />
            {/* Jewels */}
            <circle cx="100" cy="60" r="7" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" />
            <circle cx="30" cy="80" r="6" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.5" />
            <circle cx="170" cy="80" r="6" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.5" />
            <circle cx="70" cy="141" r="5" fill="#10B981" />
            <circle cx="100" cy="141" r="5" fill="#EF4444" />
            <circle cx="130" cy="141" r="5" fill="#10B981" />
          </svg>
        );

      case 'تمر': // Dates
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FEF3C7" />
            {/* Palm Leaf */}
            <path d="M50 40 Q100 50 160 35 Q120 70 50 40 Z" fill="#16A34A" />
            {/* Bowl */}
            <ellipse cx="100" cy="145" rx="65" ry="24" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
            {/* Sweet Dates */}
            <ellipse cx="80" cy="125" rx="16" ry="22" transform="rotate(-20 80 125)" fill="#78350F" stroke="#451A03" strokeWidth="2" />
            <ellipse cx="120" cy="125" rx="16" ry="22" transform="rotate(20 120 125)" fill="#78350F" stroke="#451A03" strokeWidth="2" />
            <ellipse cx="100" cy="115" rx="17" ry="24" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <ellipse cx="88" cy="108" rx="4" ry="12" fill="#B45309" opacity="0.6" />
          </svg>
        );

      case 'توت': // Berries
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <rect width="200" height="200" rx="24" fill="#FDF2F8" />
            {/* Strawberry/Berry */}
            <polygon points="100,50 80,35 120,35" fill="#15803D" />
            <path d="M60 70 C50 120 85 165 100 170 C115 165 150 120 140 70 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
            {/* Seeds */}
            <circle cx="80" cy="90" r="2.5" fill="#FEF08A" />
            <circle cx="100" cy="95" r="2.5" fill="#FEF08A" />
            <circle cx="120" cy="90" r="2.5" fill="#FEF08A" />
            <circle cx="90" cy="115" r="2.5" fill="#FEF08A" />
            <circle cx="110" cy="115" r="2.5" fill="#FEF08A" />
            <circle cx="100" cy="135" r="2.5" fill="#FEF08A" />
          </svg>
        );

      default:
        // Universal child-friendly cartoon illustration without any text explanation
        return (
          <div className="w-full h-full flex flex-col items-center justify-center p-3 bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-100 rounded-3xl relative overflow-hidden border-2 border-amber-300 select-none">
            {/* Decorative cartoon sparkle stars */}
            <span className="absolute top-2 right-3 text-lg animate-pulse">✨</span>
            <span className="absolute bottom-2 left-3 text-lg animate-bounce">🌟</span>
            <span className="text-6xl sm:text-7xl drop-shadow-md select-none transform hover:scale-110 transition duration-200">
              {icon || '🎨'}
            </span>
          </div>
        );
    }
  };

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {renderCartoon()}
    </div>
  );
};
