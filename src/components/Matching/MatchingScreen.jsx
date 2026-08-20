import React, { useState } from 'react';
import {
  HeartHandshake,
  Sparkles,
  User,
  Calendar,
  Clock,
  MapPin,
  Flame,
  ShieldCheck,
  CheckCircle,
  Share2,
  Copy,
  ChevronDown,
  ChevronUp,
  Award,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { calculateAshtakootMatching } from '../../utils/ashtakootEngine';
import { SAMPLE_PROFILES } from '../../data/sampleProfiles';

export default function MatchingScreen({ profile }) {
  const [boyDetails, setBoyDetails] = useState({
    name: profile?.name || 'Sagar Mapari',
    dob: profile?.dob || '1998-05-15',
    time: profile?.time || '08:45',
    place: profile?.place || 'Pune, Maharashtra, India'
  });

  const [girlDetails, setGirlDetails] = useState({
    name: 'Priya Sharma',
    dob: '1999-10-22',
    time: '14:30',
    place: 'Mumbai, Maharashtra, India'
  });

  const [matchResult, setMatchResult] = useState(() => calculateAshtakootMatching(boyDetails, girlDetails));
  const [expandedKoot, setExpandedKoot] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCalculate = (e) => {
    e.preventDefault();
    const res = calculateAshtakootMatching(boyDetails, girlDetails);
    setMatchResult(res);

    if (res.totalScore >= 18) {
      try {
        confetti({ particleCount: 80, spread: 90, origin: { y: 0.6 } });
      } catch (err) {}
    }
  };

  const handleFillPartner = (sample) => {
    setGirlDetails({
      name: sample.name,
      dob: sample.dob,
      time: sample.time,
      place: sample.place
    });
  };

  const handleCopySummary = () => {
    const text = `🪐 AstroLive Ashtakoot Kundali Match Report\n💑 ${boyDetails.name} & ${girlDetails.name}\n✨ Guna Score: ${matchResult.totalScore}/36 (${matchResult.percentage}%)\n🏅 Status: ${matchResult.status}\n🛡️ Manglik: ${matchResult.manglikMatch ? 'Compatible' : 'Remedies Required'}\n📖 ${matchResult.recommendation}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <section className="p-8 rounded-[3rem] bg-gradient-to-r from-rose-900/20 via-[#0A0D21] to-[#0A0D21] border border-rose-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-rose-500/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-rose-500/70">Compatibility Analysis</span>
            <h2 className="text-3xl font-black font-heading text-white">Kundali Matching</h2>
            <p className="text-sm text-slate-400 max-w-2xl">
              Vedic Ashtakoot 36-Point Guna Milan evaluates spiritual, emotional, physical, and genetic dimensions of your relationship.
            </p>
          </div>
          <HeartHandshake className="w-16 h-16 text-rose-500/20 hidden lg:block" />
        </div>
      </section>

      {/* Main Matching Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* LEFT: Input Form (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <section className="p-8 rounded-[3rem] bg-[#0A0D21]/80 border border-amber-500/10 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-heading uppercase tracking-widest text-slate-400">Partner Details</h3>
              <div className="flex space-x-1.5 overflow-x-auto pb-1 max-w-[150px] scrollbar-none">
                 {SAMPLE_PROFILES.slice(1, 3).map((s) => (
                    <button key={s.id} onClick={() => handleFillPartner(s)} className="px-2 py-1 rounded-lg bg-slate-900 text-[9px] font-black text-slate-500 hover:text-rose-400 transition cursor-pointer border border-slate-800">
                      + {s.name.split(' ')[0]}
                    </button>
                 ))}
              </div>
            </div>

            <form onSubmit={handleCalculate} className="space-y-5">
               <div className="p-6 rounded-[2rem] bg-slate-900/40 border border-slate-800 space-y-4">
                  <div className="flex items-center space-x-2 text-rose-400 font-black text-xs uppercase tracking-widest">
                    <User className="w-4 h-4" />
                    <span>Bride / Partner</span>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-bold uppercase ml-2">Full Name</label>
                      <input
                        type="text"
                        value={girlDetails.name}
                        onChange={(e) => setGirlDetails({...girlDetails, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-sm text-white focus:outline-none focus:border-rose-500/50 transition"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500 font-bold uppercase ml-2">Date of Birth</label>
                        <input type="date" value={girlDetails.dob} onChange={(e) => setGirlDetails({...girlDetails, dob: e.target.value})} className="w-full px-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-sm text-white focus:outline-none focus:border-rose-500/50 transition" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500 font-bold uppercase ml-2">Time</label>
                        <input type="time" value={girlDetails.time} onChange={(e) => setGirlDetails({...girlDetails, time: e.target.value})} className="w-full px-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-sm text-white focus:outline-none focus:border-rose-500/50 transition" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-bold uppercase ml-2">Birth Place</label>
                      <input type="text" value={girlDetails.place} onChange={(e) => setGirlDetails({...girlDetails, place: e.target.value})} className="w-full px-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-sm text-white focus:outline-none focus:border-rose-500/50 transition" />
                    </div>
                  </div>
               </div>

               <button
                type="submit"
                className="w-full py-4 rounded-[2rem] bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 text-white font-black text-sm transition shadow-[0_0_30px_rgba(244,63,94,0.4)] flex items-center justify-center space-x-3 cursor-pointer"
               >
                 <Sparkles className="w-5 h-5" />
                 <span>Calculate Compatibility</span>
               </button>
            </form>
          </section>
        </div>

        {/* RIGHT: Results & Score (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {matchResult ? (
            <div className="space-y-6 animate-fade-in">
               {/* Score Hero Card */}
               <section className="p-8 rounded-[3rem] bg-[#0F132C]/80 border border-amber-500/20 shadow-2xl relative overflow-hidden group">
                  <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-amber-500/5 rounded-full blur-[60px] pointer-events-none"></div>

                  <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                     {/* Circular Score Visual */}
                     <div className="relative flex items-center justify-center">
                        <div className="w-40 h-40 rounded-full border-4 border-amber-500/20 flex flex-col items-center justify-center bg-slate-900/40 shadow-[0_0_50px_rgba(245,158,11,0.1)]">
                           <span className="text-5xl font-black font-mono text-amber-400">{matchResult.totalScore}</span>
                           <span className="text-[10px] font-black uppercase text-slate-500 tracking-tighter">out of 36 gunas</span>
                        </div>
                        {/* Animated orbit ring */}
                        <div className="absolute inset-0 rounded-full border-t-4 border-amber-500 animate-spin-slow opacity-30"></div>
                     </div>

                     <div className="flex-1 text-center md:text-left space-y-4">
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                           <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border ${matchResult.badgeColor}`}>
                             {matchResult.status}
                           </span>
                           <span className="text-sm font-bold text-slate-300">{matchResult.percentage}% Match Percentage</span>
                        </div>
                        <h4 className="text-lg font-bold text-white leading-snug">{matchResult.recommendation}</h4>

                        <div className="flex justify-center md:justify-start gap-4 pt-2 border-t border-slate-800/60">
                           <div className="text-center md:text-left">
                              <p className="text-[9px] text-slate-500 font-black uppercase">Boy Moon</p>
                              <p className="text-sm font-bold text-amber-500">{matchResult.boyChart.moonRashi.name}</p>
                           </div>
                           <div className="text-center md:text-left">
                              <p className="text-[9px] text-slate-500 font-black uppercase">Girl Moon</p>
                              <p className="text-sm font-bold text-rose-500">{matchResult.girlChart.moonRashi.name}</p>
                           </div>
                        </div>
                     </div>
                  </div>

                  <button
                    onClick={handleCopySummary}
                    className="w-full mt-8 py-3 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/30 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? 'Report Copied!' : 'Copy Compatibility Report'}</span>
                  </button>
               </section>

               {/* Critical Checks & Breakdown */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className={`p-6 rounded-[2.5rem] border-2 ${matchResult.manglikMatch ? 'bg-emerald-900/10 border-emerald-500/30' : 'bg-rose-900/10 border-rose-500/30'}`}>
                     <Flame className={`w-6 h-6 mb-3 ${matchResult.manglikMatch ? 'text-emerald-500' : 'text-rose-500'}`} />
                     <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Manglik Check</h5>
                     <p className="text-sm font-bold text-slate-200">{matchResult.manglikMatch ? 'Balanced Mars Energy' : 'Remedies Recommended'}</p>
                  </div>

                  <div className={`p-6 rounded-[2.5rem] border-2 ${!matchResult.nadiDosha ? 'bg-emerald-900/10 border-emerald-500/30' : 'bg-rose-900/10 border-rose-500/30'}`}>
                     <Award className={`w-6 h-6 mb-3 ${!matchResult.nadiDosha ? 'text-emerald-500' : 'text-rose-500'}`} />
                     <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Nadi Status</h5>
                     <p className="text-sm font-bold text-slate-200">{!matchResult.nadiDosha ? 'Nadi Harmony (8/8)' : 'Nadi Dosha Detected'}</p>
                  </div>
               </div>

               {/* 8-Koot Breakdown Table */}
               <section className="p-8 rounded-[3rem] bg-[#0A0D21]/90 border border-amber-500/10 shadow-xl space-y-4">
                  <h3 className="text-[10px] font-black font-heading uppercase tracking-[0.2em] text-slate-500">Ashtakoot 8-Fold Analysis</h3>
                  <div className="space-y-2">
                     {matchResult.breakdown.map((koot, i) => (
                       <div key={i} className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between group hover:border-amber-500/20 transition">
                          <div className="flex items-center space-x-4">
                             <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition">{i+1}</div>
                             <div>
                                <p className="text-sm font-bold text-slate-200">{koot.name}</p>
                                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{koot.significance}</p>
                             </div>
                          </div>
                          <div className="text-right">
                             <span className={`text-sm font-black font-mono ${koot.obtained === koot.max ? 'text-emerald-400' : 'text-amber-500'}`}>{koot.obtained} / {koot.max}</span>
                          </div>
                       </div>
                     ))}
                  </div>
               </section>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-4 rounded-[3rem] border-2 border-dashed border-slate-800">
               <HeartHandshake className="w-16 h-16 text-slate-800" />
               <div className="space-y-2">
                 <h4 className="text-xl font-bold text-slate-600 font-heading">Waiting for analysis...</h4>
                 <p className="text-sm text-slate-700 max-w-xs">Enter your partner's details to begin the Vedic Guna Milan calculation.</p>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
