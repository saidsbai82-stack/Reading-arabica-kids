/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  X,
  Play,
  Square,
  RotateCcw,
  Check,
  CheckCircle2,
  Pause,
  Download,
  WifiOff,
  Wifi,
  AlertTriangle,
  Search,
  Volume2,
  Sparkles,
  HardDriveDownload,
  RefreshCw,
  Mic,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { refreshOfflineAudioManifest, soundManager, stopActiveAudio } from '../utils/audioSystem';

interface StudioItem {
  order: number;
  id: string;
  text: string;
  spokenText: string;
  meta: string;
  filename: string;
  audioUrl: string | null;
  status: 'missing' | 'generated' | 'approved';
  fileSize: number;
  voiceId: string;
  generatedAt: string | null;
  approvedAt: string | null;
}

interface HealthResponse {
  hasApiKey: boolean;
  connected: boolean;
  scriptTotal: number;
  voiceId: string;
  voiceName: string;
  modelId: string;
  error?: string;
  subscription?: {
    tier: string;
    characterCount: number;
    characterLimit: number;
    remainingCharacters: number;
  };
}

interface VoiceOption {
  voiceId: string;
  name: string;
  category: string;
  labels: Record<string, string>;
  previewUrl: string | null;
}

type RunMode = 'idle' | 'running' | 'paused' | 'paused_offline';
type FilterMode = 'all' | 'missing' | 'generated' | 'approved' | 'errors';

interface ElevenLabsStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PAGE_SIZE = 25;

