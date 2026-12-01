import type { LanguageMode } from '../types/career';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private ambientGain: GainNode | null = null;
  private ambientStarted = false;
  private lipSyncTimer: number | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(muted ? 0 : 0.032, this.ctx.currentTime, 0.15);
    }
    if (muted) {
      this.stopSpeech();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public startAmbient() {
    if (this.ambientStarted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.ambientStarted = true;
    const masterGain = ctx.createGain();
    masterGain.gain.value = this.muted ? 0 : 0.032;
    masterGain.connect(ctx.destination);
    this.ambientGain = masterGain;

    // Warm, calm twilight synth pad using two detuned low oscillators through a soft low-pass filter
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;
    filter.connect(masterGain);

    const freqs = [110, 164.81, 220.4];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.45 : 0.25;
      osc.connect(g);
      g.connect(filter);
      osc.start();
    });
  }

  public playClick() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.05);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  public playFootstep(sprinting: boolean) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(sprinting ? 145 : 110, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.045);
    gain.gain.setValueAtTime(sprinting ? 0.045 : 0.028, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  public playProximityChime() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.045, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.24);
    });
  }

  public playTimerTick(urgent: boolean) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = urgent ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(urgent ? 880 : 440, now);
    gain.gain.setValueAtTime(urgent ? 0.05 : 0.025, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);

    if (urgent) {
      // Subtle heartbeat second pulse
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(92, now + 0.14);
      osc2.frequency.exponentialRampToValueAtTime(52, now + 0.24);
      gain2.gain.setValueAtTime(0.08, now + 0.14);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.14);
      osc2.stop(now + 0.27);
    }
  }

  public playSuccess() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      gain.gain.setValueAtTime(0.055, now + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.3);
    });
  }

  public playAlert() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.linearRampToValueAtTime(210, now + 0.18);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  private voices: SpeechSynthesisVoice[] = [];
  private speechJobId = 0;
  private ttsAudioCache = new Map<string, string>();
  private activeAudioSource: AudioBufferSourceNode | null = null;
  private activeHtmlAudio: HTMLAudioElement | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.refreshVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        this.refreshVoices();
      });
    }
  }

  private refreshVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) {
      this.voices = list;
    }
  }

  public getTeluguVoice(): SpeechSynthesisVoice | null {
    this.refreshVoices();
    const teVoices = this.voices.filter((v) => {
      const lang = v.lang.toLowerCase();
      const name = v.name.toLowerCase();
      return (
        lang === 'te' ||
        lang.startsWith('te-') ||
        lang.startsWith('te_') ||
        name.includes('telugu') ||
        v.name.includes('తెలుగు')
      );
    });
    if (teVoices.length === 0) return null;
    return (
      teVoices.find((v) => /google|natural|online|shruti|mohan/i.test(v.name)) ||
      teVoices[0]
    );
  }

  public hasTeluguTtsVoice(): boolean {
    return this.getTeluguVoice() !== null;
  }

  public stopSpeech(onLipSync?: (amp: number) => void) {
    this.speechJobId += 1;
    if (this.lipSyncTimer !== null) {
      window.clearInterval(this.lipSyncTimer);
      this.lipSyncTimer = null;
    }
    if (this.activeAudioSource) {
      try {
        this.activeAudioSource.stop();
        this.activeAudioSource.disconnect();
      } catch {
        // ignore stopped audio
      }
      this.activeAudioSource = null;
    }
    if (this.activeHtmlAudio) {
      try {
        this.activeHtmlAudio.pause();
        this.activeHtmlAudio.src = '';
      } catch {
        // ignore
      }
      this.activeHtmlAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.activeUtterance = null;
    if (onLipSync) onLipSync(0);
  }

  private async playServerTts(
    text: string,
    language: LanguageMode,
    careerId: string,
    jobId: number,
    onLipSync?: (amplitude: number) => void,
    onEnd?: () => void
  ): Promise<boolean> {
    try {
      const cacheKey = `${careerId}:${language}:${text}`;
      let audioBase64 = this.ttsAudioCache.get(cacheKey);

      if (!audioBase64) {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, language, careerId }),
        });
        if (!res.ok) return false;
        const data = (await res.json()) as { audioBase64?: string };
        if (!data.audioBase64) return false;
        audioBase64 = data.audioBase64;
        if (this.ttsAudioCache.size > 60) {
          const firstKey = this.ttsAudioCache.keys().next().value;
          if (firstKey) this.ttsAudioCache.delete(firstKey);
        }
        this.ttsAudioCache.set(cacheKey, audioBase64);
      }

      if (this.speechJobId !== jobId || this.muted) return true;

      const binary = atob(audioBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }

      const ctx = this.ensureContext();
      if (ctx) {
        try {
          const decoded = await ctx.decodeAudioData(bytes.buffer.slice(0));
          if (this.speechJobId !== jobId || this.muted) return true;

          const source = ctx.createBufferSource();
          source.buffer = decoded;
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 256;
          const timeData = new Uint8Array(analyser.frequencyBinCount);

          source.connect(analyser);
          analyser.connect(ctx.destination);
          this.activeAudioSource = source;

          this.lipSyncTimer = window.setInterval(() => {
            if (this.speechJobId !== jobId) return;
            analyser.getByteTimeDomainData(timeData);
            let sum = 0;
            for (let i = 0; i < timeData.length; i++) {
              const v = (timeData[i] - 128) / 128;
              sum += v * v;
            }
            const rms = Math.sqrt(sum / timeData.length);
            const amp = Math.min(1, Math.max(0.08, rms * 4.5));
            onLipSync?.(amp);
          }, 45);

          source.onended = () => {
            if (this.speechJobId !== jobId) return;
            if (this.lipSyncTimer !== null) {
              window.clearInterval(this.lipSyncTimer);
              this.lipSyncTimer = null;
            }
            this.activeAudioSource = null;
            onLipSync?.(0);
            onEnd?.();
          };

          source.start(0);
          return true;
        } catch {
          // Fallback to HTMLAudioElement if decodeAudioData fails
        }
      }

      const blob = new Blob([bytes], { type: 'audio/wav' });
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      this.activeHtmlAudio = audio;

      let phase = 0;
      this.lipSyncTimer = window.setInterval(() => {
        if (this.speechJobId !== jobId) return;
        phase += 0.42;
        const amp = Math.abs(Math.sin(phase) * 0.65 + Math.cos(phase * 1.8) * 0.35);
        onLipSync?.(Math.min(1, Math.max(0.12, amp)));
      }, 55);

      const finishHtml = () => {
        URL.revokeObjectURL(url);
        if (this.speechJobId !== jobId) return;
        if (this.lipSyncTimer !== null) {
          window.clearInterval(this.lipSyncTimer);
          this.lipSyncTimer = null;
        }
        this.activeHtmlAudio = null;
        onLipSync?.(0);
        onEnd?.();
      };
      audio.onended = finishHtml;
      audio.onerror = finishHtml;
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }

  public speakText(
    text: string,
    options: {
      language: LanguageMode;
      careerId?: string;
      pitch?: number;
      rate?: number;
      onLipSync?: (amplitude: number) => void;
      onEnd?: () => void;
    }
  ) {
    this.stopSpeech(options.onLipSync);
    const jobId = this.speechJobId;

    const cleanSpeechText = (raw: string, lang: LanguageMode) => {
      let s = raw.replace(/[—–]/g, ', ').replace(/·/g, ', ').replace(/\s+/g, ' ').trim();
      if (lang === 'te') {
        s = s.replace(/&/g, ' మరియు ');
      }
      return s;
    };

    const cleaned = cleanSpeechText(text, options.language);
    const approxDurationMs = Math.max(1800, Math.min(14000, cleaned.length * 58));

    const startLipCadence = (durationMs: number) => {
      const start = performance.now();
      let phase = 0;
      this.lipSyncTimer = window.setInterval(() => {
        if (this.speechJobId !== jobId) return;
        phase += 0.36;
        const elapsed = performance.now() - start;
        const envelope = Math.abs(Math.sin(phase) * 0.65 + Math.sin(phase * 2.3) * 0.35);
        options.onLipSync?.(Math.min(1, Math.max(0.1, envelope)));
        if (elapsed > durationMs) {
          if (this.lipSyncTimer !== null) {
            window.clearInterval(this.lipSyncTimer);
            this.lipSyncTimer = null;
          }
          options.onLipSync?.(0);
          options.onEnd?.();
        }
      }, 55);
    };

    if (this.muted || typeof window === 'undefined' || !cleaned) {
      startLipCadence(approxDurationMs);
      return;
    }

    const hasTeluguScript = /[\u0C00-\u0C7F]/.test(cleaned);
    if (options.language === 'te' || hasTeluguScript) {
      void this.playServerTts(
        cleaned,
        'te',
        options.careerId || 'software',
        jobId,
        options.onLipSync,
        options.onEnd
      ).then((ok) => {
        if (!ok && this.speechJobId === jobId) {
          this.speakWithBrowserSynthesis(cleaned, options, jobId, startLipCadence, approxDurationMs);
        }
      });
      return;
    }

    this.speakWithBrowserSynthesis(cleaned, options, jobId, startLipCadence, approxDurationMs);
  }

  private speakWithBrowserSynthesis(
    cleaned: string,
    options: {
      language: LanguageMode;
      pitch?: number;
      rate?: number;
      onLipSync?: (amplitude: number) => void;
      onEnd?: () => void;
    },
    jobId: number,
    startLipCadence: (durationMs: number) => void,
    approxDurationMs: number
  ) {
    if (!('speechSynthesis' in window)) {
      startLipCadence(approxDurationMs);
      return;
    }

    const chunks = cleaned
      .split(/(?<=[.!?।])\s+/)
      .map((c) => c.trim())
      .filter(Boolean);
    const sentences = chunks.length > 0 ? chunks : [cleaned];

    let phase = 0;
    this.lipSyncTimer = window.setInterval(() => {
      if (this.speechJobId !== jobId) return;
      phase += 0.4;
      const amp = Math.abs(Math.sin(phase) * 0.6 + Math.cos(phase * 1.9) * 0.4);
      options.onLipSync?.(Math.min(1, Math.max(0.12, amp)));
    }, 60);

    const finishAll = () => {
      if (this.speechJobId !== jobId) return;
      if (this.lipSyncTimer !== null) {
        window.clearInterval(this.lipSyncTimer);
        this.lipSyncTimer = null;
      }
      this.activeUtterance = null;
      options.onLipSync?.(0);
      options.onEnd?.();
    };

    const speakChunk = (idx: number) => {
      if (this.speechJobId !== jobId) return;
      if (idx >= sentences.length) {
        finishAll();
        return;
      }

      this.refreshVoices();
      const chunkText = sentences[idx];
      const utterance = new SpeechSynthesisUtterance(chunkText);
      this.activeUtterance = utterance;

      const hasTeluguScript = /[\u0C00-\u0C7F]/.test(chunkText);
      if (options.language === 'te' || hasTeluguScript) {
        const teVoice = this.getTeluguVoice();
        utterance.lang = teVoice?.lang || 'te-IN';
        if (teVoice) {
          utterance.voice = teVoice;
        }
        const rawPitch = options.pitch ?? 1.0;
        utterance.pitch = Math.min(1.06, Math.max(0.94, rawPitch));
        utterance.rate = Math.min(0.98, Math.max(0.86, (options.rate ?? 1.0) * 0.92));
      } else {
        const enVoice =
          this.voices.find((v) => v.lang.toLowerCase().includes('en-in')) ||
          this.voices.find((v) => v.lang.toLowerCase().startsWith('en'));
        if (enVoice) {
          utterance.voice = enVoice;
          utterance.lang = enVoice.lang;
        } else {
          utterance.lang = 'en-US';
        }
        utterance.pitch = options.pitch ?? 1.0;
        utterance.rate = options.rate ?? 1.02;
      }

      let chunkDone = false;
      const onChunkDone = () => {
        if (chunkDone || this.speechJobId !== jobId) return;
        chunkDone = true;
        speakChunk(idx + 1);
      };

      utterance.onboundary = () => {
        if (this.speechJobId === jobId) {
          options.onLipSync?.(0.75 + Math.random() * 0.25);
        }
      };
      utterance.onend = onChunkDone;
      utterance.onerror = onChunkDone;

      const chunkTimeoutMs = Math.max(3000, chunkText.length * 95 + 3000);
      window.setTimeout(() => {
        if (!chunkDone && this.speechJobId === jobId && this.activeUtterance === utterance) {
          onChunkDone();
        }
      }, chunkTimeoutMs);

      try {
        window.speechSynthesis.resume();
        window.speechSynthesis.speak(utterance);
      } catch {
        onChunkDone();
      }
    };

    window.setTimeout(() => {
      if (this.speechJobId === jobId) {
        speakChunk(0);
      }
    }, 55);
  }
}

