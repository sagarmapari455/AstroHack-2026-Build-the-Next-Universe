import React, { useState } from 'react';
import {
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Flame,
  ShieldAlert,
  Edit3,
  Layers,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { HOUSES } from '../../utils/vedicAstrology';

export default function KundaliScreen({
  profile,
  chartData,
  onOpenEditProfile
}) {
  const [chartType, setChartType] = useState('north'); // 'north' | 'south'
  const [selectedHouse, setSelectedHouse] = useState(1);

  const houseDetails = HOUSES.find(h => h.number === selectedHouse) || HOUSES[0];
  const planetsInSelectedHouse = chartData?.housePlacements?.[selectedHouse] || [];

  const renderPlanetBadges = (houseNum) => {
    const list = chartData?.housePlacements?.[houseNum] || [];
    if (list.length === 0) return null;
    return (
      <div className="flex flex-wrap gap-0.5 justify-center items-center">
        {list.map((p, idx) => (
          <span
            key={idx}
            className={`text-[8px] font-bold px-1 py-0.2 rounded font-mono ${
              p.symbol === 'Asc' ? 'bg-amber-400 text-slate-950' :
              p.symbol === 'Mo' ? 'bg-blue-400 text-slate-950' :
              p.symbol === 'Su' ? 'bg-orange-500 text-white' :
              p.symbol === 'Ma' ? 'bg-red-500 text-white' :
              p.symbol === 'Ju' ? 'bg-yellow-400 text-slate-950' :
              p.symbol === 'Ve' ? 'bg-pink-400 text-slate-950' :
              p.symbol === 'Sa' ? 'bg-indigo-600 text-white' :
              'bg-purple-600 text-white'
            }`}
          >
            {p.symbol}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Birth Profile Summary (Horizontal on Desktop) */}
      <section className="p-8 rounded-[3rem] bg-gradient-to-br from-[#121633] via-[#0E122B] to-[#07091A] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-amber-500/70">Janam Kundali Report</span>
            <h2 className="text-3xl font-black font-heading text-white">{profile?.name || 'Sagar Mapari'}</h2>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
               <div className="flex items-center space-x-2"><Calendar className="w-4 h-4 text-amber-500" /><span>{profile?.dob || '1998-05-15'}</span></div>
               <div className="flex items-center space-x-2"><Clock className="w-4 h-4 text-amber-500" /><span>{profile?.time || '08:45 AM'}</span></div>
               <div className="flex items-center space-x-2"><MapPin className="w-4 h-4 text-amber-500" /><span>{profile?.place?.split(',')[0] || 'Pune'}</span></div>
            </div>
          </div>

          <button
            onClick={() => { onOpenEditProfile(); }}
            className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm transition shadow-[0_0_25px_rgba(245,158,11,0.3)] cursor-pointer self-start md:self-center"
          >
            <Edit3 className="w-4 h-4" />
            <span>Update Details</span>
          </button>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-8 border-t border-slate-800/60">
           {[
             { label: 'Lagna (Asc)', val: chartData?.lagnaRashi?.name || 'Gemini', color: 'amber' },
             { label: 'Moon Rashi', val: chartData?.moonRashi?.name || 'Taurus', color: 'blue' },
             { label: 'Sun Rashi', val: chartData?.sunRashi?.name || 'Taurus', color: 'orange' },
             { label: 'Nakshatra', val: `${chartData?.nakshatra?.name || 'Rohini'} P${chartData?.nakshatraPada || 2}`, color: 'emerald' }
           ].map((pill) => (
             <div key={pill.label} className="p-4 rounded-3xl bg-slate-900/40 border border-slate-800 text-center group hover:border-amber-500/30 transition">
                <span className="text-[10px] text-slate-500 font-black uppercase mb-1 block">{pill.label}</span>
                <span className="text-lg font-black text-white group-hover:text-amber-400 transition">{pill.val}</span>
             </div>
           ))}
        </div>
      </section>

      {/* Main Analysis Grid (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* LEFT: Chart View (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <section className="p-8 rounded-[3rem] bg-[#0C1027]/90 border border-amber-500/10 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 text-white">
                <Layers className="w-6 h-6 text-amber-500" />
                <h3 className="text-xl font-black font-heading tracking-wide">Lagna Chart (D1)</h3>
              </div>

              <div className="flex bg-slate-900/80 p-1 rounded-2xl border border-slate-800">
                {['north', 'south'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setChartType(type)}
                    className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition cursor-pointer ${chartType === type ? 'bg-amber-500 text-slate-950 shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* North Indian Diamond Chart */}
            {chartType === 'north' ? (
              <div className="w-full aspect-square max-w-[450px] mx-auto relative bg-[#070A18] rounded-[2rem] border-4 border-amber-500/30 p-2 shadow-2xl">
                <svg viewBox="0 0 300 300" className="w-full h-full stroke-amber-500/40 fill-none stroke-[2]">
                  <rect x="2" y="2" width="296" height="296" />
                  <line x1="0" y1="0" x2="300" y2="300" />
                  <line x1="300" y1="0" x2="0" y2="300" />
                  <polygon points="150,0 300,150 150,300 0,150" />
                </svg>

                {/* House overlays - Refined positions for larger view */}
                {/* 1st House */}
                <div onClick={() => setSelectedHouse(1)} className={`absolute top-[15%] left-[32%] w-[36%] h-[25%] flex flex-col items-center justify-center cursor-pointer rounded-2xl transition ${selectedHouse === 1 ? 'bg-amber-500/20 ring-2 ring-amber-500' : 'hover:bg-amber-500/5'}`}>
                  <span className="text-[12px] font-black text-amber-500">1 (Lagna)</span>
                  {renderPlanetBadges(1)}
                </div>
                {/* Simplified remaining houses for responsive check */}
                {[2,3,4,5,6,7,8,9,10,11,12].map(h => {
                   let pos = "";
                   if (h === 2) pos = "top-[5%] left-[5%] w-[25%] h-[25%]";
                   if (h === 3) pos = "top-[32%] left-[5%] w-[25%] h-[25%]";
                   if (h === 4) pos = "top-[37%] left-[12%] w-[26%] h-[26%]";
                   if (h === 5) pos = "bottom-[32%] left-[5%] w-[25%] h-[25%]";
                   if (h === 6) pos = "bottom-[5%] left-[5%] w-[25%] h-[25%]";
                   if (h === 7) pos = "bottom-[15%] left-[32%] w-[36%] h-[25%]";
                   if (h === 8) pos = "bottom-[5%] right-[5%] w-[25%] h-[25%]";
                   if (h === 9) pos = "bottom-[32%] right-[5%] w-[25%] h-[25%]";
                   if (h === 10) pos = "top-[37%] right-[12%] w-[26%] h-[26%]";
                   if (h === 11) pos = "top-[32%] right-[5%] w-[25%] h-[25%]";
                   if (h === 12) pos = "top-[5%] right-[5%] w-[25%] h-[25%]";

                   return (
                     <div
                      key={h}
                      onClick={() => setSelectedHouse(h)}
                      className={`absolute flex flex-col items-center justify-center cursor-pointer rounded-2xl transition ${selectedHouse === h ? 'bg-amber-500/20 ring-2 ring-amber-500' : 'hover:bg-amber-500/5'} ${pos}`}
                     >
                       <span className="text-[10px] font-bold text-slate-500">H{h}</span>
                       {renderPlanetBadges(h)}
                     </div>
                   );
                })}
              </div>
            ) : (
              /* South Indian Chart - Styled */
              <div className="grid grid-cols-4 gap-2 max-w-[450px] mx-auto aspect-square bg-[#070A18] p-4 rounded-[2rem] border-4 border-amber-500/30">
                 {[12, 1, 2, 3, 11, 'c1', 'c2', 4, 10, 'c3', 'c4', 5, 9, 8, 7, 6].map((box, idx) => {
                    if (typeof box === 'string') {
                      if (box === 'c1') return <div key={idx} className="col-span-2 row-span-2 flex flex-col items-center justify-center bg-amber-500/5 rounded-3xl border border-amber-500/20"><span className="text-xl font-black font-heading text-amber-500">D1</span></div>;
                      return null;
                    }
                    return (
                      <div
                        key={idx}
                        onClick={() => setSelectedHouse(box)}
                        className={`p-2 rounded-2xl border-2 flex flex-col items-center justify-center cursor-pointer transition ${selectedHouse === box ? 'bg-amber-500/20 border-amber-500' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}`}
                      >
                        <span className="text-[10px] font-black text-slate-500">H{box}</span>
                        {renderPlanetBadges(box)}
                      </div>
                    );
                 })}
              </div>
            )}

            {/* House Inspector detail banner */}
            <div className="p-6 rounded-[2rem] bg-slate-900/60 border border-slate-800 text-sm animate-fade-in">
               <div className="flex items-center justify-between mb-2">
                  <h4 className="text-base font-bold text-amber-400">House {houseDetails.number}: {houseDetails.name}</h4>
                  <span className="text-xs text-slate-500 italic">"{houseDetails.sanskrit}"</span>
               </div>
               <p className="text-slate-300 mb-4">{houseDetails.signifies}</p>
               <div className="flex flex-wrap gap-2">
                  {planetsInSelectedHouse.length > 0 ? planetsInSelectedHouse.map((p, i) => (
                    <div key={i} className="px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
                       {p.name} at {p.deg}
                    </div>
                  )) : <p className="text-xs text-slate-600 font-bold italic uppercase tracking-widest">No resident planets</p>}
               </div>
            </div>
          </section>
        </div>

        {/* RIGHT: Analysis & Timeline (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
           {/* Dasha Timeline */}
           <section className="p-8 rounded-[3rem] bg-[#0A0D21]/80 border border-amber-500/10 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                 <h3 className="text-sm font-black font-heading uppercase tracking-widest text-slate-400">Dasha Periods</h3>
                 <span className="flex items-center space-x-2 text-[10px] font-black text-emerald-400">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
                    <span>Mahadasha Active</span>
                 </span>
              </div>

              <div className="p-6 rounded-[2.5rem] bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 space-y-4">
                 <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Current Mahadasha</p>
                      <p className="text-2xl font-black text-white">{chartData?.currentMahadasha || 'Venus'}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Antardasha</p>
                       <p className="text-lg font-bold text-amber-400">{chartData?.activeAntardasha || 'Jupiter'}</p>
                    </div>
                 </div>

                 <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div className="w-2/3 h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]"></div>
                 </div>

                 <p className="text-[11px] text-slate-400">Next Major Cycle: <span className="text-slate-200 font-bold">{chartData?.nextMahadasha || 'Sun'}</span></p>
              </div>
           </section>

           {/* Dosha Analysis Cards */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-6 rounded-[2.5rem] border-2 ${chartData?.isManglik ? 'bg-rose-900/10 border-rose-500/30 text-rose-300' : 'bg-emerald-900/10 border-emerald-500/30 text-emerald-300'}`}>
                 <Flame className="w-6 h-6 mb-3" />
                 <h4 className="text-sm font-black uppercase tracking-widest mb-1">Manglik Dosha</h4>
                 <p className="text-base font-bold text-white mb-2">{chartData?.manglikSeverity}</p>
                 <p className="text-[10px] text-slate-500 leading-relaxed">{chartData?.isManglik ? 'Mars influence active in marital houses.' : 'Favorable Mars placement detected.'}</p>
              </div>

              <div className={`p-6 rounded-[2.5rem] border-2 ${chartData?.isSadeSati ? 'bg-amber-900/10 border-amber-500/30 text-amber-300' : 'bg-slate-900/60 border-slate-800 text-slate-300'}`}>
                 <ShieldAlert className="w-6 h-6 mb-3 text-amber-500" />
                 <h4 className="text-sm font-black uppercase tracking-widest mb-1">Sade Sati</h4>
                 <p className="text-base font-bold text-white mb-2">{chartData?.sadeSatiPhase}</p>
                 <p className="text-[10px] text-slate-500 leading-relaxed">{chartData?.isSadeSati ? 'Saturn transit requires karmic discipline.' : 'No active Saturn affliction on Moon.'}</p>
              </div>
           </div>

           {/* Planetary Coordinates Table */}
           <section className="p-6 rounded-[2.5rem] bg-[#0A0D21]/90 border border-amber-500/10 shadow-lg">
              <h3 className="text-[10px] font-black font-heading uppercase tracking-[0.2em] text-slate-500 mb-4">Planet Degrees (Graha Sthiti)</h3>
              <div className="overflow-hidden">
                 <table className="w-full text-left text-xs">
                    <thead>
                       <tr className="text-slate-500 border-b border-slate-800 uppercase tracking-tighter">
                          <th className="py-2">Planet</th>
                          <th className="py-2">Rashi</th>
                          <th className="py-2">House</th>
                          <th className="py-2">Deg</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                       {chartData?.planetPositions?.map((p, i) => (
                         <tr key={i} className="hover:bg-slate-800/30 transition">
                            <td className="py-3 font-bold text-slate-200">{p.name}</td>
                            <td className="py-3 text-amber-500 font-bold">{p.sign}</td>
                            <td className="py-3 text-slate-400 font-mono">H{p.house}</td>
                            <td className="py-3 text-slate-500 font-mono">{p.deg}</td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </section>
        </div>
      </div>
    </div>
  );
}
