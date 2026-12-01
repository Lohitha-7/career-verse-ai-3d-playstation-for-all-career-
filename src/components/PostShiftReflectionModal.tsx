import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { DISTRICTS } from '../data/careerKnowledge';
import type { LanguageMode, ReflectionRating, ShiftResult } from '../types/career';

interface PostShiftReflectionModalProps {
  shiftResult: ShiftResult;
  language: LanguageMode;
  onSave: (rating: ReflectionRating) => void;
}

export default function PostShiftReflectionModal({
  shiftResult,
  language,
  onSave,
}: PostShiftReflectionModalProps) {
  const isTe = language === 'te';
  const district = DISTRICTS[shiftResult.careerId];
  const [engagement, setEngagement] = useState(4);
  const [naturalFlow, setNaturalFlow] = useState(4);
  const [longTermFit, setLongTermFit] = useState<'yes' | 'maybe' | 'no'>('yes');

  const handleSave = () => {
    soundEngine.playSuccess();
    onSave({
      careerId: shiftResult.careerId,
      engagement,
      naturalFlow,
      longTermFit,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 p-4 overflow-y-auto custom-scroll">
      <div className="w-full max-w-xl rounded-2xl border border-slate-700 bg-[#091124] p-6 shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <p className="text-xs font-semibold" style={{ color: district.color }}>
              {isTe ? 'షిఫ్ట్ పూర్తయింది' : 'Shift Complete'} · {district.shortName}
            </p>
            <h2 className="text-xl font-bold text-slate-50 mt-0.5">
              {isTe ? 'మీ తక్షణ అనుభూతి (Gut-Check)' : 'Immediate Post-Shift Gut-Check'}
            </h2>
          </div>
          <div className="text-right">
            <span className="block text-[11px] text-slate-400">{isTe ? 'షిఫ్ట్ స్కోర్' : 'Shift Score'}</span>
            <span className="font-mono text-2xl font-bold text-[#00F5D4]">{shiftResult.score}/100</span>
          </div>
        </div>

        <p className="text-xs text-slate-300 bg-slate-900/70 rounded-xl border border-slate-800 p-3">
          {shiftResult.summary}
        </p>

        {/* Q1: Engagement */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-slate-100">
            1. {isTe ? 'ఆ 60 సెకన్లు ఒత్తిడిగా కాకుండా సహజంగా గడిచిపోయాయా?' : 'Did those 60 seconds fly by without feeling forced?'}
          </p>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setEngagement(n);
                }}
                className={`py-2.5 rounded-lg border font-mono text-sm font-bold cursor-pointer ${
                  engagement === n
                    ? 'border-[#00F5D4] bg-[#00F5D4]/15 text-[#00F5D4]'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Q2: Natural Flow */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-slate-100">
            2. {isTe ? 'ఈ తరహా సమస్యలను పరిష్కరించడం మీ మెదడుకు సహజంగా అనిపించిందా?' : 'Did solving this type of problem feel natural to your brain?'}
          </p>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setNaturalFlow(n);
                }}
                className={`py-2.5 rounded-lg border font-mono text-sm font-bold cursor-pointer ${
                  naturalFlow === n
                    ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#38BDF8]'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Q3: Long-Term Stamina */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-slate-100">
            3. {isTe ? 'దీని కంటే కఠినమైన పనులను ప్రతీరోజూ చేయడాన్ని మీరు ఊహించగలరా?' : 'Could you imagine doing tougher versions of this every day?'}
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {(
              [
                { id: 'yes', labelEn: 'Yes', labelTe: 'అవును' },
                { id: 'maybe', labelEn: 'Maybe', labelTe: 'బహుశా' },
                { id: 'no', labelEn: 'No', labelTe: 'కాదు' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setLongTermFit(opt.id);
                }}
                className={`py-2.5 rounded-lg border text-xs font-bold cursor-pointer ${
                  longTermFit === opt.id
                    ? 'border-[#00F5D4] bg-[#00F5D4]/15 text-[#00F5D4]'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                {isTe ? opt.labelTe : opt.labelEn}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="w-full py-3 rounded-xl bg-[#00F5D4] hover:bg-[#14FFDF] text-[#060B19] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          {isTe ? 'రిపోర్ట్‌లో సేవ్ చేయి' : 'Save Reflection & View Progress'}
        </button>
      </div>
    </div>
  );
}
