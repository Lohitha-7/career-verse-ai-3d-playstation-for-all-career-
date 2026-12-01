import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, PhoneOff, Radio, Send, Volume2 } from 'lucide-react';
import { AVATARS, DISTRICTS } from '../data/careerKnowledge';
import type { AvatarId, CareerId, LanguageMode } from '../types/career';

interface LiveVoiceStudioProps {
  initialCareer: CareerId;
  language: LanguageMode;
  onLanguageChange?: (lang: LanguageMode) => void;
}

interface TranscriptEntry {
  id: string;
  speaker: 'you' | 'mentor' | 'system';
  text: string;
}

function pcmFloatToBase64(float32: Float32Array): string {
  const int16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const clamped = Math.max(-1, Math.min(1, float32[i]));
    int16[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }
  const bytes = new Uint8Array(int16.buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToFloat32Pcm(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const float32 = new Float32Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    float32[i] = view.getInt16(i * 2, true) / 32768;
  }
  return float32;
}

export default function LiveVoiceStudio({
  initialCareer,
  language,
  onLanguageChange,
}: LiveVoiceStudioProps) {
  const [careerId, setCareerId] = useState<CareerId>(initialCareer);
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<TranscriptEntry[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const micActiveRef = useRef(false);

  const isTe = language === 'te';
  const mentor = (Object.keys(AVATARS) as AvatarId[])
    .map((id) => AVATARS[id])
    .find((av) => av.districtId === careerId) || AVATARS.aarav;

  useEffect(() => {
    setCareerId(initialCareer);
  }, [initialCareer]);

  const stopPlaybackQueue = () => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // ignore stopped nodes
      }
    });
    activeSourcesRef.current.clear();
    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
  };

  const cleanupSession = () => {
    micActiveRef.current = false;
    setMicActive(false);
    setConnected(false);
    setConnecting(false);

    stopPlaybackQueue();

    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (inputCtxRef.current) {
      void inputCtxRef.current.close();
      inputCtxRef.current = null;
    }
    if (outputCtxRef.current) {
      void outputCtxRef.current.close();
      outputCtxRef.current = null;
    }
    if (wsRef.current) {
      if (wsRef.current.readyState === WebSocket.OPEN || wsRef.current.readyState === WebSocket.CONNECTING) {
        wsRef.current.close();
      }
      wsRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      cleanupSession();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scheduleAudioChunk = (base64Pcm: string) => {
    const ctx = outputCtxRef.current;
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const samples = base64ToFloat32Pcm(base64Pcm);
    if (samples.length === 0) return;

    const buffer = ctx.createBuffer(1, samples.length, 24000);
    buffer.getChannelData(0).set(samples);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);

    const now = ctx.currentTime;
    if (nextStartTimeRef.current < now) {
      nextStartTimeRef.current = now + 0.02;
    }
    const startAt = nextStartTimeRef.current;
    nextStartTimeRef.current = startAt + buffer.duration;

    activeSourcesRef.current.add(source);
    source.onended = () => {
      activeSourcesRef.current.delete(source);
    };
    source.start(startAt);
  };

  const appendTranscript = (speaker: TranscriptEntry['speaker'], text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setTranscripts((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.speaker === speaker && speaker !== 'system') {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...last,
          text: `${last.text} ${clean}`.replace(/\s+/g, ' '),
        };
        return updated;
      }
      return [...prev, { id: `${Date.now()}_${Math.random()}`, speaker, text: clean }];
    });
  };

  const startLiveSession = async () => {
    if (connecting || connected) return;
    setErrorMsg(null);
    setConnecting(true);
    setTranscripts([]);

    try {
      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      inputCtxRef.current = inputCtx;
      outputCtxRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${proto}//${window.location.host}/api/live-voice?careerId=${encodeURIComponent(
        careerId
      )}&language=${encodeURIComponent(language)}`;

      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        micActiveRef.current = true;
        setMicActive(true);

        processor.onaudioprocess = (ev) => {
          if (!micActiveRef.current || ws.readyState !== WebSocket.OPEN) return;
          const base64 = pcmFloatToBase64(ev.inputBuffer.getChannelData(0));
          ws.send(JSON.stringify({ audio: base64 }));
        };

        source.connect(processor);
        processor.connect(inputCtx.destination);
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as {
            ready?: boolean;
            mentorName?: string;
            audio?: string;
            inputTranscript?: string;
            outputTranscript?: string;
            interrupted?: boolean;
            error?: string;
            closed?: boolean;
          };

          if (msg.ready) {
            setConnecting(false);
            setConnected(true);
            appendTranscript(
              'system',
              isTe
                ? `${msg.mentorName || mentor.name} తో Live Voice కనెక్ట్ అయింది. నేరుగా మాట్లాడండి!`
                : `Live Voice connected with ${msg.mentorName || mentor.name}. Speak naturally whenever ready.`
            );
          }
          if (msg.audio) {
            scheduleAudioChunk(msg.audio);
          }
          if (msg.inputTranscript) {
            appendTranscript('you', msg.inputTranscript);
          }
          if (msg.outputTranscript) {
            appendTranscript('mentor', msg.outputTranscript);
          }
          if (msg.interrupted) {
            stopPlaybackQueue();
          }
          if (msg.error) {
            setErrorMsg(msg.error);
            cleanupSession();
          }
          if (msg.closed) {
            cleanupSession();
          }
        } catch {
          // ignore malformed messages
        }
      };

      ws.onerror = () => {
        setErrorMsg('Live Voice connection interrupted. Please check microphone permissions or server connection.');
        cleanupSession();
      };

      ws.onclose = () => {
        cleanupSession();
      };
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not start microphone or Live Voice session.'
      );
      cleanupSession();
    }
  };

  const handleSendTextTurn = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = textInput.trim();
    if (!trimmed || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    wsRef.current.send(JSON.stringify({ text: trimmed }));
    appendTranscript('you', trimmed);
    setTextInput('');
  };

  const toggleMicMute = () => {
    const next = !micActiveRef.current;
    micActiveRef.current = next;
    setMicActive(next);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#080F22] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#00F5D4]">
            <Radio className="w-4 h-4" />
            <span>{isTe ? 'రియల్-టైమ్ వాయిస్ మెంటర్ (Live API)' : 'Real-Time Voice Conversation Studio'}</span>
          </div>
          <h3 className="text-xl font-bold text-slate-50">
            {mentor.name} · <span className="text-slate-300 font-medium">{isTe ? mentor.roleTe : mentor.roleEn}</span>
          </h3>
          <p className="text-xs text-slate-400">
            {isTe
              ? 'తెలుగు లేదా ఇంగ్లీష్‌లో నేరుగా మైక్ ద్వారా మాట్లాడి నిజ-సమయ వాయిస్ సమాధానాలు పొందండి.'
              : 'Speak naturally via microphone for two-way real-time audio conversation with live transcripts and interruption support.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onLanguageChange && (
            <button
              type="button"
              onClick={() => {
                const nextLang: LanguageMode = isTe ? 'en' : 'te';
                onLanguageChange(nextLang);
                if (connected && wsRef.current?.readyState === WebSocket.OPEN) {
                  wsRef.current.send(
                    JSON.stringify({
                      text:
                        nextLang === 'te'
                          ? 'Please speak and respond in clear natural Telugu (తెలుగు) from now on.'
                          : 'Please speak and respond in clear English from now on.',
                    })
                  );
                }
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
            >
              {isTe ? 'తెలుగు / EN' : 'EN / తెలుగు'}
            </button>
          )}
          <select
            value={careerId}
            disabled={connected || connecting}
            onChange={(e) => setCareerId(e.target.value as CareerId)}
            aria-label="Choose live mentor career"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-100 focus:border-[#00F5D4] focus:outline-none disabled:opacity-60"
          >
            {(Object.keys(DISTRICTS) as CareerId[]).map((id) => (
              <option key={id} value={id}>
                {isTe ? DISTRICTS[id].nameTe : DISTRICTS[id].shortName} — {DISTRICTS[id].companyName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {!connected ? (
            <button
              type="button"
              disabled={connecting}
              onClick={startLiveSession}
              className="px-5 py-2.5 rounded-xl bg-[#00F5D4] hover:bg-[#14FFDF] disabled:opacity-60 text-[#060B19] text-xs font-bold flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4" />
              {connecting
                ? isTe
                  ? 'కనెక్ట్ అవుతోంది...'
                  : 'Connecting Live Voice...'
                : isTe
                ? 'లైవ్ వాయిస్ కాల్ ప్రారంభించు'
                : 'Start Live Voice Conversation'}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={toggleMicMute}
                className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                  micActive
                    ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                    : 'border-amber-500/60 bg-amber-500/15 text-amber-200'
                }`}
              >
                {micActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                {micActive ? (isTe ? 'మైక్ ఆన్ (మాట్లాడండి)' : 'Mic Live') : isTe ? 'మైక్ మ్యూట్' : 'Mic Muted'}
              </button>

              <button
                type="button"
                onClick={cleanupSession}
                className="px-4 py-2.5 rounded-xl border border-rose-500/50 bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 text-xs font-bold flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <PhoneOff className="w-4 h-4" />
                {isTe ? 'కాల్ ఆపు' : 'End Call'}
              </button>
            </>
          )}
        </div>

        <span className="text-xs font-mono text-slate-400">
          {connected ? 'LIVE · 16kHz In / 24kHz Out' : connecting ? 'CONNECTING' : 'READY'}
        </span>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200">
          {errorMsg}
        </div>
      )}

      {/* Transcript Box */}
      <div className="rounded-xl border border-slate-800 bg-[#050A16] p-4 h-52 overflow-y-auto custom-scroll space-y-2.5">
        {transcripts.length === 0 ? (
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTe
              ? 'లైవ్ వాయిస్ ప్రారంభించిన తర్వాత మీరు మరియు మెంటర్ మాట్లాడే మాటలు ఇక్కడ రియల్-టైమ్‌లో కనిపిస్తాయి.'
              : 'Press "Start Live Voice Conversation" to speak directly with your chosen mentor. Real-time voice audio and transcripts will appear here.'}
          </p>
        ) : (
          transcripts.map((t) => (
            <div
              key={t.id}
              className={`text-xs leading-relaxed ${
                t.speaker === 'system'
                  ? 'text-slate-400 italic'
                  : t.speaker === 'you'
                  ? 'text-sky-200'
                  : 'text-emerald-200'
              }`}
            >
              <span className="font-bold mr-1.5">
                {t.speaker === 'you'
                  ? isTe
                    ? 'మీరు:'
                    : 'You:'
                  : t.speaker === 'mentor'
                  ? `${mentor.name}:`
                  : 'Session:'}
              </span>
              {t.text}
            </div>
          ))
        )}
      </div>

      {/* Optional text prompt while live */}
      <form onSubmit={handleSendTextTurn} className="flex items-center gap-2">
        <input
          type="text"
          value={textInput}
          disabled={!connected}
          onChange={(e) => setTextInput(e.target.value)}
          placeholder={
            connected
              ? isTe
                ? 'లైవ్ సెషన్‌లో మెసేజ్ పంపండి...'
                : 'Or type a message into the live voice session...'
              : isTe
              ? 'మెసేజ్ పంపడానికి ముందు లైవ్ కాల్ ప్రారంభించండి'
              : 'Start Live Voice Conversation above to speak or send text'
          }
          className="flex-1 min-w-0 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-[#00F5D4] focus:outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!connected || !textInput.trim()}
          aria-label="Send message to live mentor"
          className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          {isTe ? 'పంపు' : 'Send'}
        </button>
      </form>
    </div>
  );
}
