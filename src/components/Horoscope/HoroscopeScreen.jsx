import React, { useState } from 'react';
import {
  Calendar,
  Sparkles,
  Heart,
  Briefcase,
  Activity,
  Coins,
  Volume2,
  CheckCircle,
  Compass,
  ArrowRight,
  Sun,
  Moon,
  Star
} from 'lucide-react';
import { HOROSCOPE_DATA } from '../../data/horoscopeData';
import { ZODIAC_SIGNS } from '../../utils/vedicAstrology';

export default function HoroscopeScreen({ chartData }) {
  const defaultSign = chartData?.moonRashi?.name || 'Taurus';
  const [selectedSign, setSelectedSign] = useState(defaultSign);
  const [timeframe, setTimeframe] = useState('daily'); // 'daily' | 'weekly' | 'monthly'

  const signData = HOROSCOPE_DATA[selectedSign] || HOROSCOPE_DATA.Taurus;
  const currentZodiac = ZODIAC_SIGNS.find(z => z.name === selectedSign) || ZODIAC_SIGNS[1];

  return (
    <div className="space-y-8">
      {/* Zodiac Sign Selector Bar */}
      <section className="p-6 rounded-[2.5rem] bg-[#0A0D21]/80 border border-amber-500/10 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between mb-4 px-2">
           <h3 className="text-[10px] font-black font-heading text-amber-500 uppercase tracking-widest">Select Zodiac Rashi</h3>
           <span className="text-[10px] font-bold text-slate-500 uppercase">Your Moon Sign: {defaultSign}</span>
        </div>

        <div className="flex space-x-3 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-amber-500/10">
          {ZODIAC_SIGNS.map((z) => {
            const isSel = selectedSign === z.name;
            return (
              <button
                key={z.id}
                onClick={() => { setSelectedSign(z.name); }}
                className={`flex flex-col items-center justify-center min-w-[80px] p-4 rounded-3xl border-2 transition-all cursor-pointer ${
                  isSel
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.2)] scale-105'
                    : 'bg-slate-900/40 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300'
                }`}
              >
                <span className="text-2xl mb-1">{z.symbol}</span>
                <span className="text-[10px] font-black uppercase tracking-tighter">{z.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Forecast & Timeframe Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* LEFT: Hero Forecast Card (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
           {/* Timeframe Tabs */}
           <div className="inline-flex p-1 bg-slate-900/80 rounded-2xl border border-slate-800">
             {['daily', 'weekly', 'monthly'].map((tf) => (
               <button
                 key={tf}
                 onClick={() => { setTimeframe(tf); }}
                 className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition cursor-pointer ${timeframe === tf ? 'bg-amber-500 text-slate-950 shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
               >
                 {tf}
               </button>
             ))}
           </div>

           <section className="p-8 rounded-[3rem] bg-gradient-to-br from-[#141A3A] via-[#0E132B] to-[#07091A] border border-amber-500/20 shadow-2xl relative overflow-hidden group">
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-amber-500/10 transition-colors"></div>

              <div className="flex items-start justify-between relative z-10 mb-6">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 text-amber-500">
                     <span className="text-3xl">{signData.symbol}</span>
                     <div>
                        <h4 className="text-xl font-black font-heading uppercase text-white tracking-wide">{selectedSign} ({currentZodiac.sanskrit})</h4>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Ruling Planet: {signData.ruler}</p>
                     </div>
                  </div>
                </div>

                {timeframe === 'daily' && (
                  <div className="flex flex-col items-center justify-center w-20 h-20 rounded-3xl bg-amber-500/10 border border-amber-500/30 text-center shadow-inner">
                    <span className="text-2xl font-black font-mono text-amber-400">{signData.daily.score}%</span>
                    <span className="text-[8px] font-black text-slate-500 uppercase tracking-tighter">Alignment</span>
                  </div>
                )}
              </div>

              <div className="space-y-6 relative z-10">
                 <h3 className="text-2xl font-black font-heading text-white leading-tight">
                    {signData[timeframe]?.headline || signData.daily.headline}
                 </h3>
                 <p className="text-base text-slate-300 leading-relaxed font-medium">
                    {signData[timeframe]?.overview || signData.daily.overview}
                 </p>

                 {timeframe !== 'daily' && signData[timeframe]?.keyFocus && (
                    <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-sm text-amber-200">
                       ✨ Key Astrological Focus: <strong className="text-white">{signData[timeframe].keyFocus}</strong>
                    </div>
                 )}
              </div>
           </section>

           {/* Lucky Attributes Banner (Daily Only) */}
           {timeframe === 'daily' && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {[
                   { label: 'Lucky Color', val: signData.daily.luckyColor, icon: Sparkles, color: 'slate' },
                   { label: 'Lucky Number', val: signData.daily.luckyNumber, icon: Star, color: 'amber' },
                   { label: 'Direction', val: signData.daily.luckyDirection, icon: Compass, color: 'emerald' },
                   { label: 'Best Hours', val: signData.daily.auspiciousHours, icon: Calendar, color: 'blue' }
                 ].map((attr) => (
                   <div key={attr.label} className="p-4 rounded-3xl bg-slate-900/60 border border-slate-800 text-center group hover:border-amber-500/20 transition">
                      <p className="text-[9px] text-slate-500 font-black uppercase mb-1">{attr.label}</p>
                      <p className="text-sm font-bold text-white group-hover:text-amber-400 transition">{attr.val}</p>
                   </div>
                 ))}
              </div>
           )}
        </div>

        {/* RIGHT: Core Life Pillars (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
           <h4 className="text-[10px] font-black font-heading text-slate-500 uppercase tracking-[0.2em] px-2">Daily Life Dimensions</h4>

           <div className="space-y-4">
              {[
                { id: 'love', label: 'Love & Relationship', data: signData.daily.love, icon: Heart, color: 'rose' },
                { id: 'career', label: 'Career & Ambition', data: signData.daily.career, icon: Briefcase, color: 'amber' },
                { id: 'health', label: 'Vitality & Health', data: signData.daily.health, icon: Activity, color: 'emerald' },
                { id: 'wealth', label: 'Finance & Wealth', data: signData.daily.finance, icon: Coins, color: 'purple' }
              ].map((pillar) => (
                <div key={pillar.id} className={`p-6 rounded-[2.5rem] bg-[#0A0D21]/90 border border-${pillar.color}-500/20 shadow-xl space-y-3 group hover:border-${pillar.color}-500/40 transition`}>
                   <div className="flex items-center justify-between">
                      <div className={`flex items-center space-x-3 text-${pillar.color}-400`}>
                         <pillar.icon className="w-5 h-5 fill-current opacity-20" />
                         <span className="text-sm font-black uppercase tracking-widest">{pillar.label}</span>
                      </div>
                      <span className={`text-lg font-black font-mono text-${pillar.color}-400`}>{pillar.data.score}%</span>
                   </div>
                   <p className="text-sm text-slate-300 leading-relaxed font-medium">
                      {pillar.data.text}
                   </p>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
