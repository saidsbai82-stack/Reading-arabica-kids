import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';
import { createServer as createViteServer } from 'vite';

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const SCRIPT_PATH = path.resolve(PUBLIC_DIR, 'all_reading_sounds_script.txt');
const AUDIO_DIR = path.resolve(PUBLIC_DIR, 'assets', 'audio', 'elevenlabs');
const MANIFEST_PATH = path.resolve(AUDIO_DIR, 'manifest.json');

const DEFAULT_FIXED_VOICE_ID = process.env.ELEVENLABS_VOICE_ID?.trim() || 'EXAVITQu4vr4xnSDxMaL';
const DEFAULT_FIXED_VOICE_NAME = process.env.ELEVENLABS_VOICE_ID?.trim() ? 'الصوت المحدد' : 'Sarah (صوت فصيح ثابت)';
const ELEVENLABS_MODEL_ID = 'eleven_multilingual_v2';
const MIN_VALID_AUDIO_BYTES = 512;

export interface ScriptEntry {
  order: number;
  id: string;
  text: string;
  meta: string;
}

export interface ManifestEntryRecord {
  id: string;
  text: string;
  spokenText: string;
  filename: string;
  status: 'generated' | 'approved';
  voiceId: string;
  voiceName: string;
  modelId: string;
  fileSize: number;
  generatedAt: string;
  approvedAt?: string;
}

export interface AudioManifestFile {
  version: number;
  sourceScript: string;
  totalExpected: number;
  voiceId: string;
  voiceName: string;
  modelId: string;
  offlineIntegrated: boolean;
  updatedAt: string;
  entries: Record<string, ManifestEntryRecord>;
}

function ensureAudioDir(): void {
  if (!fs.existsSync(AUDIO_DIR)) {
    fs.mkdirSync(AUDIO_DIR, { recursive: true });
  }
}

function parseAllReadingSoundsScript(): ScriptEntry[] {
  if (!fs.existsSync(SCRIPT_PATH)) {
    throw new Error('ملف all_reading_sounds_script.txt غير موجود في مجلد public.');
  }

  const raw = fs.readFileSync(SCRIPT_PATH, 'utf8');
  const lines = raw.split(/\r?\n/);
  const entries: ScriptEntry[] = [];
  const seenIds = new Set<string>();
  const lineRegex = /^(\d{4})\s*\|\s*(.+?)\s*\|\s*\[([^\]]+)\]\s*\|\s*(.*)$/;

  for (const line of lines) {
    const match = line.match(lineRegex);
    if (match) {
      const order = Number(match[1]);
      const text = match[2].trim();
      const id = match[3].trim();
      const meta = match[4].trim();
      if (id && text && !seenIds.has(id)) {
        seenIds.add(id);
        entries.push({ order, id, text, meta });
      }
    }
  }

  return entries;
}

function expandShaddahForReading(text: string): string {
  if (!text || (!text.includes('ّ') && !text.includes('\u0651'))) {
    return text;
  }
  const shaddahRegex = /([\u0621-\u064A\u0671-\u06D3])(?:([ًٌٍَُِْٰ])?\u0651([ًٌٍَُِْٰ])?|\u0651([ًٌٍَُِْٰ])?)/g;
  return text.replace(shaddahRegex, (_match, letter: string, vBefore?: string, vAfter?: string, vSingle?: string) => {
    const vowel = vAfter || vBefore || vSingle || 'َ';
    return `${letter}ْ${letter}${vowel}`;
  });
}

