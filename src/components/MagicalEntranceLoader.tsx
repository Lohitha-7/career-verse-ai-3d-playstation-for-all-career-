import { useEffect, useRef, useState } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import type { LanguageMode } from '../types/career';

interface MagicalEntranceLoaderProps {
  language: LanguageMode;
  targetRoomLabel?: string | null;
  durationMs?: number;
  onLanguageChange?: (lang: LanguageMode) => void;
  onFinish: () => void;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: string;
  alpha: number;
  phase: number;
}

export default function MagicalEntranceLoader({
  language,
  targetRoomLabel = null,
  durationMs = 3000,
  onLanguageChange,
  onFinish,
}: MagicalEntranceLoaderProps) {
  const [progress, setProgress] = useState(4);
  const [bursting, setBursting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const finishedRef = useRef(false);
  const isTe = language === 'te';

  // Progress timer + warm light burst exit
  useEffect(() => {
    const start = performance.now();
    const interval = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setProgress(pct);
      if (pct >= 100 && !finishedRef.current) {
        finishedRef.current = true;
        window.clearInterval(interval);
        setBursting(true);
        window.setTimeout(onFinish, 360);
      }
    }, 32);
    return () => window.clearInterval(interval);
  }, [durationMs, onFinish]);

  // Real additive-blended glowing fireflies, portal energy arcs & stardust canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const hues = ['#5EEAD4', '#38BDF8', '#C084FC', '#FDE047', '#F472B6'];
    const particles: SparkParticle[] = Array.from({ length: 68 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(0.35 + Math.random() * 0.85),
      radius: 1.6 + Math.random() * 3.8,
      hue: hues[i % hues.length],
      alpha: 0.35 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    const draw = () => {
      t += 0.025;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w / 2;
      const cy = h / 2 - 20;

      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Volumetric glowing radial beams behind the portal
      for (let r = 0; r < 6; r++) {
        const angle = t * 0.16 + (r / 6) * Math.PI * 2;
        const x2 = cx + Math.cos(angle) * Math.max(w, h) * 0.65;
        const y2 = cy + Math.sin(angle) * Math.max(w, h) * 0.65;
        const rayGrad = ctx.createLinearGradient(cx, cy, x2, y2);
        rayGrad.addColorStop(0, r % 2 === 0 ? 'rgba(94, 234, 212, 0.14)' : 'rgba(192, 132, 252, 0.13)');
        rayGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.04)');
        rayGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x2 - 90 * Math.sin(angle), y2 + 90 * Math.cos(angle));
        ctx.lineTo(x2 + 90 * Math.sin(angle), y2 - 90 * Math.cos(angle));
        ctx.closePath();
        ctx.fillStyle = rayGrad;
        ctx.fill();
      }

      // Orbiting luminous magic wisps around the central crest
      for (let k = 0; k < 14; k++) {
        const orbitAngle = t * (k % 2 === 0 ? 1.15 : -0.85) + (k / 14) * Math.PI * 2;
        const orbitR = 115 + Math.sin(t * 1.8 + k) * 26;
        const ox = cx + Math.cos(orbitAngle) * orbitR;
        const oy = cy + Math.sin(orbitAngle) * orbitR * 0.86;
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, 18);
        const col = hues[k % hues.length];
        g.addColorStop(0, '#FFFFFF');
        g.addColorStop(0.35, col);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, 18, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating glowing fireflies / stardust
      for (const p of particles) {
        p.x += p.vx + Math.sin(t + p.phase) * 0.28;
        p.y += p.vy;
        if (p.y < -24) {
          p.y = h + 24;
          p.x = Math.random() * w;
        }
        if (p.x < -24) p.x = w + 24;
        if (p.x > w + 24) p.x = -24;

        const pulse = 0.65 + 0.35 * Math.sin(t * 2.4 + p.phase);
        const glowR = p.radius * 4.5 * pulse;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.3, p.hue);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = p.alpha * pulse;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleEnterNow = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    soundEngine.playSuccess();
    soundEngine.startAmbient();
    setBursting(true);
    window.setTimeout(onFinish, 320);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1028] via-[#121D42] to-[#0D2A3F] p-6 select-none transition-all duration-500 ${
        bursting ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      {/* Multi-layer Glowing Aurora Filters */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[440px] w-[520px] rounded-full bg-[#38BDF8]/30 blur-[110px] mix-blend-screen animate-pulse" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 h-[460px] w-[540px] rounded-full bg-[#C084FC]/28 blur-[120px] mix-blend-screen animate-pulse" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] w-[360px] rounded-full bg-[#2DD4BF]/25 blur-[90px] mix-blend-screen" />

      {/* Live Additive Canvas (Light Rays, Orbiting Wisps & Fireflies) */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" />

      {/* Rotating Sacred Geometry Portal Rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center -translate-y-5">
        <div className="h-[460px] w-[460px] rounded-full border border-cyan-300/30 shadow-[0_0_60px_rgba(56,189,248,0.28)] animate-[spin_22s_linear_infinite]" />
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center -translate-y-5">
        <div className="h-[360px] w-[360px] rounded-full border-2 border-dashed border-teal-300/45 shadow-[0_0_45px_rgba(45,212,191,0.35)] animate-[spin_14s_linear_infinite_reverse]" />
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center -translate-y-5">
        <div className="h-[265px] w-[265px] rounded-full border border-fuchsia-300/40 shadow-[0_0_40px_rgba(192,132,252,0.35)] animate-[spin_9s_linear_infinite]" />
      </div>

      {/* Optional top-right language toggle on opening portal */}
      {onLanguageChange && !targetRoomLabel && (
        <div className="absolute right-5 top-5 z-20 flex items-center gap-1 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md p-1 shadow-lg">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onLanguageChange('en');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              language === 'en'
                ? 'bg-gradient-to-r from-[#2DD4BF] to-[#38BDF8] text-slate-950 shadow-[0_0_15px_rgba(45,212,191,0.6)]'
                : 'text-slate-200 hover:text-white'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onLanguageChange('te');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              language === 'te'
                ? 'bg-gradient-to-r from-[#2DD4BF] to-[#38BDF8] text-slate-950 shadow-[0_0_15px_rgba(45,212,191,0.6)]'
                : 'text-slate-200 hover:text-white'
            }`}
          >
            తెలుగు + EN
          </button>
        </div>
      )}

      {/* Radiant Portal Core & Frosted Glass Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-lg">
        <div className="relative mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-tr from-[#2DD4BF] via-[#38BDF8] to-[#E879F9] p-[3px] shadow-[0_0_55px_rgba(56,189,248,0.75),0_0_110px_rgba(192,132,252,0.45)]">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0D1633]/90 backdrop-blur-md">
            <Sparkles className="h-12 w-12 text-[#5EEAD4] drop-shadow-[0_0_18px_rgba(94,234,212,0.95)] animate-pulse" />
          </div>
          <span className="absolute -top-1 right-3 h-3.5 w-3.5 rounded-full bg-amber-300 shadow-[0_0_16px_#FDE047] animate-bounce" />
          <span className="absolute bottom-2 -left-1 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_16px_#67E8F9] animate-ping" />
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/40 bg-white/10 backdrop-blur-md px-4 py-1 text-xs font-bold text-[#99F6E4] shadow-[0_0_24px_rgba(45,212,191,0.3)]">
          {targetRoomLabel
            ? isTe
              ? 'మాయాజాల గది ద్వారం తెరుచుకుంటోంది...'
              : 'Opening Glowing Room Gateway...'
            : isTe
            ? 'మాయాజాల కెరీర్ ప్రపంచానికి స్వాగతం'
            : 'Magical Career World Gateway'}
        </span>

        <h1 className="mt-3.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#A5F3FC] to-[#F5D0FE] drop-shadow-[0_4px_24px_rgba(56,189,248,0.45)]">
          {targetRoomLabel
            ? isTe
              ? `${targetRoomLabel} లోకి ప్రవేశం`
              : `Entering ${targetRoomLabel}`
            : 'FutureMe World'}
        </h1>

        <p className="mt-2.5 text-sm text-cyan-100/85 leading-relaxed max-w-md drop-shadow-xs">
          {targetRoomLabel
            ? isTe
              ? 'వెలుగులు విరజిమ్మే మీ గదిలోకి అడుగుపెట్టండి—మెయిన్ గైడ్ & సహోద్యోగులు మీ కోసం వేచి ఉన్నారు...'
              : 'Stepping through the glowing portal into your 3D room—your guide and teammates are waiting inside...'
            : isTe
            ? 'ప్రకాశవంతమైన 3D కెరీర్ గదుల్లోకి అడుగుపెట్టండి, నిజమైన కథలాగా మాట్లాడండి, AI దృశ్యాలు చూడండి!'
            : 'Step through the portal into glowing 3D career rooms, talk face-to-face like an interactive story, and create live AI scenes.'}
        </p>

        {/* Glowing Energy Progress Bar */}
        <div className="mt-7 w-72 sm:w-84">
          <div className="flex items-center justify-between text-[11px] font-bold text-cyan-100/85 mb-1.5">
            <span>
              {isTe ? 'మాయాజాల ప్రపంచం లోడ్ అవుతోంది...' : 'Illuminating Magical World...'}
            </span>
            <span className="text-[#5EEAD4] tabular-nums drop-shadow-[0_0_8px_rgba(94,234,212,0.8)]">
              {progress}%
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-white/10 border border-cyan-300/35 backdrop-blur-sm p-0.5 shadow-[0_0_25px_rgba(56,189,248,0.25)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2DD4BF] via-[#38BDF8] to-[#E879F9] shadow-[0_0_16px_rgba(94,234,212,0.95)] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleEnterNow}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2DD4BF] via-[#38BDF8] to-[#A855F7] hover:brightness-110 px-6 py-2.5 text-xs font-extrabold text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.65)] transition-all cursor-pointer"
        >
          <Volume2 className="h-4 w-4" />
          {targetRoomLabel
            ? isTe
              ? 'ఇప్పుడే గదిలోకి వెళ్ళండి'
              : 'Step Through Portal'
            : isTe
            ? 'మాయాజాల లోకంలోకి వెళ్ళండి'
            : 'Enter Magical World'}
        </button>
      </div>
    </div>
  );
}
