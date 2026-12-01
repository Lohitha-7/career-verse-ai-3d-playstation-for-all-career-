import { useState } from 'react';
import { Download, Film, ImagePlus, Loader2, Sparkles } from 'lucide-react';
import { DISTRICTS } from '../data/careerKnowledge';
import type { CareerId, LanguageMode } from '../types/career';

interface VideoVisionStudioProps {
  initialCareer: CareerId;
  language: LanguageMode;
}

const MOTION_PRESETS: Record<CareerId, string> = {
  software: 'Smooth cinematic dolly around the person standing confidently at a futuristic software engineering command desk with glowing code monitors, subtle atmospheric light.',
  datascience: 'Subtle cinematic camera push-in inside a sleek analytics laboratory with holographic trend charts floating cleanly beside the subject.',
  doctor: 'Steady hospital corridor-to-surgical-suite lighting reveal with calm professional focus, subtle ambient light shift and natural breathing motion.',
  civil: 'Golden-hour architectural sweep revealing the subject inspecting an impressive modern cable-stayed bridge blueprint and skyline.',
  mechanical: 'Precision robotics lab lighting sweep as precision robotic arms move smoothly in the background behind the subject.',
  cybersecurity: 'Moody blue-cyan Security Operations Center glow with gentle parallax motion across live security defense displays.',
  teacher: 'Warm sunlight streaming across a vibrant modern interactive classroom as the educator gestures welcomingly toward students.',
  architect: 'Clean studio architectural lighting pan across translucent 3D building massing models and sunlit glass drafts.',
  entrepreneur: 'Dynamic founder studio camera push-in inside a modern startup workspace with whiteboard sketches and city skyline twilight.',
  lawyer: 'Dignified courtroom-and-chambers lighting pan with warm oak architectural panels and calm poised movement.',
  ai_engineer: 'Crisp sunlit AI research studio camera push-in with glowing holographic vector graphs and clean server rack lights behind the subject.',
  uiux: 'Warm boutique design studio dolly revealing tactile color palettes, mobile prototype frames, and crisp daylight shadows.',
  finance: 'Sharp executive financial advisory floor pan with clean glass reflections and structured treasury display charts.',
  marketing: 'Vibrant creative agency studio sweep with warm softbox rim lighting and dynamic campaign storyboards.',
};

