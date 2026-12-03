/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Web Audio API Sound Synthesizer for rich, instant kid-friendly feedback
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export const soundManager = {
  muted: false,

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.muted) {
      stopActiveAudio();
    }
    return this.muted;
  },

  playSuccess(): void {
    if (this.muted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      // Cheerful chime: C5, E5, G5, C6
      const freqs = [523.25, 659.25, 783.99, 1046.5];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.25, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.38);
      });
    } catch {
      // Audio context might be restricted before user gesture
    }
  },

  playEncourage(): void {
    if (this.muted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      // Soft gentle two-tone "Try again"
      const freqs = [440, 392];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);

        gain.gain.setValueAtTime(0, now + idx * 0.12);
        gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.12 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.3);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.32);
      });
    } catch {
      // Silent catch
    }
  },

  playClick(): void {
    // Intentionally silent to avoid distracting click beeps alongside Arabic pronunciation
  },

  playFanfare(): void {
    if (this.muted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.09);
        gain.gain.setValueAtTime(0.2, now + i * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.09);
        osc.stop(now + i * 0.09 + 0.5);
      });
    } catch {
      // Silent catch
    }
  },
};

// Arabic Speech Synthesis TTS engine with natural child voices (Girl & Boy alternating naturally)
let arabicVoicesLoaded = false;
let femaleArabicVoices: SpeechSynthesisVoice[] = [];
let maleArabicVoices: SpeechSynthesisVoice[] = [];
let allArabicVoices: SpeechSynthesisVoice[] = [];
let voiceTurnCounter = 0;

/**
 * Score voice naturalness: neural / online / enhanced voices sound much more human and child-like
 * than old mechanical monotone synthesizers.
 */
function getVoiceQualityScore(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  let score = 0;
  if (name.includes('natural')) score += 50;
  if (name.includes('online')) score += 40;
  if (name.includes('neural')) score += 40;
  if (name.includes('enhanced')) score += 35;
  if (name.includes('premium')) score += 35;
  if (name.includes('wavenet')) score += 30;
  if (name.includes('siri')) score += 25;
  if (voice.localService === false) score += 10; // Cloud neural voices are generally higher quality
  return score;
}

function loadVoices(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices();
  allArabicVoices = voices
    .filter(v => v.lang.toLowerCase().startsWith('ar'))
    .sort((a, b) => getVoiceQualityScore(b) - getVoiceQualityScore(a));

  // High-fidelity natural female child-like Arabic voices
  femaleArabicVoices = allArabicVoices.filter(v => {
    const name = v.name.toLowerCase();
    return (
      name.includes('salma') ||
      name.includes('zariyah') ||
      name.includes('fatima') ||
      name.includes('laila') ||
      name.includes('maryam') ||
      name.includes('hoda') ||
      name.includes('zehra') ||
      name.includes('amina') ||
      name.includes('female') ||
      name.includes('wavenet-a') ||
      name.includes('wavenet-c') ||
      name.includes('standard-a')
    );
  });

  // High-fidelity natural boy / young male child-like Arabic voices
  maleArabicVoices = allArabicVoices.filter(v => {
    const name = v.name.toLowerCase();
    return (
      name.includes('shakir') ||
      name.includes('hamed') ||
      name.includes('zayd') ||
      name.includes('naayf') ||
      name.includes('tarik') ||
      name.includes('male') ||
      name.includes('wavenet-b') ||
      name.includes('wavenet-d') ||
      name.includes('standard-b') ||
      name.includes('standard-c')
    );
  });

  arabicVoicesLoaded = true;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
}

/**
 * Detects whether an Arabic word or syllable contains a Madd (مد طويل - بالألف أو الواو أو الياء).
 */
