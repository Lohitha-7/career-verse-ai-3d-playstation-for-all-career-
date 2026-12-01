import { useEffect, useState } from 'react';
import { ArrowRight, Compass, Globe2, Play, Sparkles, Theater, Volume2 } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import type { LanguageMode } from '../types/career';

interface FutureMeIntroModalProps {
  initialLanguage: LanguageMode;
  onContinue: (language: LanguageMode) => void;
}

export default function FutureMeIntroModal({
  initialLanguage,
  onContinue,
}: FutureMeIntroModalProps) {
  const [language, setLanguage] = useState<LanguageMode>(initialLanguage);
  const [narrating, setNarrating] = useState(false);
  const isTe = language === 'te';

  useEffect(() => {
    return () => {
      soundEngine.stopSpeech();
    };
  }, []);

  const handlePlayIntro = () => {
    soundEngine.playClick();
    soundEngine.startAmbient();
    const script = isTe
      ? 'ఫ్యూచర్ మీ కు స్వాగతం! ఏదైనా కెరీర్‌ను ఎంచుకుని సంవత్సరాలు గడిపే ముందు, నేరుగా ఆ రంగం 3D ప్రపంచంలోకి వెళ్ళి నిజమైన పరిస్థితులను జీవించి చూడండి. టీచర్‌గా క్లాస్ చెప్పడం, డాక్టర్‌గా ఆపరేషన్ థియేటర్ సంక్షోభం ఎదుర్కోవడం, కోర్టులో వాదించడం లాంటి సీన్లు ఆడి మీకు నిజంగా ఏ కెరీర్ సరిపోతుందో తెలుసుకోండి.'
      : 'Welcome to FutureMe! Before committing years to a career path, step directly inside realistic 3D workplaces, play real workday scenes like teaching a class or handling a hospital operation, talk with live voice mentors, and discover what truly fits you.';
    setNarrating(true);
    soundEngine.speakText(script, {
      language,
      pitch: 1.0,
      rate: 0.98,
      onEnd: () => setNarrating(false),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050A17] p-4 sm:p-6 overflow-y-auto custom-scroll">
      <div className="w-full max-w-4xl rounded-3xl border border-slate-800 bg-[#0A1123] p-6 sm:p-9 shadow-2xl space-y-7">
        {/* Top Row: Brand & Language */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#00F5D4]/15 border border-[#00F5D4]/40 flex items-center justify-center text-[#00F5D4]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xl font-extrabold tracking-tight text-slate-50">FutureMe</span>
              <span className="block text-[11px] font-medium text-[#00F5D4]">
                {isTe ? '3D కెరీర్ & లైఫ్ సీన్ సిమ్యులేటర్' : '3D Career & Life Scene Simulator'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                soundEngine.stopSpeech();
                setNarrating(false);
                setLanguage('en');
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                language === 'en' ? 'bg-slate-800 text-[#00F5D4]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                soundEngine.stopSpeech();
                setNarrating(false);
                setLanguage('te');
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                language === 'te' ? 'bg-slate-800 text-[#00F5D4]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              తెలుగు + English
            </button>
          </div>
        </div>

        {/* Hero Copy + Animated Visual Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-50 leading-tight">
              {isTe
                ? 'మీ భవిష్యత్తును ఊహించకండి — ముందు ఆ రంగంలోకి వెళ్ళి జీవించి చూడండి.'
                : 'Don’t Just Guess Your Future — Step Inside & Live the Scene First.'}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {isTe
                ? 'మీరు ఎంచుకున్న కెరీర్ ఫీల్డ్‌లోకి నేరుగా ప్రవేశించి, టీచర్‌గా క్లాస్ చెప్పడం, డాక్టర్‌గా ఆపరేషన్ థియేటర్‌లో నిర్ణయాలు తీసుకోవడం, కోర్టులో వాదించడం లేదా సాఫ్ట్‌వేర్ వార్-రూమ్‌ను నడపడం ద్వారా మీకు నిజంగా ఏ మార్గం సరిపోతుందో తెలుసుకోండి.'
                : 'Choose any field—Software, Data Science, Doctor, Teacher, Civil, Mechanical, Cyber, Architect, Entrepreneur, or Lawyer—step straight into its 3D world, act out real scenarios, and test if the daily reality truly excites you.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.stopSpeech();
                  soundEngine.playSuccess();
                  soundEngine.startAmbient();
                  onContinue(language);
                }}
                className="px-6 py-3.5 rounded-xl bg-[#00F5D4] hover:bg-[#14FFDF] text-[#060B19] text-sm font-bold flex items-center gap-2 cursor-pointer"
              >
                {isTe ? 'నా కెరీర్ ఫీల్డ్ ఎంచుకోండి' : 'Choose My Future Field'}
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handlePlayIntro}
                className={`px-4 py-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                  narrating
                    ? 'border-[#00F5D4] bg-[#00F5D4]/15 text-[#00F5D4]'
                    : 'border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200'
                }`}
              >
                <Volume2 className="w-4 h-4" />
                {narrating
                  ? isTe
                    ? 'పరిచయం వినిపిస్తోంది...'
                    : 'Playing Intro...'
                  : isTe
                  ? 'తెలుగు ఇంట్రో వినండి'
                  : 'Listen to FutureMe Intro'}
              </button>
            </div>
          </div>

          {/* Crisp SVG Scene Illustration */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#060B19] p-5">
            <svg viewBox="0 0 320 220" className="w-full h-auto">
              <defs>
                <radialGradient id="fmGlow" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#00F5D4" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#060B19" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="320" height="220" rx="14" fill="#060B19" />
              <circle cx="160" cy="110" r="95" fill="url(#fmGlow)" />
              {/* Horizon grid lines */}
              <path d="M20 175 L300 175 M55 150 L265 150 M160 35 L160 190" stroke="#1E293B" strokeWidth="1.2" />
              {/* Portal ring */}
              <circle cx="160" cy="108" r="52" fill="none" stroke="#00F5D4" strokeWidth="2.5" strokeDasharray="8 5" />
              <circle cx="160" cy="108" r="36" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
              {/* Stylized Explorer silhouette */}
              <circle cx="160" cy="95" r="10" fill="#E2E8F0" />
              <rect x="148" y="108" width="24" height="32" rx="7" fill="#0F3B4C" stroke="#00F5D4" strokeWidth="1.5" />
              {/* Orbiting Career Scene Nodes */}
              <circle cx="72" cy="68" r="16" fill="#0B1328" stroke="#10B981" strokeWidth="2" />
              <text x="72" y="72" textAnchor="middle" fill="#10B981" fontSize="9" fontWeight="bold">OR</text>
              <circle cx="248" cy="68" r="16" fill="#0B1328" stroke="#FBBF24" strokeWidth="2" />
              <text x="248" y="72" textAnchor="middle" fill="#FBBF24" fontSize="9" fontWeight="bold">CLASS</text>
              <circle cx="62" cy="150" r="16" fill="#0B1328" stroke="#818CF8" strokeWidth="2" />
              <text x="62" y="154" textAnchor="middle" fill="#818CF8" fontSize="9" fontWeight="bold">COURT</text>
              <circle cx="258" cy="150" r="16" fill="#0B1328" stroke="#38BDF8" strokeWidth="2" />
              <text x="258" y="154" textAnchor="middle" fill="#38BDF8" fontSize="9" fontWeight="bold">LAB</text>
              <text x="160" y="205" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="600">
                10 Live 3D Worlds · Real Scenes · FutureMe Verdict
              </text>
            </svg>
          </div>
        </div>

        {/* 3 Clean Feature Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-800/80">
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-1.5">
            <Compass className="w-4 h-4 text-[#00F5D4]" />
            <h2 className="text-sm font-bold text-slate-100">
              {isTe ? 'ఎంచుకున్న ఫీల్డ్‌లోకి డైరెక్ట్ ఎంట్రీ' : 'Enter Your Field Directly'}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isTe
                ? 'మీరు ఎంచుకున్న కెరీర్ ఆఫీస్, ఆసుపత్రి లేదా క్లాస్‌రూమ్‌లోకి నేరుగా అడుగుపెట్టి లోపల అన్వేషించండి.'
                : 'Step straight into the 3D workplace you picked and walk up to desks, rigs, classrooms, or court benches.'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-1.5">
            <Theater className="w-4 h-4 text-[#FBBF24]" />
            <h2 className="text-sm font-bold text-slate-100">
              {isTe ? 'ప్రతి కెరీర్‌లో లైవ్ సీన్లు' : 'Playable Workday Scenes'}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isTe
                ? 'టీచర్‌గా క్లాస్ చెప్పడం, డాక్టర్‌గా ఆపరేషన్ చేయడం, లాయర్‌గా వాదించడం లాంటి నిజమైన సీన్లు ఆడండి.'
                : 'Act out 3-beat scenes—teaching confused students, controlling an OR bleed, or winning a courtroom objection.'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-1.5">
            <Globe2 className="w-4 h-4 text-[#38BDF8]" />
            <h2 className="text-sm font-bold text-slate-100">
              {isTe ? 'వాయిస్ మెంటర్లు & రిపోర్ట్' : 'Bilingual Mentors & Verdict'}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isTe
                ? '10 మంది మెంటర్లతో తెలుగు లేదా ఇంగ్లీష్‌లో మాట్లాడి, 60s షిఫ్ట్ తర్వాత మీ ఫ్యూచర్‌మీ రిపోర్ట్ పొందండి.'
                : 'Converse face-to-face with 10 mentors, pass 60-second pressure shifts, and see whether the role truly fits.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