export const ElevenLabsStudioModal: React.FC<ElevenLabsStudioModalProps> = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(true);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [items, setItems] = useState<StudioItem[]>([]);
  const [total, setTotal] = useState(0);
  const [generatedCount, setGeneratedCount] = useState(0);
  const [approvedCount, setApprovedCount] = useState(0);
  const [remainingCount, setRemainingCount] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);
  const [voiceId, setVoiceId] = useState('');
  const [voiceName, setVoiceName] = useState('');
  const [offlineIntegrated, setOfflineIntegrated] = useState(false);
  const [allCompleteVerifiedOnDisk, setAllCompleteVerifiedOnDisk] = useState(false);

  // Batch Execution State
  const [runMode, setRunMode] = useState<RunMode>('idle');
  const runModeRef = useRef<RunMode>('idle');
  const isLoopActiveRef = useRef(false);
  const [activeGeneratingId, setActiveGeneratingId] = useState<string | null>(null);
  const [itemErrors, setItemErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Voice Picker Drawer
  const [showVoicePicker, setShowVoicePicker] = useState(false);
  const [voices, setVoices] = useState<VoiceOption[]>([]);
  const [loadingVoices, setLoadingVoices] = useState(false);
  const [lockingVoice, setLockingVoice] = useState(false);

  // Audio Preview Playback
  const [playingId, setPlayingId] = useState<string | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const [audioBustMap, setAudioBustMap] = useState<Record<string, number>>({});

  // List Filter & Pagination
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [currentPage, setCurrentPage] = useState(1);

  // ZIP Export & Offline Caching
  const [exportingZip, setExportingZip] = useState(false);
  const [integratingOffline, setIntegratingOffline] = useState(false);
  const [swCacheProgress, setSwCacheProgress] = useState<{ cached: number; total: number } | null>(null);

  const setSyncedRunMode = useCallback((mode: RunMode) => {
    runModeRef.current = mode;
    setRunMode(mode);
  }, []);

  const stopPreviewAudio = useCallback(() => {
    if (previewAudioRef.current) {
      try {
        previewAudioRef.current.pause();
        previewAudioRef.current.currentTime = 0;
      } catch {
        // Ignore cleanup errors
      }
      previewAudioRef.current = null;
    }
    setPlayingId(null);
  }, []);

  const loadStudioData = useCallback(async () => {
    setLoading(true);
    setGlobalError(null);
    try {
      const [healthRes, entriesRes] = await Promise.all([
        fetch('/api/elevenlabs/health?checkQuota=1'),
        fetch('/api/elevenlabs/entries'),
      ]);

      const healthData = (await healthRes.json()) as HealthResponse;
      setHealth(healthData);

      if (!entriesRes.ok) {
        const errBody = (await entriesRes.json().catch(() => ({}))) as { error?: string };
        throw new Error(errBody.error || 'تعذر تحميل قائمة الأصوات من الخادم.');
      }

      const entriesData = (await entriesRes.json()) as {
        total: number;
        generatedCount: number;
        approvedCount: number;
        remainingCount: number;
        progressPercent: number;
        voiceId: string;
        voiceName: string;
        offlineIntegrated: boolean;
        allCompleteVerifiedOnDisk: boolean;
        items: StudioItem[];
      };

      setTotal(entriesData.total);
      setGeneratedCount(entriesData.generatedCount);
      setApprovedCount(entriesData.approvedCount);
      setRemainingCount(entriesData.remainingCount);
      setProgressPercent(entriesData.progressPercent);
      setVoiceId(entriesData.voiceId);
      setVoiceName(entriesData.voiceName);
      setOfflineIntegrated(entriesData.offlineIntegrated);
      setAllCompleteVerifiedOnDisk(entriesData.allCompleteVerifiedOnDisk);
      setItems(entriesData.items);
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'فشل الاتصال بالخادم الخلفي.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      void loadStudioData();
    } else {
      stopPreviewAudio();
      if (runModeRef.current === 'running') {
        setSyncedRunMode('paused');
      }
    }
  }, [isOpen, loadStudioData, setSyncedRunMode, stopPreviewAudio]);

  // Listen to browser online/offline events for automatic resume after connection drop
  useEffect(() => {
    if (!isOpen) return;

    const handleOffline = () => {
      if (runModeRef.current === 'running') {
        setSyncedRunMode('paused_offline');
        setStatusBanner('انقطع الاتصال بالإنترنت — تم حفظ جميع الملفات السابقة، وسيُستكمل التوليد تلقائياً فور عودة الشبكة.');
      }
    };

    const handleOnline = () => {
      if (runModeRef.current === 'paused_offline' && !isLoopActiveRef.current) {
        setStatusBanner('عاد الاتصال بالإنترنت — جارٍ استكمال التوليد تلقائياً...');
        setSyncedRunMode('running');
      }
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, [isOpen, setSyncedRunMode]);

  // Listen to Service Worker cache progress messages
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;

    const handleSwMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; cachedCount?: number; totalCount?: number } | undefined;
      if (!data) return;
      if (data.type === 'CACHE_AUDIO_PROGRESS' || data.type === 'CACHE_AUDIO_DONE') {
        setSwCacheProgress({
          cached: Number(data.cachedCount || 0),
          total: Number(data.totalCount || 0),
        });
        if (data.type === 'CACHE_AUDIO_DONE') {
          setStatusBanner(`تم دمج وتخزين ${data.cachedCount || 0} ملف صوتي محلياً للعمل دون إنترنت!`);
          soundManager.playSuccess();
        }
      }
    };

    navigator.serviceWorker.addEventListener('message', handleSwMessage);
    return () => navigator.serviceWorker.removeEventListener('message', handleSwMessage);
  }, []);

  const itemsRef = useRef<StudioItem[]>(items);
  itemsRef.current = items;

  const generateSingleInternal = useCallback(
    async (
      id: string,
      forceRegenerate: boolean
    ): Promise<{ ok: true } | { ok: false; networkError: boolean; fatal: boolean; message: string }> => {
      try {
        const res = await fetch('/api/elevenlabs/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, forceRegenerate }),
        });

        const data = (await res.json().catch(() => ({}))) as {
          error?: string;
          code?: string;
          item?: StudioItem;
          stats?: {
            total: number;
            generatedCount: number;
            approvedCount: number;
            remainingCount: number;
            progressPercent: number;
          };
        };

        if (!res.ok) {
          const msg = data.error || `خطأ من الخادم (${res.status})`;
          const isNetworkStatus = res.status === 502 || res.status === 503 || res.status === 504;
          const isFatalAuthOrQuota =
            res.status === 401 ||
            res.status === 403 ||
            res.status === 429 ||
            data.code === 'missing_api_key' ||
            data.code === 'invalid_api_key';
          return {
            ok: false,
            networkError: isNetworkStatus && !navigator.onLine,
            fatal: isFatalAuthOrQuota,
            message: msg,
          };
        }

        if (data.item) {
          setItems((prev) => prev.map((it) => (it.id === id ? data.item! : it)));
          setAudioBustMap((prev) => ({ ...prev, [id]: Date.now() }));
        }
        if (data.stats) {
          setTotal(data.stats.total);
          setGeneratedCount(data.stats.generatedCount);
          setApprovedCount(data.stats.approvedCount);
          setRemainingCount(data.stats.remainingCount);
          setProgressPercent(data.stats.progressPercent);
          setAllCompleteVerifiedOnDisk(data.stats.total > 0 && data.stats.generatedCount === data.stats.total);
        }
        setItemErrors((prev) => {
          if (!prev[id]) return prev;
          const copy = { ...prev };
          delete copy[id];
          return copy;
        });

        return { ok: true };
      } catch {
        return {
          ok: false,
          networkError: true,
          fatal: false,
          message: 'انقطع الاتصال بالشبكة أثناء إرسال الطلب.',
        };
      }
    },
    []
  );

  // Batch Loop Effect: triggers whenever runMode transitions to 'running'
  useEffect(() => {
    if (runMode !== 'running' || isLoopActiveRef.current) return;

    const runQueue = async () => {
      isLoopActiveRef.current = true;
      setGlobalError(null);

      try {
        while (runModeRef.current === 'running') {
          if (typeof navigator !== 'undefined' && !navigator.onLine) {
            setSyncedRunMode('paused_offline');
            setStatusBanner('انقطع الاتصال بالإنترنت — سيُستكمل التوليد تلقائياً عند عودة الشبكة.');
            break;
          }

          // Always pick next missing item; never regenerate existing valid files
          const nextItem = itemsRef.current.find((item) => item.status === 'missing');
          if (!nextItem) {
            setSyncedRunMode('idle');
            setActiveGeneratingId(null);
            soundManager.playSuccess();
            setStatusBanner('اكتمل فحص وتوليد جميع الأصوات المتبقية على القرص بنجاح!');
            await loadStudioData();
            break;
          }

          setActiveGeneratingId(nextItem.id);
          const result = await generateSingleInternal(nextItem.id, false);

          if (!result.ok) {
            if (result.networkError || (typeof navigator !== 'undefined' && !navigator.onLine)) {
              setSyncedRunMode('paused_offline');
              setStatusBanner('انقطع الاتصال بالإنترنت — تم حفظ كل الملفات المنجزة وسيُستكمل التوليد تلقائياً عند عودة الشبكة.');
              break;
            }

            setItemErrors((prev) => ({ ...prev, [nextItem.id]: result.message }));

            if (result.fatal) {
              setGlobalError(result.message);
              setSyncedRunMode('paused');
              break;
            }

            // Single transient server error: retry once after brief delay, then pause if still failing
            await new Promise((r) => setTimeout(r, 1200));
            if (runModeRef.current !== 'running') break;

            const retryResult = await generateSingleInternal(nextItem.id, false);
            if (!retryResult.ok) {
              if (retryResult.networkError) {
                setSyncedRunMode('paused_offline');
                setStatusBanner('انقطع الاتصال بالإنترنت — سيُستكمل التوليد تلقائياً عند عودة الشبكة.');
              } else {
                setItemErrors((prev) => ({ ...prev, [nextItem.id]: retryResult.message }));
                setGlobalError(`توقف التوليد مؤقتاً عند العنصر [${nextItem.id}]: ${retryResult.message}`);
                setSyncedRunMode('paused');
              }
              break;
            }
          }

          // Polite pacing between API calls on mobile
          await new Promise((r) => setTimeout(r, 120));
        }
      } finally {
        isLoopActiveRef.current = false;
        setActiveGeneratingId(null);
      }
    };

    void runQueue();
  }, [runMode, generateSingleInternal, loadStudioData, setSyncedRunMode]);

  // Periodic connectivity check while in 'paused_offline' in case browser misses 'online' event on mobile
  useEffect(() => {
    if (runMode !== 'paused_offline') return;

    const timer = setInterval(async () => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) return;
      try {
        const res = await fetch('/api/elevenlabs/health');
        if (res.ok && runModeRef.current === 'paused_offline') {
          setStatusBanner('عاد الاتصال — جارٍ استكمال توليد الأصوات تلقائياً...');
          setSyncedRunMode('running');
        }
      } catch {
        // Still offline
      }
    }, 5000);

    return () => clearInterval(timer);
  }, [runMode, setSyncedRunMode]);

  const handleStartOrResumeAll = () => {
    soundManager.playClick();
    setGlobalError(null);
    setStatusBanner(null);
    setSyncedRunMode('running');
  };

  const handlePause = () => {
    soundManager.playClick();
    setSyncedRunMode('paused');
    setStatusBanner('تم إيقاف التوليد مؤقتاً. جميع الأصوات المولّدة محفوظة بأمان على القرص.');
  };

  const handleSingleRegenerate = async (item: StudioItem) => {
    if (runMode === 'running') return;
    soundManager.playClick();
    setGlobalError(null);
    setActiveGeneratingId(item.id);
    const force = item.status !== 'missing';
    const result = await generateSingleInternal(item.id, force);
    setActiveGeneratingId(null);
    if (!result.ok) {
      setItemErrors((prev) => ({ ...prev, [item.id]: result.message }));
      setGlobalError(result.message);
    } else {
      soundManager.playSuccess();
    }
  };

  const handlePlayPreview = (item: StudioItem) => {
    if (!item.audioUrl) return;
    stopActiveAudio();
    if (playingId === item.id) {
      stopPreviewAudio();
      return;
    }

    stopPreviewAudio();
    const bust = encodeURIComponent(
      String(audioBustMap[item.id] || item.generatedAt || Date.now())
    );
    const audio = new Audio(`${item.audioUrl}?v=${bust}`);
    previewAudioRef.current = audio;
    setPlayingId(item.id);

    audio.onended = () => {
      if (previewAudioRef.current === audio) {
        previewAudioRef.current = null;
        setPlayingId(null);
      }
    };
    audio.onerror = () => {
      if (previewAudioRef.current === audio) {
        previewAudioRef.current = null;
        setPlayingId(null);
      }
      setItemErrors((prev) => ({ ...prev, [item.id]: 'تعذر تشغيل الملف الصوتي من الخادم.' }));
    };

    audio.play().catch(() => {
      setPlayingId(null);
    });
  };

  const handleToggleApprove = async (item: StudioItem) => {
    if (item.status === 'missing') return;
    soundManager.playClick();
    const nextApproved = item.status !== 'approved';
    try {
      const res = await fetch('/api/elevenlabs/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id, approved: nextApproved }),
      });
      const data = (await res.json()) as {
        error?: string;
        stats?: {
          total: number;
          generatedCount: number;
          approvedCount: number;
          remainingCount: number;
          progressPercent: number;
        };
      };
      if (!res.ok) throw new Error(data.error || 'فشل تحديث حالة الاعتماد.');

      setItems((prev) =>
        prev.map((it) =>
          it.id === item.id
            ? {
                ...it,
                status: nextApproved ? 'approved' : 'generated',
                approvedAt: nextApproved ? new Date().toISOString() : null,
              }
            : it
        )
      );
      if (data.stats) {
        setApprovedCount(data.stats.approvedCount);
      }
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'فشل اعتماد الصوت.');
    }
  };

  const handleApproveCurrentPage = async (pageItems: StudioItem[]) => {
    const generatedIds = pageItems.filter((i) => i.status === 'generated').map((i) => i.id);
    if (generatedIds.length === 0) return;

    soundManager.playClick();
    try {
      const res = await fetch('/api/elevenlabs/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: generatedIds, approved: true }),
      });
      const data = (await res.json()) as {
        error?: string;
        stats?: { approvedCount: number };
      };
      if (!res.ok) throw new Error(data.error || 'فشل اعتماد العناصر.');

      const idSet = new Set(generatedIds);
      const nowIso = new Date().toISOString();
      setItems((prev) =>
        prev.map((it) => (idSet.has(it.id) ? { ...it, status: 'approved', approvedAt: nowIso } : it))
      );
      if (data.stats) {
        setApprovedCount(data.stats.approvedCount);
      }
      soundManager.playSuccess();
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'فشل اعتماد الأصوات.');
    }
  };

  const handleLoadVoices = async () => {
    soundManager.playClick();
    setShowVoicePicker((prev) => !prev);
    if (voices.length > 0) return;

    setLoadingVoices(true);
    try {
      const res = await fetch('/api/elevenlabs/voices');
      const data = (await res.json()) as { voices?: VoiceOption[]; error?: string };
      if (!res.ok) throw new Error(data.error || 'فشل جلب قائمة الأصوات من ElevenLabs.');
      setVoices(data.voices || []);
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'تعذر تحميل أصوات ElevenLabs.');
    } finally {
      setLoadingVoices(false);
    }
  };

  const handleLockVoice = async (v: VoiceOption) => {
    if (runMode === 'running') return;
    soundManager.playClick();
    setLockingVoice(true);
    try {
      const res = await fetch('/api/elevenlabs/lock-voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ voiceId: v.voiceId, voiceName: v.name }),
      });
      const data = (await res.json()) as { voiceId?: string; voiceName?: string; error?: string };
      if (!res.ok) throw new Error(data.error || 'فشل تثبيت الصوت.');
      setVoiceId(data.voiceId || v.voiceId);
      setVoiceName(data.voiceName || v.name);
      setShowVoicePicker(false);
      setStatusBanner(`تم تثبيت الصوت العربي الفصيح الموحّد: ${v.name}`);
      soundManager.playSuccess();
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'تعذر تثبيت الصوت.');
    } finally {
      setLockingVoice(false);
    }
  };

  const handleExportZip = async (scope: 'all' | 'approved') => {
    soundManager.playClick();
    setExportingZip(true);
    setGlobalError(null);
    try {
      const res = await fetch(`/api/elevenlabs/export-zip?scope=${scope}`);
      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || 'فشل تصدير ملف ZIP.');
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = scope === 'approved' ? 'baraem_approved_sounds.zip' : 'baraem_all_elevenlabs_sounds.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      soundManager.playSuccess();
      setStatusBanner('تم تجهيز وتحميل أرشيف ZIP بنجاح مع الحفاظ على الأسماء التقنية وملف manifest.json.');
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'تعذر تصدير ملف ZIP.');
    } finally {
      setExportingZip(false);
    }
  };

  const handleIntegrateOffline = async () => {
    soundManager.playClick();
    setIntegratingOffline(true);
    setGlobalError(null);
    setSwCacheProgress(null);
    try {
      const res = await fetch('/api/elevenlabs/integrate-offline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: true, approveAllGenerated: true }),
      });
      const data = (await res.json()) as {
        error?: string;
        offlineIntegrated?: boolean;
        approvedCount?: number;
        approvedAudioUrls?: string[];
      };

      if (!res.ok) throw new Error(data.error || 'فشل تفعيل الدمج دون إنترنت.');

      setOfflineIntegrated(Boolean(data.offlineIntegrated));
      await loadStudioData();
      await refreshOfflineAudioManifest();

      const urls = data.approvedAudioUrls || [];
      if (urls.length === 0) {
        setStatusBanner('تم تفعيل الدمج، ولكن لا توجد ملفات مولّدة بعد لتخزينها محلياً.');
        return;
      }

      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.register('/sw.js');
        const readyReg = await navigator.serviceWorker.ready;
        const targetWorker = readyReg.active || reg.active || reg.installing || reg.waiting;
        if (targetWorker) {
          setSwCacheProgress({ cached: 0, total: urls.length });
          targetWorker.postMessage({ type: 'CACHE_AUDIO_URLS', urls });
        }
      }

      soundManager.playSuccess();
      setStatusBanner(`تم دمج ${urls.length} صوتاً معتمداً داخل تطبيق براعم للعمل دون إنترنت!`);
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'فشل الدمج للعمل دون إنترنت.');
    } finally {
      setIntegratingOffline(false);
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (filterMode === 'missing' && item.status !== 'missing') return false;
      if (filterMode === 'generated' && item.status !== 'generated') return false;
      if (filterMode === 'approved' && item.status !== 'approved') return false;
      if (filterMode === 'errors' && !itemErrors[item.id]) return false;

      if (!q) return true;
      return (
        item.text.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        String(item.order).padStart(4, '0').includes(q)
      );
    });
  }, [items, filterMode, searchQuery, itemErrors]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredItems.slice(start, start + PAGE_SIZE);
  }, [filteredItems, safePage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filterMode, searchQuery]);

  if (!isOpen) return null;

  const missingApiKey = health && !health.hasApiKey;
  const errorCount = Object.keys(itemErrors).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-amber-50 border-2 border-amber-400 rounded-3xl w-full max-w-3xl max-h-[94vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-l from-emerald-800 via-teal-800 to-emerald-950 text-white p-3.5 sm:p-4 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 bg-white/15 rounded-2xl shrink-0">
              <Mic className="w-5 h-5 text-emerald-200" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg font-black truncate">
                استوديو توليد الأصوات العربية (ElevenLabs)
              </h2>
              <p className="text-[11px] text-emerald-100/90 truncate">
                المصدر: all_reading_sounds_script.txt • الصوت الموحد: {voiceName || 'ثابت'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-black/25 hover:bg-black/40 transition cursor-pointer shrink-0"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3">
          {/* Missing API Key Server Instruction Banner */}
          {missingApiKey && (
            <div className="bg-amber-100 border-2 border-amber-400 rounded-2xl p-3.5 text-amber-950 space-y-1.5">
              <div className="flex items-center gap-2 font-black text-sm">
                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
                <span>مفتاح ELEVENLABS_API_KEY غير مضبوط في Secrets على الخادم</span>
              </div>
              <p className="text-xs leading-relaxed text-amber-900">
                لحماية مفتاحك من الظهور في الواجهة الأمامية، أضف{' '}
                <code className="bg-white/80 px-1.5 py-0.5 rounded font-mono text-[11px]">ELEVENLABS_API_KEY</code>{' '}
                داخل إعدادات الأسرار (<strong>Settings &gt; Secrets</strong>) في المنصة ثم أعد تحميل الاستوديو.
              </p>
            </div>
          )}

          {/* Connection & Fixed Voice Bar */}
          <div className="bg-white rounded-2xl border border-amber-200 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {health?.connected ? (
                <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-900 font-bold px-2.5 py-1 rounded-xl">
                  <Wifi className="w-3.5 h-3.5" />
                  متصل بـ ElevenLabs
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 bg-rose-100 text-rose-900 font-bold px-2.5 py-1 rounded-xl">
                  <WifiOff className="w-3.5 h-3.5" />
                  {health?.hasApiKey ? 'تعذر التحقق من الاتصال' : 'بانتظار المفتاح في Secrets'}
                </span>
              )}

              {health?.subscription && (
                <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-900 font-bold px-2.5 py-1 rounded-xl border border-blue-200">
                  الرصيد المتبقي: {health.subscription.remainingCharacters.toLocaleString('en-US')} حرف
                </span>
              )}

              {offlineIntegrated && (
                <span className="inline-flex items-center gap-1 bg-teal-100 text-teal-900 font-bold px-2.5 py-1 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  مدمج دون إنترنت
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleLoadVoices}
                disabled={!health?.hasApiKey || runMode === 'running'}
                className="text-xs font-bold bg-amber-100 hover:bg-amber-200 disabled:opacity-50 text-amber-950 px-3 py-1.5 rounded-xl border border-amber-300 transition cursor-pointer"
              >
                {showVoicePicker ? 'إخفاء الأصوات' : 'تثبيت الصوت الموحّد'}
              </button>
              <button
                onClick={() => void loadStudioData()}
                disabled={loading || runMode === 'running'}
                className="p-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-xl border border-slate-200 cursor-pointer"
                title="تحديث الحالة الفعلية من القرص"
              >
                <RefreshCw className={`w-4 h-4 text-slate-700 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Optional Single Voice Picker */}
          {showVoicePicker && (
            <div className="bg-white rounded-2xl border-2 border-teal-200 p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-teal-950">
                  اختر صوتاً عربياً فصيحاً واحداً لتثبيته في جميع المقاطع الـ {total || 1075}:
                </span>
                <span className="text-[11px] font-mono text-slate-500">{voiceId}</span>
              </div>
              {loadingVoices ? (
                <div className="text-xs text-slate-500 py-2">جارٍ جلب الأصوات المتاحة في حسابك...</div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-44 overflow-y-auto">
                  {voices.map((v) => {
                    const isSelected = v.voiceId === voiceId;
                    return (
                      <div
                        key={v.voiceId}
                        className={`flex items-center justify-between gap-2 p-2 rounded-xl border text-xs ${
                          isSelected ? 'bg-teal-50 border-teal-400' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 truncate">{v.name}</div>
                          <div className="text-[10px] text-slate-500 truncate">
                            {Object.values(v.labels).slice(0, 3).join(' • ') || v.category}
                          </div>
                        </div>
                        <button
                          onClick={() => void handleLockVoice(v)}
                          disabled={lockingVoice || isSelected}
                          className={`px-2.5 py-1 rounded-lg font-bold shrink-0 cursor-pointer ${
                            isSelected
                              ? 'bg-teal-600 text-white'
                              : 'bg-white hover:bg-teal-100 text-teal-900 border border-teal-300'
                          }`}
                        >
                          {isSelected ? 'مُثبّت ✓' : 'تثبيت'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Real Disk Progress Counters & Progress Bar */}
          <div className="bg-white rounded-2xl border-2 border-emerald-200 p-3.5 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="bg-slate-50 rounded-xl p-2 border border-slate-200">
                <div className="text-[11px] text-slate-500 font-bold">الإجمالي الأصلي</div>
                <div className="text-lg font-black text-slate-900">{total}</div>
              </div>
              <div className="bg-emerald-50 rounded-xl p-2 border border-emerald-200">
                <div className="text-[11px] text-emerald-700 font-bold">المنجزة على القرص</div>
                <div className="text-lg font-black text-emerald-900">{generatedCount}</div>
              </div>
              <div className="bg-amber-50 rounded-xl p-2 border border-amber-200">
                <div className="text-[11px] text-amber-800 font-bold">المتبقية</div>
                <div className="text-lg font-black text-amber-950">{remainingCount}</div>
              </div>
              <div className="bg-blue-50 rounded-xl p-2 border border-blue-200">
                <div className="text-[11px] text-blue-700 font-bold">المعتمدة</div>
                <div className="text-lg font-black text-blue-900">{approvedCount}</div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="text-slate-700">
                  {allCompleteVerifiedOnDisk
                    ? 'تم التحقق: جميع الملفات الـ 1075 موجودة على القرص'
                    : activeGeneratingId
                      ? `جارٍ توليد وحفظ المقطع [${activeGeneratingId}]...`
                      : runMode === 'paused_offline'
                        ? 'بانتظار عودة الإنترنت للاستكمال التلقائي...'
                        : 'نسبة الإنجاز الفعلي'}
                </span>
                <span className="text-emerald-800">{progressPercent}%</span>
              </div>
              <div className="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    allCompleteVerifiedOnDisk ? 'bg-emerald-600' : 'bg-gradient-to-l from-emerald-500 to-teal-600'
                  }`}
                  style={{ width: `${Math.min(100, progressPercent)}%` }}
                />
              </div>
            </div>

            {/* Primary Mobile Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {runMode === 'running' ? (
                <button
                  onClick={handlePause}
                  className="w-full py-2.5 px-4 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
                >
                  <Pause className="w-4 h-4" />
                  <span>إيقاف مؤقت للتوليد</span>
                </button>
              ) : (
                <button
                  onClick={handleStartOrResumeAll}
                  disabled={loading || remainingCount === 0 || !health?.hasApiKey}
                  className="w-full py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:text-slate-500 text-white font-black text-sm flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {runMode === 'paused' || runMode === 'paused_offline'
                      ? `استكمال التوليد (${remainingCount} متبقٍ)`
                      : remainingCount === 0 && total > 0
                        ? 'اكتملت جميع الأصوات الـ 1075 ✓'
                        : `توليد جميع الأصوات (${remainingCount > 0 ? remainingCount : total})`}
                  </span>
                </button>
              )}

              <button
                onClick={() => void handleExportZip('all')}
                disabled={exportingZip || generatedCount === 0}
                className="w-full py-2.5 px-4 rounded-2xl bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 text-white font-black text-sm flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>
                  {exportingZip ? 'جارٍ ضغط ملفات ZIP...' : `تصدير جميع الأصوات ZIP (${generatedCount})`}
                </span>
              </button>
            </div>

            {/* Offline Integration & Approved ZIP Secondary Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => void handleIntegrateOffline()}
                disabled={integratingOffline || generatedCount === 0}
                className="w-full py-2 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <HardDriveDownload className="w-4 h-4" />
                <span>
                  {integratingOffline
                    ? 'جارٍ اعتماد ودمج الأصوات...'
                    : 'اعتماد ودمج الأصوات للعمل دون إنترنت'}
                </span>
              </button>

              <button
                onClick={() => void handleExportZip('approved')}
                disabled={exportingZip || approvedCount === 0}
                className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-50 text-slate-800 border border-slate-300 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Download className="w-4 h-4 text-blue-700" />
                <span>تصدير المعتمدة فقط ZIP ({approvedCount})</span>
              </button>
            </div>

            {swCacheProgress && (
              <div className="text-xs font-bold text-teal-900 bg-teal-50 border border-teal-200 rounded-xl px-3 py-2">
                تخزين المتصفح دون إنترنت: {swCacheProgress.cached} / {swCacheProgress.total} ملفاً
              </div>
            )}
          </div>

          {/* Alerts */}
          {globalError && (
            <div className="bg-rose-100 border border-rose-300 text-rose-950 rounded-2xl p-3 text-xs font-bold flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
              <span className="flex-1">{globalError}</span>
            </div>
          )}

          {statusBanner && (
            <div className="bg-emerald-100 border border-emerald-300 text-emerald-950 rounded-2xl p-3 text-xs font-bold flex items-start gap-2">
              <Volume2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span className="flex-1">{statusBanner}</span>
            </div>
          )}

          {/* Search & Filter Toolbar */}
          <div className="bg-white rounded-2xl border border-amber-200 p-3 space-y-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث بالكلمة، أو المعرف التقني (مثال: dal-w1)، أو الرقم (0001)..."
                className="w-full pr-9 pl-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { key: 'all' as FilterMode, label: `الكل (${total})` },
                  { key: 'missing' as FilterMode, label: `المتبقية (${remainingCount})` },
                  { key: 'generated' as FilterMode, label: `المولّدة (${Math.max(0, generatedCount - approvedCount)})` },
                  { key: 'approved' as FilterMode, label: `المعتمدة (${approvedCount})` },
                  ...(errorCount > 0 ? [{ key: 'errors' as FilterMode, label: `أخطاء (${errorCount})` }] : []),
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setFilterMode(tab.key)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-black transition cursor-pointer ${
                      filterMode === tab.key
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {pageItems.some((i) => i.status === 'generated') && (
                <button
                  onClick={() => void handleApproveCurrentPage(pageItems)}
                  className="text-[11px] font-black bg-blue-100 hover:bg-blue-200 text-blue-900 px-2.5 py-1 rounded-xl cursor-pointer"
                >
                  اعتماد المولّد في هذه الصفحة ✓
                </button>
              )}
            </div>
          </div>

          {/* Items List (Paginated for Phone Speed) */}
          <div className="space-y-2">
            {loading && items.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 text-center text-xs text-slate-500 border border-amber-200">
                جارٍ فحص قائمة الـ 1075 صوتاً والتحقق من الملفات المحفوظة على القرص...
              </div>
            ) : pageItems.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 text-center text-xs text-slate-500 border border-amber-200">
                لا توجد مقاطع مطابقة للبحث أو التصفية الحالية.
              </div>
            ) : (
              pageItems.map((item) => {
                const isActive = activeGeneratingId === item.id;
                const isPlaying = playingId === item.id;
                const itemErr = itemErrors[item.id];
                const sizeKb = item.fileSize > 0 ? `${(item.fileSize / 1024).toFixed(1)} KB` : null;

                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-2xl border p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition ${
                      isActive
                        ? 'border-emerald-500 ring-2 ring-emerald-200'
                        : itemErr
                          ? 'border-rose-300 bg-rose-50/40'
                          : item.status === 'approved'
                            ? 'border-teal-300'
                            : 'border-amber-200'
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                          #{String(item.order).padStart(4, '0')}
                        </span>
                        <span className="text-lg font-black text-slate-900">{item.text}</span>
                        <span className="text-[11px] font-mono bg-amber-50 text-amber-900 px-2 py-0.5 rounded border border-amber-200">
                          {item.filename}
                        </span>
                        {item.spokenText !== item.text && (
                          <span className="text-[11px] text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                            نطق التضعيف: {item.spokenText}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="text-slate-500">{item.meta}</span>
                        {item.status === 'approved' && (
                          <span className="text-teal-800 bg-teal-100 font-bold px-2 py-0.5 rounded-lg">
                            معتمد ✓
                          </span>
                        )}
                        {item.status === 'generated' && (
                          <span className="text-emerald-800 bg-emerald-100 font-bold px-2 py-0.5 rounded-lg">
                            مولّد ومحفوظ
                          </span>
                        )}
                        {item.status === 'missing' && (
                          <span className="text-slate-500 bg-slate-100 font-bold px-2 py-0.5 rounded-lg">
                            لم يُولّد بعد
                          </span>
                        )}
                        {sizeKb && <span className="text-slate-400 font-mono">{sizeKb}</span>}
                      </div>

                      {itemErr && (
                        <div className="text-[11px] font-bold text-rose-700">{itemErr}</div>
                      )}
                    </div>

                    {/* Item Controls */}
                    <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                      {item.audioUrl && (
                        <button
                          onClick={() => handlePlayPreview(item)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition ${
                            isPlaying
                              ? 'bg-rose-600 text-white'
                              : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-950'
                          }`}
                        >
                          {isPlaying ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                          <span>{isPlaying ? 'إيقاف' : 'استماع'}</span>
                        </button>
                      )}

                      {item.status !== 'missing' && (
                        <button
                          onClick={() => void handleToggleApprove(item)}
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition ${
                            item.status === 'approved'
                              ? 'bg-teal-600 text-white'
                              : 'bg-blue-100 hover:bg-blue-200 text-blue-900'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{item.status === 'approved' ? 'معتمد' : 'اعتماد'}</span>
                        </button>
                      )}

                      <button
                        onClick={() => void handleSingleRegenerate(item)}
                        disabled={runMode === 'running' || isActive || !health?.hasApiKey}
                        className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-amber-100 hover:bg-amber-200 disabled:opacity-50 text-amber-950 flex items-center gap-1 cursor-pointer transition"
                        title={item.status === 'missing' ? 'توليد هذا الصوت' : 'إعادة توليد هذا الصوت'}
                      >
                        <RotateCcw className={`w-3.5 h-3.5 ${isActive ? 'animate-spin' : ''}`} />
                        <span>{item.status === 'missing' ? 'توليد' : 'إعادة'}</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between bg-white rounded-2xl border border-amber-200 p-2.5 text-xs">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage <= 1}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 font-bold cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
                <span>السابق</span>
              </button>
              <span className="font-black text-slate-700">
                صفحة {safePage} من {totalPages} ({filteredItems.length} مقطع)
              </span>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage >= totalPages}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 font-bold cursor-pointer"
              >
                <span>التالي</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