export function hasArabicMadd(text: string): boolean {
  if (!text) return false;
  const norm = text.normalize('NFC').trim();

  // 1. Explicit madd alif: َ followed by ا or ى, or dagger alif, or آ
  if (/آ|[َ][ـ]*[ا|ى]|[\u0670]/.test(norm)) return true;

  // 2. Explicit madd waw: ُ followed by و (not followed by another vowel or sukoon)
  if (/[ُ][ـ]*و(?![ًٌٍَُِّْ])/.test(norm) || /[ُ][ـ]*و$/.test(norm)) return true;

  // 3. Explicit madd yaa: ِ followed by ي (not followed by another vowel or sukoon)
  if (/[ِ][ـ]*ي(?![ًٌٍَُِّْ])/.test(norm) || /[ِ][ـ]*ي$/.test(norm)) return true;

  // 4. Common words and syllables with madd
  if (/(ديدي|دِيدِي|دَا|دُو|دِي|بَا|بُو|بِي|مَا|مُو|مِي|رَا|رُو|رِي|تَا|تُو|تِي|نَا|نُو|نِي|سَا|سُو|سِي|شَا|شُو|شِي|صَا|صُو|صِي|ضَا|ضُو|ضِي|طَا|طُو|طِي|ظَا|ظُو|ظِي|عَا|عُو|عِي|غَا|غُو|غِي|فَا|فُو|فِي|قَا|قُو|قِي|كَا|كُو|كِي|لَا|لُو|لِي|هَ|هُو|هِي|يَا|يُو|يِي|دار|دود|ديك|باب|سوق|فيل|نور|كتاب|ماء|حمام|قطار|سريع|جميل|زهور)/.test(norm)) {
    return true;
  }

  // 5. Letter + alif or waw or yaa without sukoon
  if (/[بتثجحخدذرزسشصضطظعغفقكلمنهوي][اوي](?![ْ])/.test(norm)) {
    return true;
  }

  return false;
}

/**
 * Detects whether an Arabic word or syllable contains a Shaddah (الحرف المضعّف المشدّد).
 */
export function hasArabicShaddah(text: string): boolean {
  if (!text) return false;
  return text.includes('ّ') || text.includes('\u0651');
}

/**
 * Decomposes doubled / geminated Arabic letters with Shaddah into two letters:
 * 1. The first letter with Sukoon (ساكن)
 * 2. The second letter with the vowel accompanying the Shaddah (متحرك)
 *
 * Example: 'دُبٌّ' -> 'دُبْبٌ'
 * Example: 'شَدَّ' -> 'شَدْدَ'
 * Example: 'مُعَلِّمٌ' -> 'مُعَلْلِمٌ'
 * Example: 'قِطَّةٌ' -> 'قِطْطَةٌ'
 */
export function expandShaddahForReading(text: string): string {
  if (!text || (!text.includes('ّ') && !text.includes('\u0651'))) {
    return text;
  }
  const shaddahRegex = /([\u0621-\u064A\u0671-\u06D3])(?:([ًٌٍَُِْٰ])?\u0651([ًٌٍَُِْٰ])?|\u0651([ًٌٍَُِْٰ])?)/g;
  return text.replace(shaddahRegex, (_match, letter, vBefore, vAfter, vSingle) => {
    const vowel = vAfter || vBefore || vSingle || 'َ';
    return `${letter}ْ${letter}${vowel}`;
  });
}