export const soundEngine = new SoundEngine();

export interface SpeechRecognitionHandle {
  stop: () => void;
}

export function startVoiceRecognition(
  language: LanguageMode,
  onResult: (transcript: string) => void,
  onError: (msg: string) => void,
  onEnd: () => void
): SpeechRecognitionHandle | null {
  if (typeof window === 'undefined') return null;
  const SpeechRec =
    (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance }).SpeechRecognition ||
    (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance }).webkitSpeechRecognition;

  if (!SpeechRec) {
    onError(
      language === 'te'
        ? 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ సపోర్ట్ లేదు. దయచేసి కింద టైప్ చేయండి.'
        : 'Voice input is not supported in this browser. Please type your question below.'
    );
    onEnd();
    return null;
  }

  try {
    const recognition = new SpeechRec();
    recognition.lang = language === 'te' ? 'te-IN' : 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;

    recognition.onresult = (event: SpeechRecognitionResultEvent) => {
      const text = event.results?.[0]?.[0]?.transcript?.trim();
      if (text) onResult(text);
    };
    recognition.onerror = () => {
      onError(
        language === 'te'
          ? 'మైక్రోఫోన్ స్పష్టంగా వినిపించలేదు. మళ్ళీ ప్రయత్నించండి లేదా టైప్ చేయండి.'
          : 'Could not hear microphone input clearly. Please try again or type.'
      );
      onEnd();
    };
    recognition.onend = () => {
      onEnd();
    };
    recognition.start();
    return {
      stop: () => {
        try {
          recognition.stop();
        } catch {
          // ignore
        }
      },
    };
  } catch {
    onError(language === 'te' ? 'మైక్రోఫోన్ అనుమతి అందుబాటులో లేదు.' : 'Microphone permission unavailable.');
    onEnd();
    return null;
  }
}

interface SpeechRecognitionResultEvent {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: SpeechRecognitionResultEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}
