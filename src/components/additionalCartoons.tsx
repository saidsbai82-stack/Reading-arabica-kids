/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

/**
 * Child-friendly vector cartoon illustrations for Arabic curriculum vocabulary words.
 * Pure illustration only: vibrant, cheerful, high-contrast, designed specifically for children.
 */
export function getAdditionalCartoon(cleanText: string): React.ReactNode | null {
  // Normalize hamzas
  const normalized = cleanText
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه');

  switch (cleanText) {
    // تفاح (Apple)
    case 'تفاح':
    case 'تفاحة':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF2F2" />
          <path d="M100 45 Q120 20 135 32 Q120 50 100 45 Z" fill="#16A34A" stroke="#15803D" strokeWidth="2" />
          <path d="M100 45 Q98 25 105 18" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path
            d="M100 60 C80 40 45 55 45 95 C45 145 80 175 100 175 C120 175 155 145 155 95 C155 55 120 40 100 60 Z"
            fill="#EF4444"
            stroke="#DC2626"
            strokeWidth="3"
          />
          <ellipse cx="75" cy="85" rx="12" ry="20" transform="rotate(-20 75 85)" fill="#F87171" opacity="0.6" />
          <circle cx="85" cy="105" r="4.5" fill="#1E293B" />
          <circle cx="83.5" cy="103.5" r="1.5" fill="#FFFFFF" />
          <circle cx="115" cy="105" r="4.5" fill="#1E293B" />
          <circle cx="113.5" cy="103.5" r="1.5" fill="#FFFFFF" />
          <circle cx="76" cy="114" r="6" fill="#F43F5E" opacity="0.5" />
          <circle cx="124" cy="114" r="6" fill="#F43F5E" opacity="0.5" />
          <path d="M92 118 Q100 128 108 118" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    // سيارة (Car)
    case 'سيارة':
    case 'سياره':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#EFF6FF" />
          <path d="M40 120 L55 80 Q65 65 85 65 L135 65 Q150 65 160 85 L175 120 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
          <rect x="25" y="110" width="155" height="42" rx="10" fill="#DC2626" stroke="#991B1B" strokeWidth="3" />
          <path d="M60 85 L85 85 L85 110 L50 110 Z" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M95 85 L135 85 L145 110 L95 110 Z" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="172" cy="125" r="6" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
          <circle cx="60" cy="152" r="20" fill="#334155" stroke="#0F172A" strokeWidth="3" />
          <circle cx="60" cy="152" r="8" fill="#E2E8F0" />
          <circle cx="140" cy="152" r="20" fill="#334155" stroke="#0F172A" strokeWidth="3" />
          <circle cx="140" cy="152" r="8" fill="#E2E8F0" />
          <line x1="10" y1="172" x2="190" y2="172" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    // قطار (Train)
    case 'قطار':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEFCE8" />
          <circle cx="150" cy="50" r="10" fill="#E2E8F0" opacity="0.8" />
          <circle cx="165" cy="38" r="14" fill="#E2E8F0" opacity="0.6" />
          <rect x="140" y="70" width="16" height="30" fill="#334155" rx="3" />
          <polygon points="135,70 161,70 155,80 141,80" fill="#DC2626" />
          <rect x="40" y="75" width="55" height="70" rx="8" fill="#2563EB" stroke="#1D4ED8" strokeWidth="2.5" />
          <rect x="95" y="95" width="70" height="50" rx="8" fill="#EF4444" stroke="#B91C1C" strokeWidth="2.5" />
          <rect x="50" y="85" width="22" height="25" rx="4" fill="#93C5FD" />
          <circle cx="165" cy="120" r="8" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
          <circle cx="55" cy="150" r="16" fill="#334155" stroke="#1E293B" strokeWidth="3" />
          <circle cx="55" cy="150" r="6" fill="#F8FAFC" />
          <circle cx="100" cy="152" r="14" fill="#334155" stroke="#1E293B" strokeWidth="3" />
          <circle cx="100" cy="152" r="5" fill="#F8FAFC" />
          <circle cx="140" cy="152" r="14" fill="#334155" stroke="#1E293B" strokeWidth="3" />
          <circle cx="140" cy="152" r="5" fill="#F8FAFC" />
          <line x1="20" y1="168" x2="185" y2="168" stroke="#78350F" strokeWidth="4" />
        </svg>
      );

    // طائرة (Airplane)
    case 'طائرة':
    case 'طائره':
    case 'طائر':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#E0F2FE" />
          <ellipse cx="50" cy="50" rx="22" ry="12" fill="#FFFFFF" opacity="0.9" />
          <ellipse cx="160" cy="140" rx="26" ry="14" fill="#FFFFFF" opacity="0.9" />
          <path d="M35 110 Q95 90 165 95 Q175 100 165 112 Q95 115 45 118 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <polygon points="120,95 85,45 105,45 145,95" fill="#0284C7" />
          <polygon points="115,115 85,155 105,155 140,115" fill="#0284C7" />
          <polygon points="45,110 30,75 48,75 58,110" fill="#EF4444" />
          <circle cx="148" cy="102" r="4" fill="#0284C7" />
          <circle cx="132" cy="102" r="3.5" fill="#38BDF8" />
          <circle cx="118" cy="102" r="3.5" fill="#38BDF8" />
          <circle cx="104" cy="102" r="3.5" fill="#38BDF8" />
        </svg>
      );

    // سفينة / مركب (Ship / Boat)
    case 'سفينة':
    case 'سفينه':
    case 'مركب':
    case 'قارب':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#E0F2FE" />
          <path d="M0 145 Q50 135 100 145 T200 145 L200 200 L0 200 Z" fill="#38BDF8" />
          <path d="M0 165 Q50 155 100 165 T200 165 L200 200 L0 200 Z" fill="#0284C7" />
          <path d="M40 140 L55 115 L150 115 L165 140 Q100 155 40 140 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" />
          <rect x="75" y="85" width="55" height="30" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="95" y="65" width="14" height="20" fill="#F59E0B" />
          <rect x="92" y="60" width="20" height="5" fill="#1E293B" />
          <circle cx="88" cy="98" r="4" fill="#38BDF8" />
          <circle cx="102" cy="98" r="4" fill="#38BDF8" />
          <circle cx="116" cy="98" r="4" fill="#38BDF8" />
        </svg>
      );

    // حصان / فرس (Horse)
    case 'حصان':
    case 'فرس':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF3C7" />
          <path d="M50 115 Q30 110 40 150" stroke="#78350F" strokeWidth="8" strokeLinecap="round" fill="none" />
          <ellipse cx="105" cy="125" rx="45" ry="32" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
          <path d="M125 115 L145 65 L165 78 L140 125 Z" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <circle cx="160" cy="70" r="18" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <polygon points="148,55 152,40 160,52" fill="#92400E" />
          <circle cx="166" cy="68" r="3.5" fill="#1E293B" />
          <circle cx="165" cy="67" r="1.2" fill="#FFFFFF" />
          <path d="M125 60 Q135 75 125 105" stroke="#78350F" strokeWidth="8" strokeLinecap="round" fill="none" />
          <rect x="80" y="150" width="10" height="30" rx="4" fill="#92400E" />
          <rect x="120" y="150" width="10" height="30" rx="4" fill="#92400E" />
        </svg>
      );

    // حوت (Whale)
    case 'حوت':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#EFF6FF" />
          <path d="M100 45 Q100 25 110 32 M100 45 Q90 25 80 32" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" fill="none" />
          <ellipse cx="100" cy="115" rx="60" ry="38" fill="#0284C7" stroke="#0369A1" strokeWidth="3" />
          <path d="M45 115 L20 95 L28 115 L20 135 Z" fill="#0369A1" />
          <path d="M60 125 Q100 155 140 125" fill="#E0F2FE" />
          <circle cx="135" cy="105" r="4.5" fill="#1E293B" />
          <circle cx="133.5" cy="103.5" r="1.5" fill="#FFFFFF" />
          <path d="M130 118 Q140 125 150 118" stroke="#075985" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <ellipse cx="95" cy="122" rx="15" ry="10" fill="#0369A1" />
        </svg>
      );

    // شجرة (Tree)
    case 'شجرة':
    case 'شجره':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#F0FDF4" />
          <rect x="88" y="120" width="24" height="60" rx="5" fill="#78350F" stroke="#451A03" strokeWidth="2" />
          <circle cx="75" cy="95" r="35" fill="#22C55E" />
          <circle cx="125" cy="95" r="35" fill="#16A34A" />
          <circle cx="100" cy="70" r="38" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
          <circle cx="85" cy="80" r="6" fill="#EF4444" />
          <circle cx="115" cy="85" r="6" fill="#EF4444" />
          <circle cx="98" cy="105" r="6" fill="#EF4444" />
        </svg>
      );

    // فراشة (Butterfly)
    case 'فراشة':
    case 'فراشه':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FDF4FF" />
          <ellipse cx="65" cy="80" rx="36" ry="28" transform="rotate(-20 65 80)" fill="#F472B6" stroke="#DB2777" strokeWidth="2" />
          <ellipse cx="135" cy="80" rx="36" ry="28" transform="rotate(20 135 80)" fill="#F472B6" stroke="#DB2777" strokeWidth="2" />
          <ellipse cx="75" cy="125" rx="26" ry="20" transform="rotate(15 75 125)" fill="#A855F7" stroke="#7E22CE" strokeWidth="2" />
          <ellipse cx="125" cy="125" rx="26" ry="20" transform="rotate(-15 125 125)" fill="#A855F7" stroke="#7E22CE" strokeWidth="2" />
          <ellipse cx="100" cy="105" rx="9" ry="38" fill="#1E293B" />
          <circle cx="65" cy="80" r="8" fill="#FDE047" />
          <circle cx="135" cy="80" r="8" fill="#FDE047" />
          <path d="M96 70 Q85 50 80 52" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M104 70 Q115 50 120 52" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    // نجمة (Star)
    case 'نجمة':
    case 'نجمه':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#0F172A" />
          <polygon
            points="100,30 118,78 170,80 128,112 144,162 100,132 56,162 72,112 30,80 82,78"
            fill="#FACC15"
            stroke="#F59E0B"
            strokeWidth="3"
          />
          <circle cx="88" cy="98" r="4.5" fill="#78350F" />
          <circle cx="112" cy="98" r="4.5" fill="#78350F" />
          <circle cx="78" cy="108" r="5" fill="#F87171" opacity="0.6" />
          <circle cx="122" cy="108" r="5" fill="#F87171" opacity="0.6" />
          <path d="M94 112 Q100 120 106 112" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    // ليمون (Lemon)
    case 'ليمون':
    case 'ليمونة':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEFCE8" />
          <path d="M100 45 Q125 30 135 45 Q120 60 100 45 Z" fill="#16A34A" />
          <ellipse cx="100" cy="115" rx="60" ry="46" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <circle cx="85" cy="110" r="4.5" fill="#713F12" />
          <circle cx="115" cy="110" r="4.5" fill="#713F12" />
          <circle cx="76" cy="120" r="6" fill="#FB923C" opacity="0.5" />
          <circle cx="124" cy="120" r="6" fill="#FB923C" opacity="0.5" />
          <path d="M92 122 Q100 132 108 122" stroke="#713F12" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    // كرة (Ball)
    case 'كرة':
    case 'كره':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#F0FDF4" />
          <circle cx="100" cy="100" r="60" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
          <polygon points="100,75 120,90 112,115 88,115 80,90" fill="#0F172A" />
          <line x1="100" y1="75" x2="100" y2="40" stroke="#0F172A" strokeWidth="3" />
          <line x1="120" y1="90" x2="155" y2="80" stroke="#0F172A" strokeWidth="3" />
          <line x1="112" y1="115" x2="140" y2="145" stroke="#0F172A" strokeWidth="3" />
          <line x1="88" y1="115" x2="60" y2="145" stroke="#0F172A" strokeWidth="3" />
          <line x1="80" y1="90" x2="45" y2="80" stroke="#0F172A" strokeWidth="3" />
        </svg>
      );

    // سرير (Bed)
    case 'سرير':
    case 'سريرا':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#EFF6FF" />
          <rect x="30" y="70" width="14" height="95" rx="3" fill="#78350F" />
          <rect x="156" y="95" width="14" height="70" rx="3" fill="#78350F" />
          <rect x="44" y="115" width="112" height="35" rx="4" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2" />
          <rect x="44" y="102" width="35" height="15" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="44" y="125" width="112" height="25" rx="3" fill="#93C5FD" />
        </svg>
      );

    // زهرة (Flower)
    case 'زهرة':
    case 'زهره':
    case 'ورد':
    case 'وردة':
    case 'ورده':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FDF2F8" />
          <line x1="100" y1="110" x2="100" y2="175" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          <path d="M100 145 Q125 130 130 145 Q115 155 100 145 Z" fill="#22C55E" />
          <circle cx="100" cy="70" r="20" fill="#F472B6" />
          <circle cx="100" cy="120" r="20" fill="#F472B6" />
          <circle cx="75" cy="95" r="20" fill="#F472B6" />
          <circle cx="125" cy="95" r="20" fill="#F472B6" />
          <circle cx="100" cy="95" r="22" fill="#FACC15" stroke="#EAB308" strokeWidth="2.5" />
          <circle cx="93" cy="92" r="3" fill="#78350F" />
          <circle cx="107" cy="92" r="3" fill="#78350F" />
          <path d="M96 100 Q100 106 104 100" stroke="#78350F" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    // سحاب / غيمة (Cloud)
    case 'سحاب':
    case 'سحابة':
    case 'غيمة':
    case 'غيمه':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#E0F2FE" />
          <circle cx="70" cy="115" r="32" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
          <circle cx="130" cy="115" r="32" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
          <circle cx="100" cy="90" r="38" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
          <rect x="70" y="112" width="60" height="35" fill="#FFFFFF" />
          <circle cx="88" cy="108" r="4" fill="#1E293B" />
          <circle cx="112" cy="108" r="4" fill="#1E293B" />
          <circle cx="78" cy="118" r="5" fill="#F472B6" opacity="0.6" />
          <circle cx="122" cy="118" r="5" fill="#F472B6" opacity="0.6" />
          <path d="M94 118 Q100 126 106 118" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    // مظلة (Umbrella)
    case 'مظلة':
    case 'مظله':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FFF7ED" />
          <path d="M35 110 Q100 35 165 110 Q135 100 100 110 Q65 100 35 110 Z" fill="#F43F5E" stroke="#BE123C" strokeWidth="3" />
          <path d="M70 78 Q100 45 130 78 Q100 68 70 78 Z" fill="#FDE047" />
          <line x1="100" y1="110" x2="100" y2="155" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <path d="M100 155 Q100 170 85 170" stroke="#78350F" strokeWidth="5" strokeLinecap="round" fill="none" />
        </svg>
      );

    // مفتاح (Key)
    case 'مفتاح':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEFCE8" />
          <circle cx="65" cy="100" r="28" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
          <circle cx="65" cy="100" r="12" fill="#FEFCE8" stroke="#CA8A04" strokeWidth="2" />
          <rect x="93" y="93" width="70" height="14" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <rect x="135" y="107" width="10" height="18" rx="2" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <rect x="153" y="107" width="10" height="14" rx="2" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        </svg>
      );

    // قفل (Lock)
    case 'قفل':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#F0FDF4" />
          <path d="M72 100 L72 70 Q100 40 128 70 L128 100" stroke="#64748B" strokeWidth="8" strokeLinecap="round" fill="none" />
          <rect x="55" y="95" width="90" height="70" rx="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <circle cx="100" cy="125" r="7" fill="#78350F" />
          <rect x="97" y="125" width="6" height="15" fill="#78350F" />
        </svg>
      );

    // فانوس (Lantern)
    case 'فانوس':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#0F172A" />
          <circle cx="100" cy="40" r="10" stroke="#FDE047" strokeWidth="3" fill="none" />
          <polygon points="100,50 80,68 120,68" fill="#F59E0B" />
          <polygon points="80,68 65,130 135,130 120,68" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="100" cy="100" r="14" fill="#F97316" opacity="0.8" />
          <polygon points="65,130 75,155 125,155 135,130" fill="#F59E0B" />
        </svg>
      );

    // جبل (Mountain)
    case 'جبل':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#E0F2FE" />
          <polygon points="100,50 30,170 170,170" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <polygon points="100,50 82,85 92,92 100,85 110,95 118,85" fill="#FFFFFF" />
          <polygon points="145,90 95,170 195,170" fill="#0369A1" opacity="0.8" />
          <polygon points="145,90 132,112 145,118 158,112" fill="#FFFFFF" />
        </svg>
      );

    // طماطم (Tomato)
    case 'طماطم':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF2F2" />
          <circle cx="100" cy="115" r="55" fill="#EF4444" stroke="#DC2626" strokeWidth="3" />
          <path d="M100 60 Q110 40 100 35 M90 55 L100 62 L110 55 M100 62 L95 68 M100 62 L105 68" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="85" cy="110" r="4.5" fill="#1E293B" />
          <circle cx="115" cy="110" r="4.5" fill="#1E293B" />
          <circle cx="76" cy="120" r="6" fill="#F43F5E" opacity="0.6" />
          <circle cx="124" cy="120" r="6" fill="#F43F5E" opacity="0.6" />
          <path d="M92 122 Q100 132 108 122" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    // خروف (Sheep)
    case 'خروف':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#F0FDF4" />
          <circle cx="80" cy="110" r="30" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="120" cy="110" r="30" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="100" cy="90" r="30" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="100" cy="125" r="28" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="75" y="145" width="10" height="25" rx="3" fill="#1E293B" />
          <rect x="115" y="145" width="10" height="25" rx="3" fill="#1E293B" />
          <ellipse cx="140" cy="95" rx="18" ry="24" fill="#1E293B" />
          <circle cx="145" cy="90" r="3" fill="#FFFFFF" />
          <ellipse cx="152" cy="85" rx="8" ry="4" transform="rotate(30 152 85)" fill="#475569" />
        </svg>
      );

    // خبز (Bread)
    case 'خبز':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FFFBEB" />
          <ellipse cx="100" cy="110" rx="65" ry="40" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <ellipse cx="100" cy="105" rx="55" ry="32" fill="#F59E0B" />
          <line x1="75" y1="95" x2="85" y2="120" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <line x1="100" y1="90" x2="100" y2="120" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <line x1="125" y1="95" x2="115" y2="120" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    // جرس (Bell)
    case 'جرس':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEFCE8" />
          <circle cx="100" cy="45" r="10" stroke="#CA8A04" strokeWidth="3" fill="none" />
          <path d="M100 55 C70 85 60 135 50 145 L150 145 C140 135 130 85 100 55 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <ellipse cx="100" cy="145" rx="50" ry="10" fill="#EAB308" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="100" cy="158" r="9" fill="#B45309" />
        </svg>
      );

    // جبن (Cheese)
    case 'جبن':
    case 'جبنة':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEFCE8" />
          <polygon points="35,140 165,140 145,75 55,75" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <polygon points="55,75 145,75 100,45" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="75" cy="115" r="8" fill="#EAB308" />
          <circle cx="115" cy="110" r="12" fill="#EAB308" />
          <circle cx="138" cy="125" r="6" fill="#EAB308" />
          <circle cx="90" cy="90" r="7" fill="#EAB308" />
        </svg>
      );

    // صندوق (Box)
    case 'صندوق':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF3C7" />
          <rect x="45" y="80" width="110" height="75" rx="6" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <rect x="40" y="65" width="120" height="20" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="3" />
          <rect x="92" y="75" width="16" height="22" rx="3" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="100" cy="85" r="2.5" fill="#78350F" />
        </svg>
      );

    // مقص (Scissors)
    case 'مقص':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#F1F5F9" />
          <line x1="60" y1="50" x2="135" y2="140" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="50" x2="65" y2="140" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
          <circle cx="100" cy="95" r="5" fill="#1E293B" />
          <circle cx="60" cy="145" r="16" fill="none" stroke="#EF4444" strokeWidth="5" />
          <circle cx="140" cy="145" r="16" fill="none" stroke="#EF4444" strokeWidth="5" />
        </svg>
      );

    // عصير (Juice)
    case 'عصير':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FFF7ED" />
          <line x1="100" y1="40" x2="125" y2="25" stroke="#F43F5E" strokeWidth="6" strokeLinecap="round" />
          <line x1="100" y1="40" x2="100" y2="110" stroke="#F43F5E" strokeWidth="6" strokeLinecap="round" />
          <polygon points="65,70 135,70 125,165 75,165" fill="#FB923C" stroke="#EA580C" strokeWidth="3" />
          <ellipse cx="100" cy="70" rx="35" ry="8" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" />
          <circle cx="100" cy="115" r="12" fill="#FDE047" opacity="0.8" />
        </svg>
      );

    // بريد (Mail / Envelope)
    case 'بريد':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#EFF6FF" />
          <rect x="35" y="65" width="130" height="90" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
          <polyline points="35,65 100,120 165,65" stroke="#2563EB" strokeWidth="3" fill="none" />
          <polyline points="35,155 85,105" stroke="#93C5FD" strokeWidth="2" />
          <polyline points="165,155 115,105" stroke="#93C5FD" strokeWidth="2" />
          <rect x="130" y="75" width="22" height="26" rx="2" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" />
          <circle cx="141" cy="88" r="4" fill="#FDE047" />
        </svg>
      );

    // سبورة (Chalkboard)
    case 'سبورة':
    case 'سبوره':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEFCE8" />
          <rect x="30" y="45" width="140" height="100" rx="8" fill="#15803D" stroke="#78350F" strokeWidth="5" />
          <line x1="50" y1="145" x2="40" y2="175" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <line x1="150" y1="145" x2="160" y2="175" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <text x="100" y="95" textAnchor="middle" fontSize="24" fill="#FEF08A" fontFamily="monospace">أ ب ت</text>
          <rect x="90" y="138" width="20" height="4" fill="#FFFFFF" rx="1" />
        </svg>
      );

    // مبراة (Pencil Sharpener)
    case 'مبراة':
    case 'مبراه':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FDF2F8" />
          <rect x="55" y="60" width="90" height="90" rx="16" fill="#0284C7" stroke="#0369A1" strokeWidth="3" />
          <rect x="75" y="75" width="50" height="60" rx="8" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <circle cx="100" cy="105" r="14" fill="#0F172A" />
          <line x1="75" y1="75" x2="125" y2="135" stroke="#E2E8F0" strokeWidth="2" />
        </svg>
      );

    // ثوب (Robe)
    case 'ثوب':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#F0FDF4" />
          <path d="M75 45 L50 85 L70 95 L80 65 L80 165 L120 165 L120 65 L130 95 L150 85 L125 45 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="100" cy="80" r="2.5" fill="#0284C7" />
          <circle cx="100" cy="100" r="2.5" fill="#0284C7" />
          <circle cx="100" cy="120" r="2.5" fill="#0284C7" />
        </svg>
      );

    // حطب (Firewood)
    case 'حطب':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FFFBEB" />
          <rect x="40" y="115" width="120" height="26" rx="12" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
          <rect x="50" y="85" width="100" height="26" rx="12" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <ellipse cx="45" cy="128" rx="8" ry="12" fill="#FED7AA" stroke="#78350F" strokeWidth="1.5" />
          <ellipse cx="55" cy="98" rx="8" ry="12" fill="#FED7AA" stroke="#78350F" strokeWidth="1.5" />
          <path d="M100 55 Q115 70 100 85 Q85 70 100 55 Z" fill="#EF4444" />
          <path d="M100 65 Q108 75 100 82 Q92 75 100 65 Z" fill="#FDE047" />
        </svg>
      );

    // رجل (Man)
    case 'رجل':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF3C7" />
          <circle cx="100" cy="70" r="28" fill="#FED7AA" stroke="#FDBA74" strokeWidth="2" />
          <path d="M72 65 Q100 40 128 65 Q100 55 72 65 Z" fill="#78350F" />
          <circle cx="90" cy="72" r="3.5" fill="#1E293B" />
          <circle cx="110" cy="72" r="3.5" fill="#1E293B" />
          <path d="M94 82 Q100 88 106 82" stroke="#B45309" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M70 105 L55 175 L145 175 L130 105 Z" fill="#2563EB" stroke="#1D4ED8" strokeWidth="2.5" />
        </svg>
      );

    // رمل (Sand)
    case 'رمل':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#E0F2FE" />
          <ellipse cx="100" cy="165" rx="90" ry="35" fill="#FDE047" stroke="#EAB308" strokeWidth="2.5" />
          <polygon points="100,75 75,135 125,135" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <polygon points="100,55 100,75 120,65" fill="#EF4444" />
          <line x1="100" y1="55" x2="100" y2="75" stroke="#78350F" strokeWidth="2" />
        </svg>
      );

    // رسام (Artist)
    case 'رسام':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FDF4FF" />
          <ellipse cx="95" cy="115" rx="58" ry="42" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="125" cy="130" r="12" fill="#FDF4FF" stroke="#D97706" strokeWidth="2" />
          <circle cx="65" cy="100" r="8" fill="#EF4444" />
          <circle cx="85" cy="90" r="8" fill="#3B82F6" />
          <circle cx="110" cy="95" r="8" fill="#22C55E" />
          <circle cx="65" cy="125" r="8" fill="#A855F7" />
          <line x1="125" y1="65" x2="160" y2="125" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          <polygon points="120,60 130,55 135,70" fill="#94A3B8" />
        </svg>
      );

    // محرار (Thermometer)
    case 'محرار':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#EFF6FF" />
          <rect x="90" y="45" width="20" height="95" rx="10" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <circle cx="100" cy="145" r="22" fill="#EF4444" stroke="#64748B" strokeWidth="2.5" />
          <rect x="95" y="75" width="10" height="65" fill="#EF4444" />
          <line x1="110" y1="65" x2="118" y2="65" stroke="#64748B" strokeWidth="2" />
          <line x1="110" y1="85" x2="118" y2="85" stroke="#64748B" strokeWidth="2" />
          <line x1="110" y1="105" x2="118" y2="105" stroke="#64748B" strokeWidth="2" />
        </svg>
      );

    // جسر (Bridge)
    case 'جسر':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#E0F2FE" />
          <rect x="0" y="145" width="200" height="55" fill="#0284C7" />
          <path d="M20 130 Q100 80 180 130" stroke="#DC2626" strokeWidth="8" fill="none" strokeLinecap="round" />
          <line x1="20" y1="130" x2="180" y2="130" stroke="#B91C1C" strokeWidth="5" />
          <line x1="60" y1="110" x2="60" y2="130" stroke="#DC2626" strokeWidth="3" />
          <line x1="100" y1="102" x2="100" y2="130" stroke="#DC2626" strokeWidth="3" />
          <line x1="140" y1="110" x2="140" y2="130" stroke="#DC2626" strokeWidth="3" />
        </svg>
      );

    // نهر (River)
    case 'نهر':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#DCFCE7" />
          <path d="M90 35 Q100 85 60 145 Q40 175 30 200 L170 200 Q150 175 120 145 Q150 85 110 35 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <circle cx="45" cy="80" r="16" fill="#16A34A" />
          <circle cx="155" cy="95" r="18" fill="#15803D" />
          <circle cx="40" cy="135" r="14" fill="#22C55E" />
        </svg>
      );

    // مسجد (Mosque)
    case 'مسجد':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#EFF6FF" />
          <rect x="55" y="95" width="90" height="70" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M65 95 C65 65 100 50 100 50 C100 50 135 65 135 95 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <rect x="35" y="65" width="16" height="100" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <polygon points="35,65 43,45 51,65" fill="#0284C7" />
          <rect x="88" y="125" width="24" height="40" rx="12" fill="#0284C7" />
        </svg>
      );

    // مسطرة (Ruler)
    case 'مسطرة':
    case 'مسطره':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEFCE8" />
          <rect x="25" y="80" width="150" height="40" rx="4" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <line x1="45" y1="80" x2="45" y2="100" stroke="#713F12" strokeWidth="2" />
          <line x1="65" y1="80" x2="65" y2="92" stroke="#713F12" strokeWidth="1.5" />
          <line x1="85" y1="80" x2="85" y2="100" stroke="#713F12" strokeWidth="2" />
          <line x1="105" y1="80" x2="105" y2="92" stroke="#713F12" strokeWidth="1.5" />
          <line x1="125" y1="80" x2="125" y2="100" stroke="#713F12" strokeWidth="2" />
          <line x1="145" y1="80" x2="145" y2="92" stroke="#713F12" strokeWidth="1.5" />
        </svg>
      );

    // عسل (Honey)
    case 'عسل':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FFFBEB" />
          <rect x="65" y="65" width="70" height="18" rx="4" fill="#B45309" />
          <path d="M60 83 Q55 155 100 155 Q145 155 140 83 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="3" />
          <ellipse cx="100" cy="115" rx="28" ry="20" fill="#FEF08A" />
          <text x="100" y="122" textAnchor="middle" fontSize="18">🍯</text>
        </svg>
      );

    // جزر (Carrot)
    case 'جزر':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#F0FDF4" />
          <path d="M100 65 Q90 35 75 42 M100 65 Q100 30 105 32 M100 65 Q115 35 125 45" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" fill="none" />
          <polygon points="75,65 125,65 100,165" fill="#F97316" stroke="#EA580C" strokeWidth="3" />
          <line x1="88" y1="90" x2="105" y2="90" stroke="#C2410C" strokeWidth="2" />
          <line x1="95" y1="115" x2="112" y2="115" stroke="#C2410C" strokeWidth="2" />
          <line x1="93" y1="135" x2="105" y2="135" stroke="#C2410C" strokeWidth="2" />
        </svg>
      );

    // ذرة (Corn)
    case 'ذرة':
    case 'ذره':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEFCE8" />
          <path d="M75 160 Q60 110 80 80 Q90 130 85 165 Z" fill="#16A34A" />
          <path d="M125 160 Q140 110 120 80 Q110 130 115 165 Z" fill="#16A34A" />
          <ellipse cx="100" cy="115" rx="26" ry="50" fill="#FACC15" stroke="#EAB308" strokeWidth="3" />
          <line x1="85" y1="95" x2="115" y2="95" stroke="#CA8A04" strokeWidth="2" />
          <line x1="80" y1="115" x2="120" y2="115" stroke="#CA8A04" strokeWidth="2" />
          <line x1="85" y1="135" x2="115" y2="135" stroke="#CA8A04" strokeWidth="2" />
        </svg>
      );

    // زرافة (Giraffe)
    case 'زرافة':
    case 'زرافه':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF3C7" />
          <rect x="90" y="55" width="20" height="85" rx="8" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
          <circle cx="100" cy="48" r="16" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
          <circle cx="95" cy="45" r="2.5" fill="#1E293B" />
          <circle cx="105" cy="45" r="2.5" fill="#1E293B" />
          <line x1="94" y1="35" x2="94" y2="28" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="106" y1="35" x2="106" y2="28" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="100" cy="145" rx="35" ry="24" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
          <circle cx="98" cy="80" r="5" fill="#B45309" />
          <circle cx="102" cy="110" r="6" fill="#B45309" />
          <circle cx="90" cy="145" r="6" fill="#B45309" />
          <circle cx="112" cy="145" r="7" fill="#B45309" />
          <rect x="85" y="165" width="8" height="25" fill="#D97706" rx="2" />
          <rect x="108" y="165" width="8" height="25" fill="#D97706" rx="2" />
        </svg>
      );

    // سلة (Basket)
    case 'سلة':
    case 'سله':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FFFBEB" />
          <path d="M60 100 Q100 40 140 100" stroke="#B45309" strokeWidth="6" fill="none" strokeLinecap="round" />
          <polygon points="50,100 150,100 135,165 65,165" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <line x1="50" y1="120" x2="150" y2="120" stroke="#92400E" strokeWidth="2" />
          <line x1="55" y1="140" x2="145" y2="140" stroke="#92400E" strokeWidth="2" />
          <line x1="80" y1="100" x2="75" y2="165" stroke="#92400E" strokeWidth="2" />
          <line x1="120" y1="100" x2="125" y2="165" stroke="#92400E" strokeWidth="2" />
        </svg>
      );

    // قطة / قط (Cat)
    case 'قطة':
    case 'قطه':
    case 'قط':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FDF2F8" />
          <polygon points="70,75 60,40 90,60" fill="#FB923C" stroke="#EA580C" strokeWidth="2" />
          <polygon points="130,75 140,40 110,60" fill="#FB923C" stroke="#EA580C" strokeWidth="2" />
          <circle cx="100" cy="95" r="38" fill="#FB923C" stroke="#EA580C" strokeWidth="2.5" />
          <circle cx="85" cy="90" r="5" fill="#1E293B" />
          <circle cx="83.5" cy="88" r="1.5" fill="#FFFFFF" />
          <circle cx="115" cy="90" r="5" fill="#1E293B" />
          <circle cx="113.5" cy="88" r="1.5" fill="#FFFFFF" />
          <polygon points="100,98 95,93 105,93" fill="#F43F5E" />
          <path d="M95 102 Q100 108 105 102" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" fill="none" />
          <line x1="68" y1="96" x2="85" y2="98" stroke="#1E293B" strokeWidth="1.5" />
          <line x1="68" y1="104" x2="85" y2="102" stroke="#1E293B" strokeWidth="1.5" />
          <line x1="132" y1="96" x2="115" y2="98" stroke="#1E293B" strokeWidth="1.5" />
          <line x1="132" y1="104" x2="115" y2="102" stroke="#1E293B" strokeWidth="1.5" />
          <ellipse cx="100" cy="155" rx="32" ry="24" fill="#FB923C" stroke="#EA580C" strokeWidth="2" />
        </svg>
      );

    // نظارة (Glasses)
    case 'نظارة':
    case 'نظاره':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#E0F2FE" />
          <circle cx="65" cy="100" r="28" fill="#BAE6FD" stroke="#0284C7" strokeWidth="5" />
          <circle cx="135" cy="100" r="28" fill="#BAE6FD" stroke="#0284C7" strokeWidth="5" />
          <line x1="93" y1="100" x2="107" y2="100" stroke="#0284C7" strokeWidth="5" />
          <line x1="37" y1="100" x2="15" y2="85" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          <line x1="163" y1="100" x2="185" y2="85" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    // علم (Flag)
    case 'علم':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#EFF6FF" />
          <line x1="55" y1="35" x2="55" y2="175" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          <circle cx="55" cy="35" r="7" fill="#FACC15" />
          <polygon points="58,45 155,75 58,105" fill="#EF4444" stroke="#B91C1C" strokeWidth="2.5" />
        </svg>
      );

    // عين (Eye)
    case 'عين':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#EFF6FF" />
          <path d="M30 100 Q100 40 170 100 Q100 160 30 100 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <circle cx="100" cy="100" r="28" fill="#3B82F6" />
          <circle cx="100" cy="100" r="14" fill="#0F172A" />
          <circle cx="94" cy="94" r="5" fill="#FFFFFF" />
        </svg>
      );

    // فأس (Axe)
    case 'فأس':
    case 'فاس':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF3C7" />
          <line x1="60" y1="165" x2="140" y2="55" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
          <path d="M125 50 Q160 40 165 75 Q150 90 120 75 Z" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
        </svg>
      );

    // سيف (Sword)
    case 'سيف':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#F1F5F9" />
          <line x1="50" y1="150" x2="150" y2="50" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
          <line x1="40" y1="160" x2="55" y2="145" stroke="#78350F" strokeWidth="12" strokeLinecap="round" />
          <line x1="45" y1="135" x2="65" y2="155" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
          <polygon points="150,50 160,40 150,45" fill="#94A3B8" />
        </svg>
      );

    // ضفدع (Frog)
    case 'ضفدع':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#ECFDF5" />
          <ellipse cx="100" cy="130" rx="50" ry="38" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
          <ellipse cx="100" cy="140" rx="30" ry="20" fill="#86EFAC" />
          <circle cx="75" cy="85" r="16" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="125" cy="85" r="16" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="75" cy="85" r="7" fill="#1E293B" />
          <circle cx="73" cy="83" r="2" fill="#FFFFFF" />
          <circle cx="125" cy="85" r="7" fill="#1E293B" />
          <circle cx="123" cy="83" r="2" fill="#FFFFFF" />
          <path d="M80 120 Q100 140 120 120" stroke="#15803D" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );

    // غزال (Gazelle)
    case 'غزال':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF3C7" />
          <ellipse cx="100" cy="130" rx="42" ry="30" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="135" cy="85" r="20" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <path d="M125 70 Q115 45 105 48 M135 68 Q130 40 120 42" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="140" cy="82" r="3.5" fill="#1E293B" />
          <circle cx="138.5" cy="80.5" r="1.2" fill="#FFFFFF" />
          <circle cx="150" cy="90" r="2.5" fill="#1E293B" />
          <rect x="80" y="155" width="6" height="30" rx="2" fill="#92400E" />
          <rect x="115" y="155" width="6" height="30" rx="2" fill="#92400E" />
        </svg>
      );

    // ثعلب (Fox)
    case 'ثعلب':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FFF7ED" />
          <polygon points="70,60 55,25 90,45" fill="#EA580C" stroke="#C2410C" strokeWidth="2" />
          <polygon points="130,60 145,25 110,45" fill="#EA580C" stroke="#C2410C" strokeWidth="2" />
          <circle cx="100" cy="85" r="36" fill="#F97316" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M70 85 Q100 125 130 85 Q100 95 70 85 Z" fill="#FFFFFF" />
          <polygon points="100,105 94,98 106,98" fill="#1E293B" />
          <circle cx="85" cy="78" r="4" fill="#1E293B" />
          <circle cx="115" cy="78" r="4" fill="#1E293B" />
          <ellipse cx="100" cy="145" rx="32" ry="24" fill="#F97316" stroke="#EA580C" strokeWidth="2" />
        </svg>
      );

    // مداد (Ink & Fountain Pen)
    case 'مداد':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#EFF6FF" />
          {/* Ink Bottle */}
          <path d="M60 90 L85 90 L85 100 L95 105 L95 160 Q95 170 85 170 L50 170 Q40 170 40 160 L40 105 L50 100 L50 90 Z" fill="#1D4ED8" stroke="#1E40AF" strokeWidth="3" />
          <rect x="52" y="80" width="31" height="12" rx="3" fill="#334155" stroke="#1E293B" strokeWidth="2" />
          <rect x="47" y="112" width="41" height="48" rx="4" fill="#3B82F6" opacity="0.6" />
          <path d="M48 118 L48 155" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
          <rect x="53" y="125" width="29" height="22" rx="3" fill="#F8FAFC" />
          <path d="M59 136 Q67 132 75 136" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Fountain Pen */}
          <g transform="rotate(-35 135 110)">
            <rect x="130" y="55" width="14" height="65" rx="3" fill="#0F172A" />
            <rect x="129" y="80" width="16" height="5" fill="#F59E0B" />
            <polygon points="130,120 144,120 137,145" fill="#F59E0B" stroke="#D97706" strokeWidth="1" />
            <line x1="137" y1="120" x2="137" y2="138" stroke="#1E293B" strokeWidth="1.5" />
          </g>
          <circle cx="112" cy="162" r="5" fill="#2563EB" />
          <path d="M112 153 C112 153 107 160 107 163 C107 166 109 168 112 168 C115 168 117 166 117 163 C117 160 112 153 112 153 Z" fill="#2563EB" />
        </svg>
      );

    // مائدة (Dining Table)
    case 'مائدة':
    case 'مائده':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF3C7" />
          <rect x="42" y="115" width="12" height="60" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <rect x="146" y="115" width="12" height="60" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <rect x="65" y="115" width="10" height="50" rx="3" fill="#92400E" />
          <rect x="125" y="115" width="10" height="50" rx="3" fill="#92400E" />
          <ellipse cx="100" cy="115" rx="75" ry="16" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <ellipse cx="100" cy="112" rx="73" ry="14" fill="#FBBF24" />
          <path d="M70 104 Q100 110 130 104 L132 120 Q100 126 68 120 Z" fill="#F87171" />
          <ellipse cx="100" cy="98" rx="22" ry="10" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="94" cy="93" r="8" fill="#EF4444" />
          <circle cx="106" cy="92" r="7" fill="#F59E0B" />
          <circle cx="100" cy="88" r="6" fill="#84CC16" />
          <rect x="135" y="90" width="12" height="15" rx="3" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
        </svg>
      );

    // ديدي (Deedee Doll)
    case 'ديدي':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FDF2F8" />
          <circle cx="58" cy="82" r="22" fill="#92400E" />
          <circle cx="142" cy="82" r="22" fill="#92400E" />
          <polygon points="56,72 44,64 48,78" fill="#EC4899" />
          <polygon points="56,72 44,80 48,66" fill="#EC4899" />
          <circle cx="56" cy="72" r="4" fill="#F43F5E" />
          <polygon points="144,72 156,64 152,78" fill="#EC4899" />
          <polygon points="144,72 156,80 152,66" fill="#EC4899" />
          <circle cx="144" cy="72" r="4" fill="#F43F5E" />
          <rect x="94" y="110" width="12" height="15" fill="#FED7AA" />
          <circle cx="100" cy="85" r="34" fill="#FFEDD5" stroke="#FDBA74" strokeWidth="2" />
          <path d="M70 78 Q100 55 130 78 Q115 70 100 74 Q85 70 70 78 Z" fill="#92400E" />
          <ellipse cx="88" cy="88" rx="4.5" ry="6" fill="#1E293B" />
          <circle cx="86.5" cy="85.5" r="2" fill="#FFFFFF" />
          <circle cx="89.5" cy="90" r="1" fill="#FFFFFF" />
          <ellipse cx="112" cy="88" rx="4.5" ry="6" fill="#1E293B" />
          <circle cx="110.5" cy="85.5" r="2" fill="#FFFFFF" />
          <circle cx="113.5" cy="90" r="1" fill="#FFFFFF" />
          <circle cx="80" cy="96" r="6" fill="#FB7185" opacity="0.6" />
          <circle cx="120" cy="96" r="6" fill="#FB7185" opacity="0.6" />
          <path d="M94 98 Q100 105 106 98" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M82 122 L118 122 L135 168 L65 168 Z" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
          <circle cx="90" cy="140" r="3" fill="#FFFFFF" opacity="0.8" />
          <circle cx="110" cy="140" r="3" fill="#FFFFFF" opacity="0.8" />
          <circle cx="100" cy="155" r="3" fill="#FFFFFF" opacity="0.8" />
          <path d="M92 122 Q100 130 108 122" stroke="#FFFFFF" strokeWidth="2" fill="none" />
        </svg>
      );

    // دفتر (Notebook)
    case 'دفتر':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#F0FDF4" />
          <rect x="52" y="38" width="105" height="128" rx="8" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
          <rect x="62" y="44" width="90" height="116" rx="4" fill="#F8FAFC" />
          <line x1="72" y1="62" x2="142" y2="62" stroke="#93C5FD" strokeWidth="2" />
          <line x1="72" y1="80" x2="142" y2="80" stroke="#93C5FD" strokeWidth="2" />
          <line x1="72" y1="98" x2="142" y2="98" stroke="#93C5FD" strokeWidth="2" />
          <line x1="72" y1="116" x2="142" y2="116" stroke="#93C5FD" strokeWidth="2" />
          <line x1="72" y1="134" x2="142" y2="134" stroke="#93C5FD" strokeWidth="2" />
          <line x1="82" y1="44" x2="82" y2="160" stroke="#F87171" strokeWidth="1.5" />
          {[48, 62, 76, 90, 104, 118, 132, 146].map((y, idx) => (
            <ellipse key={idx} cx="56" cy={y} rx="6" ry="3.5" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
          ))}
          <g transform="rotate(30 145 130)">
            <rect x="135" y="80" width="12" height="70" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
            <polygon points="135,150 147,150 141,168" fill="#FDE68A" />
            <polygon points="139,162 143,162 141,168" fill="#1E293B" />
            <rect x="135" y="72" width="12" height="10" rx="2" fill="#F43F5E" />
          </g>
        </svg>
      );

    // دمية (Doll)
    case 'دمية':
    case 'دميه':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FAF5FF" />
          <circle cx="68" cy="70" r="16" fill="#F59E0B" />
          <circle cx="132" cy="70" r="16" fill="#F59E0B" />
          <polygon points="100,55 82,45 86,65" fill="#EC4899" />
          <polygon points="100,55 118,45 114,65" fill="#EC4899" />
          <circle cx="100" cy="55" r="5" fill="#BE185D" />
          <circle cx="100" cy="88" r="32" fill="#FFEDD5" stroke="#FDBA74" strokeWidth="2.5" />
          <circle cx="88" cy="85" r="4.5" fill="#1E293B" />
          <circle cx="86.5" cy="83.5" r="1.5" fill="#FFFFFF" />
          <circle cx="112" cy="85" r="4.5" fill="#1E293B" />
          <circle cx="110.5" cy="83.5" r="1.5" fill="#FFFFFF" />
          <circle cx="80" cy="94" r="5" fill="#FB7185" opacity="0.6" />
          <circle cx="120" cy="94" r="5" fill="#FB7185" opacity="0.6" />
          <path d="M94 96 Q100 102 106 96" stroke="#BE123C" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M84 120 L116 120 L130 162 L70 162 Z" fill="#A855F7" stroke="#7E22CE" strokeWidth="2" />
          <path d="M88 126 L112 126 L116 160 L84 160 Z" fill="#F3E8FF" />
          <path d="M100 138 C100 134 94 132 94 136 C94 140 100 144 100 144 C100 144 106 140 106 136 C106 132 100 134 100 138 Z" fill="#EC4899" />
          <ellipse cx="88" cy="170" rx="9" ry="6" fill="#EC4899" />
          <ellipse cx="112" cy="170" rx="9" ry="6" fill="#EC4899" />
        </svg>
      );

    // مدرسة (School)
    case 'مدرسة':
    case 'مدرسه':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF9C3" />
          <rect x="35" y="90" width="130" height="80" rx="6" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
          <rect x="75" y="48" width="50" height="52" fill="#EAB308" stroke="#CA8A04" strokeWidth="2" />
          <polygon points="70,50 100,20 130,50" fill="#EF4444" stroke="#DC2626" strokeWidth="2" />
          <line x1="100" y1="20" x2="100" y2="8" stroke="#475569" strokeWidth="2" />
          <polygon points="100,8 114,12 100,16" fill="#22C55E" />
          <circle cx="100" cy="65" r="12" fill="#FFFFFF" stroke="#92400E" strokeWidth="2" />
          <line x1="100" y1="65" x2="100" y2="58" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="100" y1="65" x2="106" y2="65" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="48" y="105" width="20" height="24" rx="10" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="132" y="105" width="20" height="24" rx="10" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="85" y="125" width="30" height="45" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <circle cx="92" cy="148" r="2.5" fill="#FDE047" />
          <circle cx="108" cy="148" r="2.5" fill="#FDE047" />
          <circle cx="28" cy="168" r="14" fill="#22C55E" />
          <circle cx="172" cy="168" r="14" fill="#22C55E" />
        </svg>
      );

    // قدر (Cooking Pot)
    case 'قدر':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FFF1F2" />
          <path d="M85 45 Q80 30 88 18 M100 48 Q95 32 102 20 M115 45 Q120 30 112 18" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
          <rect x="30" y="100" width="18" height="12" rx="4" fill="#991B1B" stroke="#7F1D1D" strokeWidth="2" />
          <rect x="152" y="100" width="18" height="12" rx="4" fill="#991B1B" stroke="#7F1D1D" strokeWidth="2" />
          <path d="M44 85 L156 85 Q158 155 140 165 Q100 175 60 165 Q42 155 44 85 Z" fill="#EF4444" stroke="#DC2626" strokeWidth="3" />
          <path d="M55 95 Q52 145 68 155" stroke="#FCA5A5" strokeWidth="4" strokeLinecap="round" fill="none" />
          <ellipse cx="100" cy="85" rx="58" ry="10" fill="#DC2626" stroke="#B91C1C" strokeWidth="2" />
          <ellipse cx="100" cy="80" rx="55" ry="12" fill="#B91C1C" />
          <ellipse cx="100" cy="68" rx="12" ry="7" fill="#F59E0B" stroke="#D97706" strokeWidth="2" />
        </svg>
      );

    // يد (Hand)
    case 'يد':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF3C7" />
          <path d="M42 60 Q32 75 42 90 M158 60 Q168 75 158 90" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path
            d="M85 175 L85 140
               C70 135 60 120 62 105 C63 98 70 95 76 102 C80 108 82 112 85 110
               L85 62 C85 54 94 54 94 62 L94 100
               L97 50 C97 42 106 42 106 50 L106 100
               L109 56 C109 48 118 48 118 56 L118 102
               L121 72 C121 64 130 64 130 72 L130 115
               C130 140 120 175 115 175 Z"
            fill="#FED7AA"
            stroke="#F97316"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M102 125 C102 120 95 118 95 123 C95 128 102 133 102 133 C102 133 109 128 109 123 C109 118 102 120 102 125 Z" fill="#EF4444" />
        </svg>
      );

    // ميمي (Meemi Kitten)
    case 'ميمي':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FDF2F8" />
          <polygon points="60,80 50,42 85,62" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
          <polygon points="62,75 56,48 80,63" fill="#FBCFE8" />
          <polygon points="140,80 150,42 115,62" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
          <polygon points="138,75 144,48 120,63" fill="#FBCFE8" />
          <circle cx="100" cy="95" r="44" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="3" />
          <ellipse cx="82" cy="92" rx="5" ry="7" fill="#1E293B" />
          <circle cx="80" cy="89" r="2" fill="#FFFFFF" />
          <ellipse cx="118" cy="92" rx="5" ry="7" fill="#1E293B" />
          <circle cx="116" cy="89" r="2" fill="#FFFFFF" />
          <polygon points="100,103 96,98 104,98" fill="#F43F5E" />
          <line x1="68" y1="100" x2="48" y2="96" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="68" y1="106" x2="48" y2="108" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="132" y1="100" x2="152" y2="96" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="132" y1="106" x2="152" y2="108" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="72" cy="104" r="6" fill="#F472B6" opacity="0.6" />
          <circle cx="128" cy="104" r="6" fill="#F472B6" opacity="0.6" />
          <path d="M95 106 Q100 112 105 106" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="68" cy="62" r="4" fill="#EF4444" />
          <polygon points="68,62 58,54 62,68" fill="#EF4444" />
          <polygon points="68,62 78,54 74,68" fill="#EF4444" />
          <ellipse cx="100" cy="155" rx="30" ry="24" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2.5" />
          <ellipse cx="100" cy="152" rx="18" ry="14" fill="#FCE7F3" />
        </svg>
      );

    // ماء (Water)
    case 'ماء':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#E0F2FE" />
          <path d="M100 24 C100 24 94 36 94 40 C94 43 97 46 100 46 C103 46 106 43 106 40 C106 36 100 24 100 24 Z" fill="#0284C7" />
          <circle cx="74" cy="42" r="4.5" fill="#38BDF8" />
          <circle cx="128" cy="40" r="4" fill="#38BDF8" />
          <polygon points="60,60 140,60 126,170 74,170" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3.5" opacity="0.8" />
          <polygon points="64,85 136,85 124,166 76,166" fill="#38BDF8" />
          <path d="M64 85 Q82 78 100 85 Q118 92 136 85" stroke="#0284C7" strokeWidth="2.5" fill="none" />
          <rect x="80" y="92" width="18" height="18" rx="3" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="1.5" />
          <rect x="104" y="105" width="16" height="16" rx="3" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="1.5" />
          <circle cx="88" cy="135" r="3.5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="112" cy="140" r="4.5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="98" cy="150" r="3" fill="#FFFFFF" opacity="0.8" />
          <line x1="72" y1="72" x2="80" y2="162" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    // جمل (Camel)
    case 'جمل':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FEF3C7" />
          <path d="M0 160 Q60 140 120 155 Q160 165 200 150 L200 200 L0 200 Z" fill="#FDE68A" />
          <ellipse cx="95" cy="125" rx="36" ry="24" fill="#D97706" stroke="#B45309" strokeWidth="2.5" />
          <circle cx="95" cy="98" r="22" fill="#D97706" stroke="#B45309" strokeWidth="2" />
          <path d="M60 125 Q50 140 55 150" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <path d="M120 130 Q142 110 138 80 L146 72 Q158 68 152 82 L132 115" fill="#D97706" />
          <circle cx="145" cy="74" r="14" fill="#D97706" stroke="#B45309" strokeWidth="2" />
          <ellipse cx="152" cy="78" rx="8" ry="6" fill="#D97706" />
          <ellipse cx="138" cy="64" rx="4" ry="7" fill="#B45309" />
          <path d="M140 73 Q144 68 148 73" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M148 81 Q152 85 156 80" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
          <line x1="78" y1="145" x2="74" y2="182" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="145" x2="92" y2="180" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="112" y1="145" x2="114" y2="182" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          <line x1="124" y1="145" x2="126" y2="180" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    // ملعب (Playground / Soccer Field)
    case 'ملعب':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#ECFDF5" />
          <rect x="25" y="45" width="150" height="110" rx="12" fill="#16A34A" stroke="#15803D" strokeWidth="3" />
          <line x1="100" y1="45" x2="100" y2="155" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="100" cy="100" r="22" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <circle cx="100" cy="100" r="3" fill="#FFFFFF" />
          <rect x="25" y="75" width="22" height="50" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <rect x="153" y="75" width="22" height="50" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <rect x="18" y="80" width="8" height="40" stroke="#FFFFFF" strokeWidth="2" fill="#E2E8F0" opacity="0.6" />
          <circle cx="100" cy="150" r="18" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <polygon points="100,142 93,147 95,155 105,155 107,147" fill="#1E293B" />
        </svg>
      );

    // قمر (Moon)
    case 'قمر':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#1E1B4B" />
          <circle cx="45" cy="45" r="3" fill="#FDE047" />
          <circle cx="155" cy="40" r="3.5" fill="#FDE047" />
          <circle cx="165" cy="135" r="2.5" fill="#FDE047" />
          <circle cx="40" cy="145" r="3" fill="#FDE047" />
          <polygon points="135,70 137,76 143,78 137,80 135,86 133,80 127,78 133,76" fill="#FDE047" />
          <path
            d="M80 40 C125 40 155 75 155 120 C155 145 140 162 130 168 C145 155 150 125 140 100 C130 75 105 55 80 40 Z"
            fill="#FACC15"
            stroke="#EAB308"
            strokeWidth="3"
          />
          <circle cx="102" cy="100" r="35" fill="#FEF08A" stroke="#FACC15" strokeWidth="3" />
          <circle cx="90" cy="94" r="4.5" fill="#1E293B" />
          <circle cx="88.5" cy="92.5" r="1.5" fill="#FFFFFF" />
          <circle cx="82" cy="104" r="5" fill="#F87171" opacity="0.6" />
          <path d="M88 108 Q94 116 102 108" stroke="#854D0E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <ellipse cx="65" cy="155" rx="30" ry="14" fill="#60A5FA" opacity="0.5" />
          <ellipse cx="85" cy="150" rx="25" ry="16" fill="#93C5FD" opacity="0.7" />
        </svg>
      );

    // حمامة (Dove)
    case 'حمامة':
    case 'حمامه':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#F0F9FF" />
          <path d="M135 92 Q160 85 168 75" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <ellipse cx="148" cy="85" rx="5" ry="3" fill="#22C55E" transform="rotate(-30 148 85)" />
          <ellipse cx="160" cy="78" rx="5" ry="3" fill="#22C55E" transform="rotate(-15 160 78)" />
          <polygon points="50,118 30,105 32,125" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <polygon points="52,124 35,125 40,138" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="85" cy="120" rx="38" ry="24" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <path d="M78 112 Q88 65 118 60 Q105 85 92 110 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="118" cy="98" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="124" cy="95" r="3.5" fill="#0284C7" />
          <circle cx="125" cy="94" r="1" fill="#FFFFFF" />
          <polygon points="134,96 146,100 134,104" fill="#F59E0B" />
        </svg>
      );

    // نمر (Tiger)
    case 'نمر':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FFF7ED" />
          <circle cx="68" cy="65" r="16" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          <circle cx="68" cy="65" r="9" fill="#FEF08A" />
          <circle cx="132" cy="65" r="16" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          <circle cx="132" cy="65" r="9" fill="#FEF08A" />
          <circle cx="100" cy="100" r="44" fill="#F97316" stroke="#EA580C" strokeWidth="2.5" />
          <polygon points="100,60 97,76 103,76" fill="#1E293B" />
          <polygon points="86,68 84,80 90,78" fill="#1E293B" />
          <polygon points="114,68 116,80 110,78" fill="#1E293B" />
          <polygon points="58,95 72,97 70,101" fill="#1E293B" />
          <polygon points="142,95 128,97 130,101" fill="#1E293B" />
          <ellipse cx="100" cy="116" rx="22" ry="15" fill="#FFFFFF" />
          <polygon points="100,110 94,104 106,104" fill="#F43F5E" />
          <path d="M94 116 Q100 122 106 116" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
          <ellipse cx="84" cy="94" rx="5" ry="6" fill="#1E293B" />
          <circle cx="82.5" cy="92" r="2" fill="#FFFFFF" />
          <ellipse cx="116" cy="94" rx="5" ry="6" fill="#1E293B" />
          <circle cx="114.5" cy="92" r="2" fill="#FFFFFF" />
        </svg>
      );

    // فم (Mouth)
    case 'فم':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#FFF1F2" />
          <path
            d="M35 100 Q65 72 100 86 Q135 72 165 100 Q145 152 100 152 Q55 152 35 100 Z"
            fill="#F43F5E"
            stroke="#E11D48"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M48 100 Q100 108 152 100 Q140 144 100 144 Q60 144 48 100 Z"
            fill="#881337"
          />
          <path
            d="M52 100 Q100 106 148 100 L144 112 Q100 118 56 112 Z"
            fill="#FFFFFF"
          />
          <line x1="100" y1="103" x2="100" y2="115" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="85" y1="102" x2="85" y2="114" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="115" y1="102" x2="115" y2="114" stroke="#E2E8F0" strokeWidth="1.5" />
          <ellipse cx="100" cy="136" rx="26" ry="12" fill="#FB7185" />
          <polygon points="135,92 137,97 142,99 137,101 135,106 133,101 128,99 133,97" fill="#FDE047" />
        </svg>
      );

    // عظم (Bone)
    case 'عظم':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <rect width="200" height="200" rx="24" fill="#F5F3FF" />
          <polygon points="65,55 67,60 72,62 67,64 65,69 63,64 58,62 63,60" fill="#FBBF24" />
          <polygon points="145,135 147,140 152,142 147,144 145,149 143,144 138,142 143,140" fill="#FBBF24" />
          <g transform="rotate(-25 100 100)">
            <circle cx="58" cy="90" r="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
            <circle cx="58" cy="110" r="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
            <circle cx="142" cy="90" r="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
            <circle cx="142" cy="110" r="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
            <rect x="58" y="90" width="84" height="20" fill="#FFFFFF" />
            <line x1="58" y1="90" x2="142" y2="90" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="58" y1="110" x2="142" y2="110" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="68" y1="96" x2="132" y2="96" stroke="#F1F5F9" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      );

    default:
      return null;
  }
}