function normalizeLookupKey(text: string): string {
  return text
    .normalize('NFC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[،,.;:؟!]/g, '')
    .replace(/([ًٌٍَُِّْ])\1+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

interface OfflineManifestRecord {
  id: string;
  text: string;
  spokenText?: string;
  filename: string;
  status: 'generated' | 'approved';
  generatedAt?: string;
}

interface OfflineManifestData {
  offlineIntegrated?: boolean;
  updatedAt?: string;
  entries?: Record<string, OfflineManifestRecord>;
}

export interface AudioPlaybackState {
  isPlaying: boolean;
  text: string | null;
  sourceTag: string | null;
}

export interface SpeakArabicOptions {
  sourceTag?: string;
}

let offlineAudioIntegrated = false;
let manifestLoadedOnce = false;
let manifestLoadPromise: Promise<{ offlineIntegrated: boolean; approvedCount: number }> | null = null;
let approvedAudioLookup = new Map<string, string>();
let activeAudioElement: HTMLAudioElement | null = null;
let activePlaybackToken = 0;
let currentPlaybackState: AudioPlaybackState = {
  isPlaying: false,
  text: null,
  sourceTag: null,
};
const playbackListeners = new Set<(state: AudioPlaybackState) => void>();

function setPlaybackState(next: AudioPlaybackState): void {
  currentPlaybackState = next;
  playbackListeners.forEach((listener) => {
    try {
      listener(next);
    } catch {
      // Ignore listener errors
    }
  });
}

export function getAudioPlaybackState(): AudioPlaybackState {
  return currentPlaybackState;
}

export function subscribeAudioPlayback(listener: (state: AudioPlaybackState) => void): () => void {
  playbackListeners.add(listener);
  return () => {
    playbackListeners.delete(listener);
  };
}

export function stopActiveAudio(): void {
  activePlaybackToken += 1;
  if (activeAudioElement) {
    try {
      activeAudioElement.onended = null;
      activeAudioElement.onerror = null;
      activeAudioElement.pause();
      activeAudioElement.currentTime = 0;
    } catch {
      // Ignore cleanup errors
    }
    activeAudioElement = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speechSynthesis cancel errors
    }
  }
  if (currentPlaybackState.isPlaying || currentPlaybackState.text !== null) {
    setPlaybackState({ isPlaying: false, text: null, sourceTag: null });
  }
}

export async function refreshOfflineAudioManifest(): Promise<{
  offlineIntegrated: boolean;
  approvedCount: number;
}> {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') {
    manifestLoadedOnce = true;
    return { offlineIntegrated: false, approvedCount: 0 };
  }

  const runFetch = async () => {
    try {
      const res = await fetch(`/assets/audio/elevenlabs/manifest.json?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (!res.ok) {
        manifestLoadedOnce = true;
        return { offlineIntegrated: offlineAudioIntegrated, approvedCount: approvedAudioLookup.size };
      }
      const data = (await res.json()) as OfflineManifestData;
      const nextMap = new Map<string, string>();
      let approvedCount = 0;

      if (data.entries && typeof data.entries === 'object') {
        for (const rec of Object.values(data.entries)) {
          if (rec && rec.status === 'approved' && rec.filename && /^[a-zA-Z0-9_.-]+\.mp3$/.test(rec.filename)) {
            const ver = encodeURIComponent(rec.generatedAt || data.updatedAt || '1');
            const url = `/assets/audio/elevenlabs/${rec.filename}?v=${ver}`;
            const rawKey = rec.text?.trim();
            const normKey = rawKey ? normalizeLookupKey(rawKey) : '';
            const spokenKey = rec.spokenText ? normalizeLookupKey(rec.spokenText) : '';
            if (rawKey) nextMap.set(rawKey, url);
            if (normKey) nextMap.set(normKey, url);
            if (spokenKey) nextMap.set(spokenKey, url);
            approvedCount++;
          }
        }
      }

      approvedAudioLookup = nextMap;
      offlineAudioIntegrated = Boolean(data.offlineIntegrated);
      manifestLoadedOnce = true;
      return { offlineIntegrated: offlineAudioIntegrated, approvedCount };
    } catch {
      manifestLoadedOnce = true;
      return { offlineIntegrated: offlineAudioIntegrated, approvedCount: approvedAudioLookup.size };
    }
  };

  const promise = runFetch();
  manifestLoadPromise = promise;
  return promise;
}

if (typeof window !== 'undefined') {
  void refreshOfflineAudioManifest();
}

/**
 * Natural child reading voice for Arabic words, letters, and syllables.
 * Uses locally cached approved ElevenLabs studio audio when offline integration is active,
 * with automatic seamless fallback to Web Speech Synthesis.
 */
export function speakArabic(
  text: string,
  rate: number = 0.9,
  onEnd?: () => void,
  isExplicitMadd?: boolean,
  options?: SpeakArabicOptions
): void {
  if (typeof window === 'undefined') {
    if (onEnd) onEnd();
    return;
  }

  const sourceTag = options?.sourceTag ?? 'card';

  const finishPlayback = (token: number) => {
    if (activePlaybackToken === token) {
      setPlaybackState({ isPlaying: false, text: null, sourceTag: null });
    }
    if (onEnd) onEnd();
  };

  const runSpeechSynthesisFallback = (spokenText: string, cleanText: string, token: number) => {
    if (activePlaybackToken !== token) return;
    if (!('speechSynthesis' in window)) {
      finishPlayback(token);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      if (!arabicVoicesLoaded || allArabicVoices.length === 0) loadVoices();

      // Determine whether this item contains madd for pedagogical prolonged reading
      const hasMadd = isExplicitMadd ?? hasArabicMadd(text);
      const isSingleMaddSyllable = hasMadd && cleanText.length <= 4 && !cleanText.includes(' ');

      // Calculate effective speech rate:
      // When reading words with madd, deliberately prolong the pronunciation (قراءة طويلة مع إبراز المد)
      let effectiveRate = rate;
      if (isSingleMaddSyllable) {
        effectiveRate = Math.min(rate * 0.72, 0.66);
      } else if (hasMadd) {
        effectiveRate = Math.min(rate * 0.82, 0.74);
      } else {
        effectiveRate = Math.min(Math.max(rate, 0.82), 1.0);
      }

      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.lang = 'ar-SA';
      utterance.volume = 1.0;

      // Alternate naturally between child girl and child boy voices
      const isGirlTurn = voiceTurnCounter % 2 === 0;
      voiceTurnCounter++;

      if (isGirlTurn) {
        const voice = femaleArabicVoices[0] || allArabicVoices[0] || null;
        if (voice) utterance.voice = voice;
        utterance.pitch = hasMadd ? 1.28 : 1.24;
        utterance.rate = Math.max(0.55, Math.min(effectiveRate, 1.1));
      } else {
        const voice = maleArabicVoices[0] || (allArabicVoices.length > 1 ? allArabicVoices[1] : allArabicVoices[0]) || null;
        if (voice) utterance.voice = voice;
        utterance.pitch = hasMadd ? 1.18 : 1.14;
        utterance.rate = Math.max(0.55, Math.min(effectiveRate, 1.1));
      }

      let ended = false;
      const done = () => {
        if (ended) return;
        ended = true;
        finishPlayback(token);
      };
      utterance.onend = done;
      utterance.onerror = done;

      try {
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.warn('Speech synthesis error:', e);
        done();
      }
    } catch (e) {
      console.warn('Speech synthesis error:', e);
      finishPlayback(token);
    }
  };

  try {
    stopActiveAudio();

    const cleanText = normalizeLookupKey(text);
    if (!cleanText) {
      if (onEnd) onEnd();
      return;
    }

    const token = ++activePlaybackToken;
    setPlaybackState({ isPlaying: true, text: cleanText, sourceTag });

    let spokenText = cleanText === 'ديدي' ? 'دِيدِي' : cleanText;
    spokenText = expandShaddahForReading(spokenText);

    const startAudioOrFallback = () => {
      if (activePlaybackToken !== token) return;

      if (offlineAudioIntegrated) {
        const matchedUrl = findApprovedAudioUrl(text, cleanText, spokenText);

        if (matchedUrl) {
          const audio = new Audio(matchedUrl);
          activeAudioElement = audio;
          audio.playbackRate = Math.max(0.75, Math.min(1.15, rate / 0.85));

          let finished = false;
          const finishOnce = () => {
            if (finished) return;
            finished = true;
            if (activeAudioElement === audio) activeAudioElement = null;
            finishPlayback(token);
          };

          audio.onended = finishOnce;
          audio.onerror = () => {
            if (activeAudioElement === audio) activeAudioElement = null;
            if (activePlaybackToken !== token) return;
            runSpeechSynthesisFallback(spokenText, cleanText, token);
          };

          audio.play().catch((err: unknown) => {
            if (activeAudioElement === audio) activeAudioElement = null;
            if (activePlaybackToken !== token) return;
            const errName = err && typeof err === 'object' && 'name' in err ? String((err as { name: unknown }).name) : '';
            if (errName === 'NotAllowedError') {
              finishPlayback(token);
              return;
            }
            runSpeechSynthesisFallback(spokenText, cleanText, token);
          });
          return;
        }
      }

      runSpeechSynthesisFallback(spokenText, cleanText, token);
    };

    if (!manifestLoadedOnce && manifestLoadPromise) {
      void manifestLoadPromise.then(() => {
        startAudioOrFallback();
      });
      return;
    }

    startAudioOrFallback();
  } catch (e) {
    console.warn('Audio playback error:', e);
    setPlaybackState({ isPlaying: false, text: null, sourceTag: null });
    if (onEnd) onEnd();
  }
}

const DIRECT_SYLLABLE_ALIASES: Record<string, string[]> = {
  'ةٌ': ['تٌ'],
  'ةً': ['تً'],
  'ةٍ': ['تٍ'],
  'ةَ': ['تَ'],
  'ةُ': ['تُ'],
  'ةِ': ['تِ'],
  'ئِ': ['إِ'],
  'ئَ': ['أَ'],
  'ئُ': ['أُ'],
  'ؤٌ': ['ءٌ'],
  'ؤً': ['ءًا'],
  'ؤٍ': ['ءٍ'],
  'ؤَ': ['أَ'],
  'ؤُ': ['أُ'],
  'ؤِ': ['إِ'],
  'ءُ': ['أُ'],
  'ءَ': ['أَ'],
  'ءِ': ['إِ'],
  'أٌ': ['ءٌ'],
  'أً': ['ءًا'],
  'أٍ': ['ءٍ'],
  'لاَ': ['لَا'],
  'لآ': ['لَا'],
  'دي': ['دِي'],
};

function getPhoneticCandidates(cleanText: string): string[] {
  const candidates: string[] = [];
  const direct = DIRECT_SYLLABLE_ALIASES[cleanText];
  if (direct) candidates.push(...direct);

  // Convert trailing alif maqsura after fatha to madd alif (e.g., تَى -> تَا, يَى -> يَا)
  if (/[\u0621-\u064A]َى$/.test(cleanText)) {
    candidates.push(cleanText.slice(0, -1) + 'ا');
  }
  // Normalize madd yaa/waw with trailing sukoon (e.g., دِيْ -> دِي, بِيْ -> بِي)
  if (/[\u0621-\u064A]ِيْ$/.test(cleanText) || /[\u0621-\u064A]ُوْ$/.test(cleanText)) {
    candidates.push(cleanText.slice(0, -1));
  }
  return candidates;
}

function findApprovedAudioUrl(rawText: string, cleanText: string, spokenText: string): string | undefined {
  const directMatch =
    approvedAudioLookup.get(rawText.trim()) ||
    approvedAudioLookup.get(cleanText) ||
    approvedAudioLookup.get(spokenText);
  if (directMatch) return directMatch;

  for (const candidate of getPhoneticCandidates(cleanText)) {
    const normCandidate = normalizeLookupKey(candidate);
    const hit = approvedAudioLookup.get(candidate) || approvedAudioLookup.get(normCandidate);
    if (hit) return hit;
  }

  return undefined;
}

/**
 * Plays strictly the audio dedicated to a single syllable (مقطع صوتي واحد)
 * without reading the full word. Resolves local approved audio clips (including
 * phonetic equivalents like ةٌ -> تٌ, ئِ -> إِ, دي -> دِي, تَى -> تَا) and
 * cleanly falls back to single-syllable TTS when no clip is present.
 */
export function speakSyllable(
  syllable: string,
  rate: number = 0.85,
  onEnd?: () => void
): void {
  const cleanSyl = normalizeLookupKey(syllable);
  if (!cleanSyl) {
    if (onEnd) onEnd();
    return;
  }
  const normalizedSyllable = cleanSyl === 'دي' ? 'دِي' : cleanSyl;
  const isMaddSyllable = hasArabicMadd(normalizedSyllable);
  speakArabic(normalizedSyllable, rate, onEnd, isMaddSyllable, { sourceTag: 'syllable' });
}

// Lightweight Celebratory Confetti Burst Canvas
export function triggerCelebrationConfetti(): void {
  if (typeof window === 'undefined') return;
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#10B981', '#F59E0B', '#3B82F6', '#EC4899', '#8B5CF6', '#EF4444'];
  const particles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    rotation: number;
    rotSpeed: number;
    opacity: number;
  }> = [];

  for (let i = 0; i < 70; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height * 0.4 + (Math.random() - 0.5) * 100,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.9) * 14 - 3,
      size: Math.random() * 8 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      opacity: 1,
    });
  }

  let animationFrameId: number;
  let startTime = performance.now();

  function animate(now: number) {
    const elapsed = now - startTime;
    ctx?.clearRect(0, 0, canvas.width, canvas.height);

    let alive = false;
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35; // gravity
      p.rotation += p.rotSpeed;
      p.opacity = Math.max(0, 1 - elapsed / 1800);

      if (p.opacity > 0 && p.y < canvas.height + 50) {
        alive = true;
        ctx?.save();
        ctx?.translate(p.x, p.y);
        ctx?.rotate((p.rotation * Math.PI) / 180);
        ctx!.fillStyle = p.color;
        ctx!.globalAlpha = p.opacity;
        ctx?.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
        ctx?.restore();
      }
    });

    if (alive && elapsed < 2000) {
      animationFrameId = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(animationFrameId);
      canvas.remove();
    }
  }

  animationFrameId = requestAnimationFrame(animate);
}
