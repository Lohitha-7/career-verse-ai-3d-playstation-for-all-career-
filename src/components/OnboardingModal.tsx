import { useEffect, useState } from 'react';
import { Sparkles, UserCheck, Volume2 } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { AVATARS, DISTRICTS } from '../data/careerKnowledge';
import type { AvatarGender, CareerId, LanguageMode, UserProfile } from '../types/career';

interface OnboardingModalProps {
  initialProfile: UserProfile;
  onComplete: (profile: UserProfile) => void;
}

const OUTFIT_COLORS = [
  { label: 'Ocean Blue', value: '#2563EB' },
  { label: 'Teal Studio', value: '#0D9488' },
  { label: 'Amber Ochre', value: '#D97706' },
  { label: 'Berry Plum', value: '#9333EA' },
  { label: 'Warm Slate', value: '#334155' },
];

export default function OnboardingModal({ initialProfile, onComplete }: OnboardingModalProps) {
  const [name, setName] = useState(initialProfile.name || '');
  const [targetCareer, setTargetCareer] = useState<CareerId>(
    initialProfile.targetCareer === 'unsure' ? 'software' : initialProfile.targetCareer
  );
  const [gender, setGender] = useState<AvatarGender>(initialProfile.gender);
  const [jacketColor, setJacketColor] = useState(
    initialProfile.jacketColor === '#0F3B4C' ? '#0D9488' : initialProfile.jacketColor
  );
  const [language, setLanguage] = useState<LanguageMode>(initialProfile.language);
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
      ? 'మీ డ్రీమ్ కెరీర్ ఏమిటో ఎంచుకోండి! మీరు ఎంచుకున్న ఆ ఒక్క కెరీర్ 3D గది మాత్రమే తెరుచుకుంటుంది. లోపల గైడ్ మరియు సహోద్యోగులతో నిజమైన కథలాగా మాట్లాడుతూ, గేమ్‌లాగా ఆ రోల్‌ను అనుభవించండి!'
      : 'What is your Dream Career? Pick the one career you want to experience — only that interactive 3D room opens, where you can talk face-to-face like an animated story and play hands-on like a game!';
    setNarrating(true);
    soundEngine.speakText(script, {
      language,
      pitch: 1.0,
      rate: 0.99,
      onEnd: () => setNarrating(false),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.stopSpeech();
    soundEngine.playSuccess();
    soundEngine.startAmbient();
    onComplete({
      name: name.trim() || 'Explorer',
      stage: initialProfile.stage || 'college',
      targetCareer,
      gender,
      jacketColor,
      visorColor: jacketColor,
      language,
      onboarded: true,
    });
  };

  const selectedDistrict = DISTRICTS[targetCareer];
  const selectedGuide = Object.values(AVATARS).find((a) => a.districtId === targetCareer);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-[#EAF1FB] via-[#F7FAFF] to-[#E6F7F4] p-3 sm:p-6 overflow-y-auto custom-scroll">
      <div className="w-full max-w-4xl rounded-3xl border border-slate-200 bg-white/95 p-5 sm:p-7 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
        {/* Clean Header: "What is your Dream Career?" + Audio Intro + Language */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#0D9488]">
              {isTe ? 'ఫ్యూచర్‌మీ (FutureMe) · డ్రీమ్ కెరీర్ స్టోరీ రూమ్' : 'FutureMe · Dream Career World'}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {isTe ? 'మీ డ్రీమ్ కెరీర్ ఏమిటి?' : 'What is your Dream Career?'}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              {isTe
                ? 'ఒక్క కెరీర్ ఎంచుకోండి — ఆ ఒక్క 3D గది మాత్రమే ఓపెన్ అవుతుంది.'
                : 'Choose one career below — only that interactive 3D story room will open.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePlayIntro}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                narrating
                  ? 'border-[#0D9488] bg-teal-50 text-[#0D9488]'
                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              {narrating ? (isTe ? 'వినిపిస్తోంది...' : 'Playing...') : isTe ? 'విను' : 'Listen'}
            </button>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  soundEngine.stopSpeech();
                  setNarrating(false);
                  setLanguage('en');
                }}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  language === 'en'
                    ? 'bg-white text-[#0D9488] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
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
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  language === 'te'
                    ? 'bg-white text-[#0D9488] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                తెలుగు + EN
              </button>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left column: Pick ONE Dream Career */}
          <div className="lg:col-span-7 space-y-3">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              {isTe ? 'మీ డ్రీమ్ కెరీర్‌ను ఎంచుకోండి:' : 'Select Your Dream Career:'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto custom-scroll pr-1">
              {(Object.keys(DISTRICTS) as CareerId[]).map((id) => {
                const d = DISTRICTS[id];
                const guide = Object.values(AVATARS).find((a) => a.districtId === id);
                const active = targetCareer === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setTargetCareer(id);
                    }}
                    className={`text-left rounded-2xl border p-3 transition-all cursor-pointer ${
                      active
                        ? 'border-[#0D9488] bg-teal-50/80 text-slate-900 ring-2 ring-[#0D9488]/20 shadow-sm'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold">{isTe ? d.nameTe : d.shortName}</span>
                      <span
                        className="inline-block w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: d.color }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500 line-clamp-1">
                      {d.companyName} {guide ? `· Guide: ${guide.name}` : ''}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: Selected Room Preview + Character Style + Enter Button */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5 space-y-4">
            <div className="space-y-3.5">
              {/* Selected Career Room Card */}
              <div className="rounded-xl border border-teal-200 bg-white p-3.5 shadow-xs space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                    {isTe ? 'మీరు ప్రవేశించే గది' : 'Room Opening For You'}
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: selectedDistrict.color }}
                  />
                </div>
                <p className="text-base font-extrabold text-slate-900">
                  {isTe ? selectedDistrict.nameTe : selectedDistrict.nameEn}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {isTe
                    ? `${selectedGuide?.name ?? 'మెయిన్ గైడ్'} & సహోద్యోగులతో నిజమైన కథలాగా మాట్లాడి, టాస్క్ & గేమ్ ఆడండి.`
                    : `Meet ${selectedGuide?.name ?? 'your Guide'} & room teammates face-to-face, hear animated story scenes, and play real role challenges.`}
                </p>
              </div>

              <div>
                <label htmlFor="cv-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  {isTe ? 'మీ పేరు (ఐచ్ఛికం)' : 'Your Name (Optional)'}
                </label>
                <input
                  id="cv-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isTe ? 'ఉదా: అర్జున్ / అనన్య' : 'e.g., Arjun / Ananya'}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-[#0D9488]" />
                    {isTe ? 'మీ అవతార్' : 'Your Avatar'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setGender('male');
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                        gender === 'male'
                          ? 'border-[#0D9488] bg-teal-50 text-teal-900'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {isTe ? 'పురుషుడు' : 'Male'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setGender('female');
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                        gender === 'female'
                          ? 'border-[#0D9488] bg-teal-50 text-teal-900'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {isTe ? 'మహిళ' : 'Female'}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] font-semibold text-slate-600">
                    {isTe ? 'రంగు:' : 'Outfit:'}
                  </span>
                  <div className="flex items-center gap-2">
                    {OUTFIT_COLORS.map((c) => (
                      <button
                        key={c.value}
                        type="button"
                        title={c.label}
                        onClick={() => {
                          soundEngine.playClick();
                          setJacketColor(c.value);
                        }}
                        className={`w-6 h-6 rounded-lg border-2 cursor-pointer transition-transform ${
                          jacketColor === c.value ? 'border-slate-900 scale-110 shadow-sm' : 'border-white shadow-xs'
                        }`}
                        style={{ backgroundColor: c.value }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#0284C7] hover:opacity-95 text-white font-bold text-sm shadow-md transition-opacity flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              {isTe
                ? `${selectedDistrict.shortName} గదిలోకి ప్రవేశించండి`
                : `Enter ${selectedDistrict.shortName} Room`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
