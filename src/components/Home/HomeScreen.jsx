import React, { useState } from 'react';
import {
  Sparkles,
  Sun,
  Moon,
  Clock,
  Flame,
  CheckCircle,
  MessageSquare,
  PhoneCall,
  HeartHandshake,
  Compass,
  ArrowRight,
  ShieldAlert,
  Zap,
  Volume2,
  CalendarDays,
  Smile,
  Meh,
  Frown
} from 'lucide-react';
import { HOROSCOPE_DATA } from '../../data/horoscopeData';
import { ASTROLOGERS } from '../../data/astrologersData';
import { getDailyMuhurat } from '../../utils/vedicAstrology';

export default function HomeScreen({
  profile,
  chartData,
  onNavigate,
  onOpenCheckIn,
  onTriggerMorningNotification,
  checkInHistory = []
}) {
  const moonSignName = chartData?.moonRashi?.name || 'Taurus';
  const horoscope = HOROSCOPE_DATA[moonSignName]?.daily || HOROSCOPE_DATA.Taurus.daily;
  const muhurat = getDailyMuhurat();
  const [activeMantraPlaying, setActiveMantraPlaying] = useState(false);

  const handlePlayMantra = () => {
    setActiveMantraPlaying(true);
    setTimeout(() => setActiveMantraPlaying(false), 5000);
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const hasCheckedInToday = checkInHistory.some(item => item.date === todayStr);

  return (
    <div className="space-y-6">
      {/* Welcome Section (Mobile Only Banner) */}
      <div className="md:hidden p-4 rounded-3xl bg-gradient-to-r from-amber-500/10 to-purple-600/10 border border-amber-500/20 mb-2">
         <h2 className="text-lg font-bold text-white font-heading">Namaste, {profile?.name?.split(' ')[0] || 'Sagar'} 🙏</h2>
         <p className="text-xs text-slate-400">{horoscope.headline}</p>
      </div>

      {/* Main Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* LEFT COLUMN: Personal Insights & Reflection (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Daily Cosmic Score Card */}
          <section className="p-6 rounded-[2.5rem] bg-[#0F132C]/80 backdrop-blur-md border border-amber-500/20 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-amber-500/10 transition-colors"></div>

            <div className="flex items-start justify-between relative z-10 mb-4">
              <div>
                <p className="text-[10px] uppercase font-black tracking-widest text-amber-500/80 mb-1">Celestial Alignment</p>
                <h3 className="text-2xl font-black font-heading text-white">Your Day</h3>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col items-center justify-center shadow-inner">
                <span className="text-xl font-black font-mono text-amber-400">{horoscope.score}%</span>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              {horoscope.overview}
            </p>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Love', val: horoscope.love.score, color: 'rose' },
                { label: 'Career', val: horoscope.career.score, color: 'amber' },
                { label: 'Health', val: horoscope.health.score, color: 'emerald' },
                { label: 'Finance', val: horoscope.finance.score, color: 'purple' }
              ].map((pill) => (
                <div key={pill.label} className="p-3 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col">
                  <span className="text-[10px] text-slate-500 font-bold uppercase mb-1">{pill.label}</span>
                  <span className={`text-base font-black font-mono text-${pill.color}-400`}>{pill.val}%</span>
                </div>
              ))}
            </div>
          </section>

          {/* Daily Reflection Check-in */}
          <section className="p-6 rounded-[2.5rem] bg-gradient-to-br from-purple-900/20 to-indigo-900/10 border border-purple-500/30 shadow-lg group">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-300 group-hover:scale-110 transition">
                <Flame className="w-6 h-6 text-orange-400 animate-pulse" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Daily Reflection</h4>
                <p className="text-xs text-slate-400">{hasCheckedInToday ? '4-Day Streak Active 🔥' : 'Log your cosmic state'}</p>
              </div>
            </div>

            {hasCheckedInToday ? (
              <button
                onClick={onOpenCheckIn}
                className="w-full py-3 rounded-2xl bg-purple-500/20 border border-purple-500/40 text-purple-300 font-bold text-sm hover:bg-purple-500/30 transition flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>View Insights</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-slate-300">How was your day? Log it to receive your evening insight.</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { icon: Smile, label: 'Good', color: 'emerald' },
                    { icon: Meh, label: 'Normal', color: 'amber' },
                    { icon: Frown, label: 'Tough', color: 'rose' }
                  ].map((mood) => (
                    <button
                      key={mood.label}
                      onClick={() => { onOpenCheckIn(); }}
                      className={`flex flex-col items-center p-3 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-${mood.color}-500/40 transition group cursor-pointer`}
                    >
                      <mood.icon className={`w-6 h-6 text-${mood.color}-400 mb-1`} />
                      <span className="text-[10px] font-bold text-slate-400">{mood.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* MIDDLE COLUMN: Forecast & Panchang (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
           {/* Detailed Horoscope Section */}
           <section className="p-6 rounded-[2.5rem] bg-[#0A0D21]/60 border border-amber-500/10 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black font-heading uppercase tracking-widest text-slate-400">Daily Forecast</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 font-bold">
                  {moonSignName} Moon
                </span>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-amber-500/5 border-l-4 border-amber-500">
                   <p className="text-sm font-bold text-amber-200 italic">"{horoscope.mantra}"</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Lucky Color</p>
                    <p className="text-sm font-bold text-slate-200">{horoscope.luckyColor}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Lucky Number</p>
                    <p className="text-sm font-mono font-bold text-amber-400">{horoscope.luckyNumber}</p>
                  </div>
                </div>
              </div>

              {/* Mantra Player */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handlePlayMantra}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition cursor-pointer ${activeMantraPlaying ? 'bg-amber-500 text-slate-950 animate-pulse' : 'bg-slate-800 text-amber-400 hover:bg-slate-700'}`}
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                  <div>
                    <p className="text-xs font-bold text-slate-200">Rashi Mantra</p>
                    <p className="text-[10px] text-slate-500">Listen for 108x Chant</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600" />
              </div>
           </section>

           {/* Panchang & Muhurat Timings */}
           <section className="p-6 rounded-[2.5rem] bg-[#0A0D21]/80 border border-amber-500/10 shadow-lg space-y-4">
              <div className="flex items-center space-x-2">
                 <Clock className="w-5 h-5 text-amber-500" />
                 <h3 className="text-sm font-black font-heading uppercase tracking-widest text-slate-400">Panchang Today</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
                  <div className="flex items-center space-x-2 text-emerald-400 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-black uppercase">Shubh Muhurat</span>
                  </div>
                  <p className="text-sm font-bold text-slate-200">11:48 AM – 12:38 PM</p>
                  <p className="text-[10px] text-slate-500 mt-1">Best for high-value Karma</p>
                </div>

                <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20">
                  <div className="flex items-center space-x-2 text-rose-400 mb-1">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-black uppercase">Rahu Kaal</span>
                  </div>
                  <p className="text-sm font-bold text-slate-200">03:00 PM – 04:30 PM</p>
                  <p className="text-[10px] text-slate-500 mt-1">Avoid signing contracts</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 px-2">
                <span>Tithi: {muhurat.tithi}</span>
                <span>Nakshatra: {chartData?.nakshatra?.name || 'Rohini'}</span>
              </div>
           </section>
        </div>

        {/* RIGHT COLUMN: Experts & Navigation (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
           {/* Quick Navigation Cards */}
           <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
              {[
                { id: 'kundali', label: 'My Kundali', desc: 'D1 & Mahadasha', icon: Sparkles, color: 'amber' },
                { id: 'chat', label: 'AI Astrologer', desc: 'Instant Answers', icon: MessageSquare, color: 'purple' },
                { id: 'matching', label: 'Matching', desc: 'Guna Milan', icon: HeartHandshake, color: 'rose' },
                { id: 'vault', label: 'Numerology', desc: 'Destiny Matrix', icon: Compass, color: 'blue' }
              ].map((nav) => (
                <button
                  key={nav.id}
                  onClick={() => onNavigate(nav.id)}
                  className="p-4 rounded-3xl bg-slate-900/40 border border-slate-800 hover:border-amber-500/30 transition text-left group cursor-pointer"
                >
                  <div className={`w-10 h-10 rounded-2xl bg-${nav.color}-500/10 text-${nav.color}-400 flex items-center justify-center mb-3 group-hover:scale-110 transition`}>
                    <nav.icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-0.5">{nav.label}</h4>
                  <p className="text-[10px] text-slate-500">{nav.desc}</p>
                </button>
              ))}
           </div>

           {/* Live Experts Ribbon (Desktop verticalized) */}
           <section className="p-5 rounded-[2.5rem] bg-gradient-to-br from-[#1A1A35] to-[#0A0D21] border border-amber-500/20 shadow-xl overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-black font-heading text-amber-400">Consult Experts</h3>
                <ArrowRight className="w-4 h-4 text-slate-500 cursor-pointer hover:text-white" onClick={() => onNavigate('experts')} />
              </div>

              <div className="space-y-3">
                {ASTROLOGERS.slice(0, 2).map((astro) => (
                  <div
                    key={astro.id}
                    onClick={() => onNavigate('experts')}
                    className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-amber-500/30 transition flex items-center space-x-3 cursor-pointer group"
                  >
                    <div className="relative">
                      <img src={astro.avatar} className="w-10 h-10 rounded-xl object-cover" />
                      {astro.isOnline && <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-slate-950 rounded-full"></span>}
                    </div>
                    <div className="flex-1 min-w-0">
                       <p className="text-xs font-bold text-white truncate">{astro.name.split(' ')[0]} {astro.name.split(' ')[1]}</p>
                       <p className="text-[9px] text-amber-500 font-bold">₹{astro.ratePerMin}/min</p>
                    </div>
                    <PhoneCall className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition" />
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate('experts')}
                className="w-full mt-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition"
              >
                View all Experts
              </button>
           </section>
        </div>
      </div>
    </div>
  );
}
