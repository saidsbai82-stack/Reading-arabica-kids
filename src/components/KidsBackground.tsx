/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

interface KidsBackgroundProps {
  isDarkMode?: boolean;
}

interface Cloud { x: number; y: number; scale: number; speed: number }
interface Star { x: number; y: number; r: number; phase: number; speed: number; sparkle: boolean }
interface Firefly { x: number; y: number; vx: number; vy: number; phase: number }

const PALM_PHASES = [0.2, 0.9, 1.6, 2.3, 3.0, 3.7];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const lerpColor = (hexA: string, hexB: string, t: number) => {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, t));
  const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, t));
  const bl = Math.round(lerp(a & 255, b & 255, t));
  return `rgb(${r}, ${g}, ${bl})`;
};

/**
 * Animated Moroccan (Tetouan) day/night background drawn on a canvas.
 * Same name + props as the previous background, so App.tsx needs no change.
 */
export const KidsBackground: React.FC<KidsBackgroundProps> = ({ isDarkMode = false }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const darkRef = useRef<boolean>(isDarkMode);

  // The animation loop reads this ref, so toggling theme never restarts it.
  useEffect(() => {
    darkRef.current = isDarkMode;
  }, [isDarkMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nightMix = darkRef.current ? 1 : 0;
    let frameTick = 0;
    let rafId = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;

    let clouds: Cloud[] = [];
    let stars: Star[] = [];
    let fireflies: Firefly[] = [];

    const initEntities = () => {
      const cloudCount = Math.max(3, Math.floor(width / 320));
      clouds = Array.from({ length: cloudCount }, (_, i) => ({
        x: (width / cloudCount) * i + Math.random() * 140,
        y: height * (0.08 + Math.random() * 0.16),
        scale: 0.7 + Math.random() * 0.55,
        speed: 0.16 + Math.random() * 0.16,
      }));

      const starCount = Math.min(110, Math.floor((width * height) / 9500));
      stars = Array.from({ length: starCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.62,
        r: 0.8 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.035,
        sparkle: i % 9 === 0,
      }));

      fireflies = Array.from({ length: 16 }, () => ({
        x: Math.random() * width,
        y: height * (0.45 + Math.random() * 0.45),
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initEntities();
    };

    const onPointer = (e: PointerEvent) => {
      if (!width || !height) return;
      pointerX = Math.max(0, Math.min(1, e.clientX / width));
      pointerY = Math.max(0, Math.min(1, e.clientY / height));
    };

    const drawSunAndMoon = (time: number, mix: number, px: number) => {
      const sunX = width * 0.15 + px * 10;
      const sunY = height * 0.14;
      const sunAlpha = 1 - mix;

      if (sunAlpha > 0.02) {
        ctx.save();
        ctx.translate(sunX, sunY);
        ctx.rotate(time * 0.004);
        for (let i = 0; i < 12; i++) {
          ctx.rotate(Math.PI / 6);
          ctx.fillStyle = `rgba(255, 225, 70, ${0.28 * sunAlpha})`;
          ctx.beginPath();
          ctx.moveTo(0, -34);
          ctx.lineTo(-5, -52);
          ctx.lineTo(5, -52);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        const glow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 95);
        glow.addColorStop(0, `rgba(255, 232, 95, ${0.75 * sunAlpha})`);
        glow.addColorStop(0.5, `rgba(250, 204, 21, ${0.25 * sunAlpha})`);
        glow.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 95, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 224, 51, ${0.95 * sunAlpha})`;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 30, 0, Math.PI * 2);
        ctx.fill();
      }

      if (mix > 0.02) {
        const moonX = width * 0.16 + px * 8;
        const moonY = height * 0.14;
        ctx.save();
        const mGlow = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 88);
        mGlow.addColorStop(0, `rgba(254, 249, 195, ${0.42 * mix})`);
        mGlow.addColorStop(1, 'rgba(254, 249, 195, 0)');
        ctx.fillStyle = mGlow;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 88, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(254, 243, 199, ${0.95 * mix})`;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 26, 0, Math.PI * 2);
        ctx.fill();

        // Crescent cut-out, tinted to match the night sky
        ctx.fillStyle = lerpColor('#96d2fb', '#071430', mix);
        ctx.beginPath();
        ctx.arc(moonX + 10, moonY - 5, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const drawNightStars = (time: number, mix: number, px: number) => {
      if (mix <= 0.02) return;
      ctx.save();
      for (const s of stars) {
        const pulse = 0.35 + 0.65 * Math.sin(time * s.speed + s.phase);
        const sx = (s.x + px * 6 + width) % width;
        const sy = s.y;
        ctx.fillStyle = `rgba(255, 251, 235, ${pulse * mix * 0.95})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.sparkle && pulse > 0.75) {
          ctx.strokeStyle = `rgba(254, 240, 138, ${pulse * mix * 0.8})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(sx - s.r * 2.6, sy);
          ctx.lineTo(sx + s.r * 2.6, sy);
          ctx.moveTo(sx, sy - s.r * 2.6);
          ctx.lineTo(sx, sy + s.r * 2.6);
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const drawClouds = (mix: number, px: number) => {
      ctx.save();
      ctx.globalAlpha = 0.72 - mix * 0.42;
      ctx.fillStyle = lerpColor('#ffffff', '#183263', mix);
      for (const c of clouds) {
        const cx = ((c.x + px * 12) % (width + 180)) - 90;
        const cy = c.y;
        ctx.beginPath();
        ctx.arc(cx, cy, 22 * c.scale, 0, Math.PI * 2);
        ctx.arc(cx + 20 * c.scale, cy - 7 * c.scale, 26 * c.scale, 0, Math.PI * 2);
        ctx.arc(cx + 42 * c.scale, cy, 20 * c.scale, 0, Math.PI * 2);
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(cx - 8 * c.scale, cy - 2 * c.scale, 58 * c.scale, 24 * c.scale, 12 * c.scale);
        } else {
          ctx.rect(cx - 8 * c.scale, cy - 2 * c.scale, 58 * c.scale, 24 * c.scale);
        }
        ctx.fill();
      }
      ctx.restore();
    };

    const drawCityAndMountains = (mix: number, px: number, py: number) => {
      const baseY = height;
      const mtnFar = lerpColor('#5aa5d8', '#0c234d', mix);
      const mtnNear = lerpColor('#3f9164', '#0d3b46', mix);
      const houseWhite = lerpColor('#f8fafc', '#cbd5e1', mix);
      const houseShade = lerpColor('#e2e8f0', '#94a3b8', mix);
      const roofTerracotta = lerpColor('#d97757', '#9a3412', mix);

      ctx.save();

      ctx.fillStyle = mtnFar;
      ctx.beginPath();
      ctx.moveTo(0, baseY);
      ctx.lineTo(0, baseY - height * 0.42 + py * 4);
      ctx.quadraticCurveTo(width * 0.25 + px * 8, baseY - height * 0.56, width * 0.52 + px * 8, baseY - height * 0.38);
      ctx.quadraticCurveTo(width * 0.78 + px * 8, baseY - height * 0.54, width, baseY - height * 0.4);
      ctx.lineTo(width, baseY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = mtnNear;
      ctx.beginPath();
      ctx.moveTo(0, baseY);
      ctx.quadraticCurveTo(width * 0.22 + px * 12, baseY - height * 0.38, width * 0.5 + px * 12, baseY - height * 0.26);
      ctx.quadraticCurveTo(width * 0.8 + px * 12, baseY - height * 0.42, width, baseY - height * 0.28);
      ctx.lineTo(width, baseY);
      ctx.closePath();
      ctx.fill();

      const cols = Math.max(12, Math.floor(width / 62));
      const cellW = width / cols;

      for (let i = 0; i < cols; i++) {
        const hx = i * cellW + px * 16;
        const hillProfile = Math.sin((i / cols) * Math.PI) * (height * 0.14);
        const hy = baseY - height * 0.19 - hillProfile + ((i * 19) % 28);
        const hw = cellW * 0.86;
        const hh = 56 + ((i * 13) % 26);

        ctx.fillStyle = i % 2 === 0 ? houseWhite : houseShade;
        ctx.fillRect(hx, hy, hw, hh);

        if (i % 3 === 0) {
          ctx.fillStyle = roofTerracotta;
          ctx.fillRect(hx - 2, hy - 4, hw + 4, 5);
        }

        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 2; c++) {
            const wx = hx + 8 + c * 15;
            const wy = hy + 9 + r * 16;
            const lit = mix > 0.35 && (i + r + c) % 2 === 0;
            ctx.fillStyle = lit
              ? `rgba(253, 224, 71, ${Math.min(1, mix * 1.15)})`
              : lerpColor('#2563eb', '#1e3a8a', mix);
            ctx.fillRect(wx, wy, 6, 8);
          }
        }
      }

      // Tower
      const towerX = width * 0.84 + px * 15;
      const towerBaseY = baseY - height * 0.16;
      const towerW = 46;
      const towerH = Math.min(175, height * 0.24);

      ctx.fillStyle = houseWhite;
      ctx.fillRect(towerX - towerW / 2, towerBaseY - towerH, towerW, towerH);
      ctx.strokeStyle = lerpColor('#1d4ed8', '#fbbf24', mix);
      ctx.lineWidth = 2;
      ctx.strokeRect(towerX - towerW / 2 + 5, towerBaseY - towerH + 12, towerW - 10, towerH - 22);
      ctx.fillStyle = houseShade;
      ctx.fillRect(towerX - 13, towerBaseY - towerH - 22, 26, 22);
      ctx.fillStyle = lerpColor('#0284c7', '#f59e0b', mix);
      ctx.beginPath();
      ctx.arc(towerX, towerBaseY - towerH - 22, 13, Math.PI, 0);
      ctx.fill();

      // Arch
      const archX = width * 0.79 + px * 15;
      const archY = baseY - height * 0.08;
      ctx.fillStyle = lerpColor('#f8fafc', '#1e293b', mix);
      ctx.beginPath();
      ctx.arc(archX, archY, 26, Math.PI, 0);
      ctx.lineTo(archX + 26, archY + 34);
      ctx.lineTo(archX - 26, archY + 34);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = lerpColor('#d99306', '#fbbf24', mix);
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Street lamp
      const lampX = width * 0.72 + px * 15;
      const lampY = baseY - height * 0.07;
      ctx.strokeStyle = lerpColor('#334155', '#94a3b8', mix);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(lampX, lampY + 28);
      ctx.lineTo(lampX, lampY - 12);
      ctx.stroke();

      const lampGlowR = 16 + mix * 24;
      const lGlow = ctx.createRadialGradient(lampX, lampY - 16, 2, lampX, lampY - 16, lampGlowR);
      lGlow.addColorStop(0, `rgba(253, 224, 71, ${0.45 + mix * 0.5})`);
      lGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = lGlow;
      ctx.beginPath();
      ctx.arc(lampX, lampY - 16, lampGlowR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(lampX, lampY - 16, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawPalmAndForeground = (time: number, mix: number, px: number) => {
      const baseY = height;
      const sway = Math.sin(time * 0.025) * 0.04;

      const palmX = width * 0.08 + px * 18;
      const palmBaseY = baseY - 14;
      const palmTopX = palmX + 12 + sway * 70;
      const palmTopY = palmBaseY - Math.min(165, height * 0.22);

      ctx.save();
      ctx.strokeStyle = lerpColor('#854d0e', '#713f12', mix);
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(palmX, palmBaseY);
      ctx.quadraticCurveTo(palmX + 16, (palmBaseY + palmTopY) / 2, palmTopX, palmTopY);
      ctx.stroke();

      ctx.strokeStyle = lerpColor('#16a34a', '#15803d', mix);
      ctx.lineWidth = 6;
      for (let i = 0; i < 6; i++) {
        const angle = -Math.PI * 0.95 + i * 0.42 + sway + Math.sin(time * 0.03 + PALM_PHASES[i]) * 0.04;
        const len = 38 + (i % 2) * 10;
        ctx.beginPath();
        ctx.moveTo(palmTopX, palmTopY);
        ctx.quadraticCurveTo(
          palmTopX + Math.cos(angle - 0.25) * (len * 0.6),
          palmTopY + Math.sin(angle - 0.25) * (len * 0.6),
          palmTopX + Math.cos(angle) * len,
          palmTopY + Math.sin(angle) * len + 10
        );
        ctx.stroke();
      }

      ctx.fillStyle = lerpColor('#16a34a', '#065f46', mix);
      ctx.beginPath();
      ctx.moveTo(0, baseY);
      ctx.quadraticCurveTo(width * 0.25 + px * 20, baseY - 38, width * 0.5 + px * 20, baseY - 22);
      ctx.quadraticCurveTo(width * 0.78 + px * 20, baseY - 42, width, baseY - 24);
      ctx.lineTo(width, baseY);
      ctx.closePath();
      ctx.fill();

      const flowerSpots = [0.05, 0.14, 0.23, 0.76, 0.87, 0.95];
      const petalPalette = ['#ffffff', '#fef08a', '#fda4af', '#93c5fd'];
      flowerSpots.forEach((ratio, idx) => {
        const fx = width * ratio + px * 22;
        const fy = baseY - 15 - (idx % 2) * 6;
        ctx.fillStyle = petalPalette[idx % petalPalette.length];
        for (let p = 0; p < 5; p++) {
          const pa = (p * Math.PI * 2) / 5;
          ctx.beginPath();
          ctx.arc(fx + Math.cos(pa) * 4.5, fy + Math.sin(pa) * 4.5, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(fx, fy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    };

    const drawFireflies = (time: number, mix: number, px: number) => {
      if (mix <= 0.05) return;
      ctx.save();
      for (const f of fireflies) {
        const glow = 0.3 + 0.7 * Math.sin(time * 0.04 + f.phase);
        const fx = (f.x + px * 16 + width) % width;
        ctx.fillStyle = `rgba(254, 240, 138, ${glow * mix * 0.85})`;
        ctx.beginPath();
        ctx.arc(fx, f.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const animate = () => {
      frameTick++;
      nightMix += ((darkRef.current ? 1 : 0) - nightMix) * 0.06;

      for (const c of clouds) {
        c.x += c.speed;
        if (c.x > width + 140) c.x = -140;
      }
      for (const f of fireflies) {
        f.x += f.vx;
        f.y += f.vy + Math.sin(frameTick * 0.02 + f.phase) * 0.15;
        if (f.x < 0) f.x = width;
        if (f.x > width) f.x = 0;
      }

      const px = (pointerX - 0.5) * -1.4;
      const py = (pointerY - 0.5) * -1.4;

      ctx.clearRect(0, 0, width, height);
      drawNightStars(frameTick, nightMix, px);
      drawSunAndMoon(frameTick, nightMix, px);
      drawClouds(nightMix, px);
      drawCityAndMountains(nightMix, px, py);
      drawFireflies(frameTick, nightMix, px);
      drawPalmAndForeground(frameTick, nightMix, px);

      rafId = requestAnimationFrame(animate);
    };

    // Pause when the tab is hidden to save battery on phones
    const onVisibility = () => {
      cancelAnimationFrame(rafId);
      if (!document.hidden) rafId = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden transition-colors duration-700"
      style={{
        background: isDarkMode
          ? 'linear-gradient(180deg, #040b1c 0%, #091838 55%, #112858 100%)'
          : 'linear-gradient(180deg, #4aa3e8 0%, #96d2fb 55%, #e8f6ff 100%)',
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
};