export default function VideoVisionStudio({ initialCareer, language }: VideoVisionStudioProps) {
  const isTe = language === 'te';
  const [careerId, setCareerId] = useState<CareerId>(initialCareer);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [prompt, setPrompt] = useState(MOTION_PRESETS[initialCareer]);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/png');
  const [generating, setGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setVideoSrc(null);
    setMimeType(file.type || 'image/png');

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCareerChange = (nextCareer: CareerId) => {
    setCareerId(nextCareer);
    setPrompt(MOTION_PRESETS[nextCareer]);
  };

  const handleGenerateVideo = async () => {
    if (!imageDataUrl) {
      setErrorMsg(isTe ? 'ముందుగా ఒక ఫోటో అప్‌లోడ్ చేయండి.' : 'Please upload a photo first.');
      return;
    }
    setGenerating(true);
    setErrorMsg(null);
    setVideoSrc(null);

    try {
      const response = await fetch('/api/animate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imageDataUrl,
          mimeType,
          prompt,
          aspectRatio,
        }),
      });

      const data = (await response.json()) as {
        videoBase64?: string | null;
        videoUri?: string | null;
        mimeType?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || `Request failed with status ${response.status}`);
      }

      if (data.videoBase64) {
        setVideoSrc(`data:${data.mimeType || 'video/mp4'};base64,${data.videoBase64}`);
      } else if (data.videoUri) {
        setVideoSrc(data.videoUri);
      } else {
        throw new Error('No video output was returned.');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#080F22] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F59E0B]">
            <Film className="w-4 h-4" />
            <span>{isTe ? 'ఫోటో నుండి వీడియో స్టూడియో' : 'FutureMe Photo-to-Video Animation Studio'}</span>
          </div>
          <h3 className="text-xl font-bold text-slate-50">
            {isTe ? 'మీ ఫోటోను కెరీర్ సీన్ వీడియోగా మార్చండి' : 'Animate Your Photo Into a Career Scene'}
          </h3>
          <p className="text-xs text-slate-400">
            {isTe
              ? 'ఫోటో అప్‌లోడ్ చేసి 16:9 లేదా 9:16 ఫార్మాట్‌లో కెరీర్ మోషన్ వీడియో రూపొందించండి.'
              : 'Upload a portrait or workplace image, choose 16:9 landscape or 9:16 vertical, and animate it into a video clip.'}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
          <button
            type="button"
            onClick={() => setAspectRatio('16:9')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap ${
              aspectRatio === '16:9' ? 'bg-slate-800 text-[#00F5D4]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            16:9 Landscape
          </button>
          <button
            type="button"
            onClick={() => setAspectRatio('9:16')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap ${
              aspectRatio === '9:16' ? 'bg-slate-800 text-[#00F5D4]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            9:16 Portrait
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Upload + Controls */}
        <div className="lg:col-span-6 space-y-4">
          <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-[#050A16] hover:border-[#00F5D4]/60 p-5 cursor-pointer transition-colors">
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            {imageDataUrl ? (
              <div className="w-full space-y-2 text-center">
                <img
                  src={imageDataUrl}
                  alt="Uploaded reference frame"
                  className="max-h-44 mx-auto rounded-lg object-contain border border-slate-800"
                />
                <span className="block text-[11px] text-[#00F5D4] font-semibold">
                  {isTe ? 'వేరే ఫోటో ఎంచుకోవడానికి క్లిక్ చేయండి' : 'Click to replace uploaded photo'}
                </span>
              </div>
            ) : (
              <div className="text-center space-y-2 py-3">
                <ImagePlus className="w-7 h-7 text-[#00F5D4] mx-auto" />
                <p className="text-xs font-semibold text-slate-200">
                  {isTe ? 'ఫోటో అప్‌లోడ్ చేయండి (PNG / JPG / WebP)' : 'Upload Reference Photo (PNG / JPG / WebP)'}
                </p>
                <p className="text-[11px] text-slate-400">
                  {isTe ? 'ఈ ఫోటో ఆధారంగా యానిమేటెడ్ వీడియో తయారవుతుంది' : 'Used as the opening visual frame for animation'}
                </p>
              </div>
            )}
          </label>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300">
              {isTe ? 'కెరీర్ సీన్ ప్రీసెట్' : 'Career Scene Preset'}
            </label>
            <select
              value={careerId}
              onChange={(e) => handleCareerChange(e.target.value as CareerId)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-100 focus:border-[#00F5D4] focus:outline-none"
            >
              {(Object.keys(DISTRICTS) as CareerId[]).map((id) => (
                <option key={id} value={id}>
                  {DISTRICTS[id].shortName} — {DISTRICTS[id].companyName}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300">
              {isTe ? 'మోషన్ & సీన్ వివరణ' : 'Motion & Scene Direction'}
            </label>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3 text-xs text-slate-100 placeholder-slate-500 focus:border-[#00F5D4] focus:outline-none"
            />
          </div>

          <button
            type="button"
            disabled={generating || !imageDataUrl}
            onClick={handleGenerateVideo}
            className="w-full py-3 px-4 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] disabled:opacity-50 text-[#060B19] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {isTe ? 'వీడియో తయారవుతోంది...' : 'Animating Video Scene...'}
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                {isTe ? `ఫోటోను ${aspectRatio} వీడియోగా మార్చు` : `Animate Photo (${aspectRatio})`}
              </>
            )}
          </button>
        </div>

        {/* Right: Video Preview / Output */}
        <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-[#050A16] p-4 flex flex-col items-center justify-center min-h-[290px] space-y-3">
          {errorMsg && (
            <div className="w-full rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-200 leading-relaxed">
              {errorMsg}
            </div>
          )}

          {videoSrc ? (
            <div className="w-full space-y-3 flex flex-col items-center">
              <video
                src={videoSrc}
                controls
                autoPlay
                loop
                playsInline
                className={`rounded-xl border border-slate-700 bg-black ${
                  aspectRatio === '9:16' ? 'h-80 aspect-[9/16]' : 'w-full aspect-video'
                }`}
              />
              <a
                href={videoSrc}
                download={`FutureMe_${careerId}_${aspectRatio.replace(':', 'x')}.mp4`}
                className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                {isTe ? 'వీడియో డౌన్‌లోడ్ చేయి' : 'Download MP4'}
              </a>
            </div>
          ) : (
            <div className="text-center space-y-2 max-w-xs">
              <Film className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="text-xs font-semibold text-slate-300">
                {generating
                  ? isTe
                    ? 'దయచేసి వేచి ఉండండి — హై-క్వాలిటీ వీడియో రూపొందించబడుతోంది...'
                    : 'Generating animated career video scene...'
                  : isTe
                  ? 'వీడియో ప్రివ్యూ ఇక్కడ కనిపిస్తుంది'
                  : 'Generated video preview will appear here'}
              </p>
              <p className="text-[11px] text-slate-500">
                Aspect ratio: <span className="font-mono text-slate-300">{aspectRatio}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