function prepareArabicTextForElevenLabs(rawText: string): string {
  const cleanText = rawText
    .normalize('NFC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[،,.;:؟!]/g, '')
    .replace(/([ًٌٍَُِّْ])\1+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleanText) return '';
  let spoken = cleanText === 'ديدي' ? 'دِيدِي' : cleanText;
  spoken = expandShaddahForReading(spoken);
  return spoken;
}

function isValidTechnicalId(id: string): boolean {
  return /^[a-zA-Z0-9_-]{1,100}$/.test(id);
}

function resolveSafeAudioPath(id: string): string | null {
  if (!isValidTechnicalId(id)) return null;
  const targetPath = path.resolve(AUDIO_DIR, `${id}.mp3`);
  if (!targetPath.startsWith(AUDIO_DIR + path.sep)) {
    return null;
  }
  return targetPath;
}

function getValidFileSize(filePath: string): number {
  try {
    if (!fs.existsSync(filePath)) return 0;
    const stat = fs.statSync(filePath);
    if (!stat.isFile() || stat.size < MIN_VALID_AUDIO_BYTES) return 0;
    return stat.size;
  } catch {
    return 0;
  }
}

function readManifest(totalExpected: number): AudioManifestFile {
  ensureAudioDir();
  const fallback: AudioManifestFile = {
    version: 1,
    sourceScript: 'all_reading_sounds_script.txt',
    totalExpected,
    voiceId: DEFAULT_FIXED_VOICE_ID,
    voiceName: DEFAULT_FIXED_VOICE_NAME,
    modelId: ELEVENLABS_MODEL_ID,
    offlineIntegrated: false,
    updatedAt: new Date().toISOString(),
    entries: {},
  };

  if (!fs.existsSync(MANIFEST_PATH)) {
    return fallback;
  }

  try {
    const raw = fs.readFileSync(MANIFEST_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AudioManifestFile>;
    return {
      version: 1,
      sourceScript: 'all_reading_sounds_script.txt',
      totalExpected,
      voiceId: typeof parsed.voiceId === 'string' && parsed.voiceId ? parsed.voiceId : DEFAULT_FIXED_VOICE_ID,
      voiceName: typeof parsed.voiceName === 'string' && parsed.voiceName ? parsed.voiceName : DEFAULT_FIXED_VOICE_NAME,
      modelId: ELEVENLABS_MODEL_ID,
      offlineIntegrated: Boolean(parsed.offlineIntegrated),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      entries: parsed.entries && typeof parsed.entries === 'object' ? parsed.entries : {},
    };
  } catch {
    return fallback;
  }
}

function writeManifestAtomic(manifest: AudioManifestFile): void {
  ensureAudioDir();
  manifest.updatedAt = new Date().toISOString();
  const tmpPath = `${MANIFEST_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(manifest, null, 2), 'utf8');
  fs.renameSync(tmpPath, MANIFEST_PATH);
}

function buildEntriesView(scriptEntries: ScriptEntry[], manifest: AudioManifestFile) {
  let generatedCount = 0;
  let approvedCount = 0;
  let manifestDirty = false;

  const items = scriptEntries.map((entry) => {
    const filePath = resolveSafeAudioPath(entry.id);
    const actualSize = filePath ? getValidFileSize(filePath) : 0;
    const record = manifest.entries[entry.id];
    const spokenText = prepareArabicTextForElevenLabs(entry.text);

    let status: 'missing' | 'generated' | 'approved' = 'missing';

    if (actualSize > 0) {
      if (record && record.status === 'approved') {
        status = 'approved';
        approvedCount++;
      } else {
        status = 'generated';
      }
      generatedCount++;

      // Sync orphan disk file into manifest if missing from manifest.json
      if (!record) {
        manifest.entries[entry.id] = {
          id: entry.id,
          text: entry.text,
          spokenText,
          filename: `${entry.id}.mp3`,
          status: 'generated',
          voiceId: manifest.voiceId,
          voiceName: manifest.voiceName,
          modelId: ELEVENLABS_MODEL_ID,
          fileSize: actualSize,
          generatedAt: new Date().toISOString(),
        };
        manifestDirty = true;
      } else if (record.fileSize !== actualSize) {
        record.fileSize = actualSize;
        manifestDirty = true;
      }
    } else if (record) {
      // File missing on disk -> clean stale manifest record
      delete manifest.entries[entry.id];
      manifestDirty = true;
    }

    return {
      order: entry.order,
      id: entry.id,
      text: entry.text,
      spokenText,
      meta: entry.meta,
      filename: `${entry.id}.mp3`,
      audioUrl: actualSize > 0 ? `/assets/audio/elevenlabs/${entry.id}.mp3` : null,
      status,
      fileSize: actualSize,
      voiceId: record?.voiceId || manifest.voiceId,
      generatedAt: record?.generatedAt || null,
      approvedAt: record?.approvedAt || null,
    };
  });

  if (manifestDirty || !fs.existsSync(MANIFEST_PATH)) {
    writeManifestAtomic(manifest);
  }

  const total = scriptEntries.length;
  const remainingCount = total - generatedCount;
  const progressPercent = total > 0 ? Math.round((generatedCount / total) * 1000) / 10 : 0;

  return {
    total,
    generatedCount,
    approvedCount,
    remainingCount,
    progressPercent,
    voiceId: manifest.voiceId,
    voiceName: manifest.voiceName,
    modelId: manifest.modelId,
    offlineIntegrated: manifest.offlineIntegrated,
    allCompleteVerifiedOnDisk: total > 0 && generatedCount === total,
    items,
  };
}

async function callElevenLabsTts(apiKey: string, voiceId: string, spokenText: string): Promise<Buffer> {
  const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`;

  const makeRequest = async (includeSpeed: boolean) => {
    const voiceSettings: Record<string, unknown> = {
      stability: 0.72,
      similarity_boost: 0.8,
      style: 0.1,
      use_speaker_boost: true,
    };
    if (includeSpeed) {
      voiceSettings.speed = 0.88;
    }

    return fetch(endpoint, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text: spokenText,
        model_id: ELEVENLABS_MODEL_ID,
        voice_settings: voiceSettings,
      }),
    });
  };

  let response = await makeRequest(true);

  if (!response.ok && (response.status === 400 || response.status === 422)) {
    const errText = await response.text();
    if (errText.toLowerCase().includes('speed')) {
      response = await makeRequest(false);
    } else {
      throw new ElevenLabsHttpError(response.status, errText);
    }
  }

  if (!response.ok) {
    const errText = await response.text();
    throw new ElevenLabsHttpError(response.status, errText);
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('audio') && !contentType.includes('octet-stream')) {
    const bodyText = await response.text();
    throw new ElevenLabsHttpError(502, `استجابة غير صوتية من ElevenLabs: ${bodyText.slice(0, 200)}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (buffer.length < MIN_VALID_AUDIO_BYTES) {
    throw new ElevenLabsHttpError(502, `الملف الصوتي المستلم صغير جداً أو تالف (${buffer.length} بايت).`);
  }

  return buffer;
}

class ElevenLabsHttpError extends Error {
  status: number;
  rawBody: string;

  constructor(status: number, rawBody: string) {
    super(rawBody);
    this.status = status;
    this.rawBody = rawBody;
  }
}

function formatElevenLabsError(err: unknown): { status: number; message: string; code: string } {
  if (err instanceof ElevenLabsHttpError) {
    let detail = err.rawBody;
    let code = 'elevenlabs_error';
    try {
      const parsed = JSON.parse(err.rawBody) as { detail?: { status?: string; message?: string } | string };
      if (typeof parsed.detail === 'string') {
        detail = parsed.detail;
      } else if (parsed.detail && typeof parsed.detail === 'object') {
        code = parsed.detail.status || code;
        detail = parsed.detail.message || detail;
      }
    } catch {
      // Keep raw string
    }

    if (err.status === 401) {
      return {
        status: 401,
        code: 'invalid_api_key',
        message: 'مفتاح ElevenLabs API غير صالح أو منتهي الصلاحية. تحقّق من ELEVENLABS_API_KEY في Secrets.',
      };
    }
    if (err.status === 403) {
      return {
        status: 403,
        code: 'permission_denied',
        message: `رفض ElevenLabs الطلب (403): ${detail}`,
      };
    }
    if (err.status === 429) {
      return {
        status: 429,
        code: 'rate_limit',
        message: `تجاوز حد الطلبات أو الرصيد في ElevenLabs (429): ${detail}`,
      };
    }
    return {
      status: err.status,
      code,
      message: `خطأ من ElevenLabs (${err.status}): ${detail}`,
    };
  }

  const msg = err instanceof Error ? err.message : 'خطأ غير متوقع في الاتصال بـ ElevenLabs';
  return { status: 500, code: 'internal_error', message: msg };
}

async function startServer() {
  ensureAudioDir();

  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  // Healthcheck for Google Cloud Run / Load Balancers
  app.get('/healthz', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      ok: true,
      service: 'baraem-qiraa',
    });
  });

  // Serve generated audio files with ETag revalidation so replaced files update immediately
  app.use(
    '/assets/audio/elevenlabs',
    express.static(AUDIO_DIR, {
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('manifest.json')) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        } else {
          res.setHeader('Cache-Control', 'no-cache, must-revalidate');
        }
      },
    })
  );

  // 1. Check API Key & Optional Quota Status
  app.get('/api/elevenlabs/health', async (req: Request, res: Response) => {
    const apiKey = process.env.ELEVENLABS_API_KEY?.trim() || '';
    const hasApiKey = apiKey.length > 0;
    const checkQuota = req.query.checkQuota === '1';

    let scriptTotal = 0;
    try {
      scriptTotal = parseAllReadingSoundsScript().length;
    } catch {
      scriptTotal = 0;
    }

    const manifest = readManifest(scriptTotal);

    if (!hasApiKey) {
      return res.json({
        hasApiKey: false,
        connected: false,
        scriptTotal,
        voiceId: manifest.voiceId,
        voiceName: manifest.voiceName,
        modelId: ELEVENLABS_MODEL_ID,
        error: 'مفتاح ELEVENLABS_API_KEY غير مضبوط في إعدادات Secrets على الخادم.',
      });
    }

    if (!checkQuota) {
      return res.json({
        hasApiKey: true,
        connected: true,
        scriptTotal,
        voiceId: manifest.voiceId,
        voiceName: manifest.voiceName,
        modelId: ELEVENLABS_MODEL_ID,
      });
    }

    try {
      const subRes = await fetch('https://api.elevenlabs.io/v1/user/subscription', {
        headers: { 'xi-api-key': apiKey },
      });
      if (!subRes.ok) {
        const text = await subRes.text();
        const formatted = formatElevenLabsError(new ElevenLabsHttpError(subRes.status, text));
        return res.status(formatted.status).json({
          hasApiKey: true,
          connected: false,
          scriptTotal,
          voiceId: manifest.voiceId,
          voiceName: manifest.voiceName,
          modelId: ELEVENLABS_MODEL_ID,
          error: formatted.message,
        });
      }

      const sub = (await subRes.json()) as {
        tier?: string;
        character_count?: number;
        character_limit?: number;
      };

      const used = Number(sub.character_count || 0);
      const limit = Number(sub.character_limit || 0);
      return res.json({
        hasApiKey: true,
        connected: true,
        scriptTotal,
        voiceId: manifest.voiceId,
        voiceName: manifest.voiceName,
        modelId: ELEVENLABS_MODEL_ID,
        subscription: {
          tier: sub.tier || 'unknown',
          characterCount: used,
          characterLimit: limit,
          remainingCharacters: Math.max(0, limit - used),
        },
      });
    } catch (err) {
      const formatted = formatElevenLabsError(err);
      return res.status(formatted.status).json({
        hasApiKey: true,
        connected: false,
        scriptTotal,
        voiceId: manifest.voiceId,
        voiceName: manifest.voiceName,
        modelId: ELEVENLABS_MODEL_ID,
        error: formatted.message,
      });
    }
  });

  // 2. Fetch Available Voices from ElevenLabs Account
  app.get('/api/elevenlabs/voices', async (_req: Request, res: Response) => {
    const apiKey = process.env.ELEVENLABS_API_KEY?.trim() || '';
    const scriptEntries = parseAllReadingSoundsScript();
    const manifest = readManifest(scriptEntries.length);

    if (!apiKey) {
      return res.status(400).json({
        error: 'مفتاح ELEVENLABS_API_KEY غير مضبوط في إعدادات Secrets على الخادم.',
        voiceId: manifest.voiceId,
        voiceName: manifest.voiceName,
        voices: [],
      });
    }

    try {
      const vRes = await fetch('https://api.elevenlabs.io/v1/voices', {
        headers: { 'xi-api-key': apiKey },
      });

      if (!vRes.ok) {
        const errText = await vRes.text();
        const formatted = formatElevenLabsError(new ElevenLabsHttpError(vRes.status, errText));
        return res.status(formatted.status).json({ error: formatted.message, voices: [] });
      }

      const data = (await vRes.json()) as {
        voices?: Array<{
          voice_id: string;
          name: string;
          category?: string;
          labels?: Record<string, string>;
          preview_url?: string;
        }>;
      };

      const voices = (data.voices || []).map((v) => ({
        voiceId: v.voice_id,
        name: v.name,
        category: v.category || 'premade',
        labels: v.labels || {},
        previewUrl: v.preview_url || null,
      }));

      return res.json({
        lockedVoiceId: manifest.voiceId,
        lockedVoiceName: manifest.voiceName,
        voices,
      });
    } catch (err) {
      const formatted = formatElevenLabsError(err);
      return res.status(formatted.status).json({ error: formatted.message, voices: [] });
    }
  });

  // 3. Lock Single Fixed Voice Across All Files
  app.post('/api/elevenlabs/lock-voice', (req: Request, res: Response) => {
    const { voiceId, voiceName } = req.body as { voiceId?: string; voiceName?: string };
    if (!voiceId || typeof voiceId !== 'string' || !/^[a-zA-Z0-9_-]{8,64}$/.test(voiceId.trim())) {
      return res.status(400).json({ error: 'معرّف الصوت غير صالح.' });
    }

    const scriptEntries = parseAllReadingSoundsScript();
    const manifest = readManifest(scriptEntries.length);
    manifest.voiceId = voiceId.trim();
    manifest.voiceName = typeof voiceName === 'string' && voiceName.trim() ? voiceName.trim().slice(0, 120) : voiceId.trim();
    writeManifestAtomic(manifest);

    return res.json({
      success: true,
      voiceId: manifest.voiceId,
      voiceName: manifest.voiceName,
    });
  });

  // 4. List All 1075 Script Entries + Real Disk Verification Status
  app.get('/api/elevenlabs/entries', (_req: Request, res: Response) => {
    try {
      const scriptEntries = parseAllReadingSoundsScript();
      const manifest = readManifest(scriptEntries.length);
      const view = buildEntriesView(scriptEntries, manifest);
      return res.json(view);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'فشل قراءة قائمة الأصوات.';
      return res.status(500).json({ error: msg });
    }
  });

  // 5. Generate One Sound Entry & Save Immediately to Disk
  app.post('/api/elevenlabs/generate', async (req: Request, res: Response) => {
    const { id, forceRegenerate } = req.body as { id?: string; forceRegenerate?: boolean };

    if (!id || typeof id !== 'string' || !isValidTechnicalId(id)) {
      return res.status(400).json({ error: 'المعرّف التقني غير صالح.' });
    }

    const scriptEntries = parseAllReadingSoundsScript();
    const entry = scriptEntries.find((e) => e.id === id);
    if (!entry) {
      return res.status(404).json({ error: `المعرّف التقني [${id}] غير موجود في ملف all_reading_sounds_script.txt.` });
    }

    const filePath = resolveSafeAudioPath(entry.id);
    if (!filePath) {
      return res.status(400).json({ error: 'مسار الملف الصوتي غير صالح.' });
    }

    const manifest = readManifest(scriptEntries.length);
    const existingSize = getValidFileSize(filePath);

    // Never regenerate existing valid files unless explicitly requested
    if (existingSize > 0 && forceRegenerate !== true) {
      const existingRecord = manifest.entries[entry.id];
      const view = buildEntriesView(scriptEntries, manifest);
      const currentItem = view.items.find((i) => i.id === entry.id);
      return res.json({
        skipped: true,
        alreadyExists: true,
        status: existingRecord?.status || 'generated',
        item: currentItem,
        stats: {
          total: view.total,
          generatedCount: view.generatedCount,
          approvedCount: view.approvedCount,
          remainingCount: view.remainingCount,
          progressPercent: view.progressPercent,
        },
      });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY?.trim() || '';
    if (!apiKey) {
      return res.status(400).json({
        code: 'missing_api_key',
        error: 'مفتاح ELEVENLABS_API_KEY غير مضبوط. الرجاء إضافته في Settings > Secrets ثم إعادة المحاولة.',
      });
    }

    const spokenText = prepareArabicTextForElevenLabs(entry.text);
    if (!spokenText) {
      return res.status(400).json({ error: `النص العربي فارغ للمعرف [${entry.id}].` });
    }

    try {
      const audioBuffer = await callElevenLabsTts(apiKey, manifest.voiceId, spokenText);

      // Atomic write to disk immediately so no work is lost
      ensureAudioDir();
      const tmpPath = `${filePath}.tmp`;
      fs.writeFileSync(tmpPath, audioBuffer);
      fs.renameSync(tmpPath, filePath);

      const savedSize = getValidFileSize(filePath);
      if (savedSize === 0) {
        return res.status(500).json({ error: `فشل التحقق من حفظ الملف [${entry.id}.mp3] على القرص.` });
      }

      manifest.entries[entry.id] = {
        id: entry.id,
        text: entry.text,
        spokenText,
        filename: `${entry.id}.mp3`,
        status: 'generated',
        voiceId: manifest.voiceId,
        voiceName: manifest.voiceName,
        modelId: ELEVENLABS_MODEL_ID,
        fileSize: savedSize,
        generatedAt: new Date().toISOString(),
      };
      writeManifestAtomic(manifest);

      const view = buildEntriesView(scriptEntries, manifest);
      const updatedItem = view.items.find((i) => i.id === entry.id);

      return res.json({
        skipped: false,
        success: true,
        item: updatedItem,
        stats: {
          total: view.total,
          generatedCount: view.generatedCount,
          approvedCount: view.approvedCount,
          remainingCount: view.remainingCount,
          progressPercent: view.progressPercent,
        },
      });
    } catch (err) {
      const formatted = formatElevenLabsError(err);
      return res.status(formatted.status).json({
        code: formatted.code,
        error: formatted.message,
      });
    }
  });

  // 6. Approve One or Multiple Verified Files
  app.post('/api/elevenlabs/approve', (req: Request, res: Response) => {
    const { id, ids, approved } = req.body as {
      id?: string;
      ids?: string[];
      approved?: boolean;
    };

    const targetIds: string[] = [];
    if (typeof id === 'string') targetIds.push(id);
    if (Array.isArray(ids)) {
      for (const item of ids) {
        if (typeof item === 'string') targetIds.push(item);
      }
    }

    if (targetIds.length === 0) {
      return res.status(400).json({ error: 'يرجى تحديد معرف صوت واحد على الأقل للاعتماد.' });
    }

    const scriptEntries = parseAllReadingSoundsScript();
    const manifest = readManifest(scriptEntries.length);
    const approveFlag = approved !== false;
    let updatedCount = 0;

    for (const targetId of targetIds) {
      const filePath = resolveSafeAudioPath(targetId);
      if (!filePath || getValidFileSize(filePath) === 0) continue;

      const scriptEntry = scriptEntries.find((e) => e.id === targetId);
      if (!scriptEntry) continue;

      const existing = manifest.entries[targetId];
      manifest.entries[targetId] = {
        id: targetId,
        text: scriptEntry.text,
        spokenText: existing?.spokenText || prepareArabicTextForElevenLabs(scriptEntry.text),
        filename: `${targetId}.mp3`,
        status: approveFlag ? 'approved' : 'generated',
        voiceId: existing?.voiceId || manifest.voiceId,
        voiceName: existing?.voiceName || manifest.voiceName,
        modelId: ELEVENLABS_MODEL_ID,
        fileSize: getValidFileSize(filePath),
        generatedAt: existing?.generatedAt || new Date().toISOString(),
        approvedAt: approveFlag ? new Date().toISOString() : undefined,
      };
      updatedCount++;
    }

    writeManifestAtomic(manifest);
    const view = buildEntriesView(scriptEntries, manifest);

    return res.json({
      success: true,
      updatedCount,
      stats: {
        total: view.total,
        generatedCount: view.generatedCount,
        approvedCount: view.approvedCount,
        remainingCount: view.remainingCount,
        progressPercent: view.progressPercent,
        offlineIntegrated: view.offlineIntegrated,
      },
    });
  });

  // 7. Integrate Approved Sounds into App for Offline Playback
  app.post('/api/elevenlabs/integrate-offline', (req: Request, res: Response) => {
    const { enabled, approveAllGenerated } = req.body as {
      enabled?: boolean;
      approveAllGenerated?: boolean;
    };

    const scriptEntries = parseAllReadingSoundsScript();
    const manifest = readManifest(scriptEntries.length);

    if (approveAllGenerated) {
      for (const entry of scriptEntries) {
        const filePath = resolveSafeAudioPath(entry.id);
        const size = filePath ? getValidFileSize(filePath) : 0;
        if (size > 0) {
          const existing = manifest.entries[entry.id];
          manifest.entries[entry.id] = {
            id: entry.id,
            text: entry.text,
            spokenText: existing?.spokenText || prepareArabicTextForElevenLabs(entry.text),
            filename: `${entry.id}.mp3`,
            status: 'approved',
            voiceId: existing?.voiceId || manifest.voiceId,
            voiceName: existing?.voiceName || manifest.voiceName,
            modelId: ELEVENLABS_MODEL_ID,
            fileSize: size,
            generatedAt: existing?.generatedAt || new Date().toISOString(),
            approvedAt: existing?.approvedAt || new Date().toISOString(),
          };
        }
      }
    }

    manifest.offlineIntegrated = enabled !== false;
    writeManifestAtomic(manifest);
    const view = buildEntriesView(scriptEntries, manifest);

    return res.json({
      success: true,
      offlineIntegrated: view.offlineIntegrated,
      total: view.total,
      generatedCount: view.generatedCount,
      approvedCount: view.approvedCount,
      approvedAudioUrls: view.items
        .filter((i) => i.status === 'approved' && i.audioUrl)
        .map((i) => `${i.audioUrl}?v=${encodeURIComponent(i.generatedAt || manifest.updatedAt || '1')}`),
    });
  });

  // 8. Export All Verified Sounds as ZIP with Technical Filenames & manifest.json
  app.get('/api/elevenlabs/export-zip', async (req: Request, res: Response) => {
    try {
      const scope = req.query.scope === 'approved' ? 'approved' : 'all';
      const scriptEntries = parseAllReadingSoundsScript();
      const manifest = readManifest(scriptEntries.length);
      const view = buildEntriesView(scriptEntries, manifest);

      const exportItems = view.items.filter((item) => {
        if (item.fileSize <= 0) return false;
        if (scope === 'approved') return item.status === 'approved';
        return true;
      });

      if (exportItems.length === 0) {
        return res.status(400).json({
          error:
            scope === 'approved'
              ? 'لا توجد أصوات معتمدة جاهزة للتصدير بعد.'
              : 'لا توجد ملفات صوتية مولّدة على القرص للتصدير بعد.',
        });
      }

      const zip = new JSZip();
      const audioFolder = zip.folder('audio');
      const exportedManifestEntries: Record<string, ManifestEntryRecord> = {};

      for (const item of exportItems) {
        const filePath = resolveSafeAudioPath(item.id);
        if (!filePath || getValidFileSize(filePath) === 0) continue;
        const buffer = fs.readFileSync(filePath);
        audioFolder?.file(`${item.id}.mp3`, buffer);
        if (manifest.entries[item.id]) {
          exportedManifestEntries[item.id] = manifest.entries[item.id];
        }
      }

      const exportedManifest = {
        version: 1,
        exportedAt: new Date().toISOString(),
        scope,
        totalExpectedInScript: view.total,
        exportedCount: Object.keys(exportedManifestEntries).length,
        allComplete: Object.keys(exportedManifestEntries).length === view.total,
        voiceId: manifest.voiceId,
        voiceName: manifest.voiceName,
        modelId: manifest.modelId,
        entries: exportedManifestEntries,
      };

      zip.file('manifest.json', JSON.stringify(exportedManifest, null, 2));

      const zipBuffer = await zip.generateAsync({
        type: 'nodebuffer',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 },
      });

      const filename =
        scope === 'approved'
          ? 'baraem_approved_sounds.zip'
          : 'baraem_all_elevenlabs_sounds.zip';

      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Length', String(zipBuffer.length));
      return res.send(zipBuffer);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'فشل إنشاء ملف ZIP.';
      return res.status(500).json({ error: msg });
    }
  });

  // 9. Export Remaining Missing Sounds Script (.txt) dynamically based on disk files
  app.get('/api/elevenlabs/remaining-txt', (_req: Request, res: Response) => {
    try {
      const scriptEntries = parseAllReadingSoundsScript();
      const manifest = readManifest(scriptEntries.length);
      const view = buildEntriesView(scriptEntries, manifest);
      const missing = view.items.filter((item) => item.status === 'missing');

      const lines: string[] = [
        '='.repeat(80),
        `قائمة الأصوات المتبقية في تطبيق براعم (${missing.length} مقطع تهجئة منفصل)`,
        'مستخرجة من الملف الأصلي: all_reading_sounds_script.txt',
        '='.repeat(80),
        '',
        `القسم الأول: القائمة الكاملة بالمعرّفات التقنية المعتمدة (${missing.length} صوتاً)`,
        '-'.repeat(80),
        ...missing.map(
          (item, idx) =>
            `${String(idx + 1).padStart(3, '0')} | #${String(item.order).padStart(4, '0')} | ${item.text} | [${item.id}] | (${item.meta || 'مقطع تهجئة'})`
        ),
        '',
        '='.repeat(80),
        'القسم الثاني: النصوص الصافية جاهزة للنسخ والتسجيل المباشر (بالترتيب نفسه)',
        '-'.repeat(80),
        ...missing.map((item) => item.text),
        '',
      ];

      const content = '\uFEFF' + lines.join('\n');
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="remaining_175_syllables_script.txt"');
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      return res.send(content);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'فشل استخراج قائمة الأصوات المتبقية.';
      return res.status(500).json({ error: msg });
    }
  });

  // Guard unmatched API routes before SPA fallback
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'نقطة النهاية المطلوبة غير موجودة.' });
  });

  // Mount Vite middlewares in development, or serve static dist in production (Cloud Run)
  // Digital Asset Links for the Android app (Google Play). express.static ignores
  // dot-folders such as /.well-known, so this file needs its own route.
  app.get('/.well-known/assetlinks.json', (_req: Request, res: Response) => {
    res.type('application/json');
    res.sendFile(path.resolve(ROOT_DIR, 'public', '.well-known', 'assetlinks.json'), { dotfiles: 'allow' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('index.html') || filePath.endsWith('sw.js')) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          } else if (filePath.includes(`${path.sep}assets${path.sep}`) && /\.[a-f0-9]{8}\.(js|css)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.use((req: Request, res: Response, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
