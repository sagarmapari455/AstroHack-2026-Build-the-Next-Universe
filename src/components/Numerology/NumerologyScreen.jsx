import React, { useState, useMemo } from 'react';
import {
  Compass,
  Sparkles,
  Award,
  Calendar,
  Volume2,
  VolumeX,
  Search,
  BookOpen,
  Sun,
  Moon,
  Flame,
  ShieldCheck,
  Star,
  ArrowRight,
  Hash,
  Zap,
  Info,
  ChevronRight,
  Calculator
} from 'lucide-react';
import { calculateNumerology } from '../../utils/numerologyEngine';
import { NAKSHATRAS, ZODIAC_SIGNS } from '../../utils/vedicAstrology';

export default function NumerologyScreen({ profile, chartData }) {
  const [activeTab, setActiveTab] = useState('numerology'); // 'numerology' | 'nakshatras' | 'mantras'
  const [selectedNakshatra, setSelectedNakshatra] = useState(chartData?.nakshatra || NAKSHATRAS[3]);
  const [nakshatraSearch, setNakshatraSearch] = useState('');
  const [playingMantra, setPlayingMantra] = useState(null);

  // Custom calculator state
  const [calcName, setCalcName] = useState(profile?.name || 'Sagar Mapari');
  const [calcDob, setCalcDob] = useState(profile?.dob || '1998-05-15');

  const numerology = useMemo(() => calculateNumerology(calcName, calcDob), [calcName, calcDob]);

  const mantrasList = [
    {
      id: 'om',
      title: 'Sacred Pranav Om (136.1 Hz)',
      mantra: 'Om (ॐ)',
      meaning: 'The primordial cosmic vibration of the universe. Calms the nervous system and connects individual consciousness with universal prana.',
      recommendedFor: 'Daily Meditation & Inner Balance'
    },
    {
      id: 'gayatri',
      title: 'Maha Gayatri Mantra',
      mantra: 'Om Bhur Bhuvaḥ Swaḥ, Tat-Savitur Vareṇyaṃ, Bhargo Devasya Dhīmahi, Dhiyo Yo Naḥ Prachodayāt',
      meaning: 'Invokes the divine solar illumination of Savitr to awaken spiritual intellect, remove mental darkness, and grant supreme vitality.',
      recommendedFor: 'Morning Solar Energy & Mental Clarity'
    },
    {
      id: 'mahamrityunjaya',
      title: 'Maha Mrityunjaya Mantra',
      mantra: 'Om Tryambakaṁ Yajāmahe Sugandhiṁ Puṣṭivardhanam, Urvārukamiva Bandhanān Mṛtyormukṣīya Māmṛtāt',
      meaning: 'The Great Death-Conquering prayer to Lord Shiva. Shields against negative planetary transit doshas, accidents, and chronic ailments.',
      recommendedFor: 'Sade Sati, Rahu/Ketu & Healing'
    },
    {
      id: 'shree-suktam',
      title: 'Mahalakshmi Wealth Mantra',
      mantra: 'Om Shreem Hreem Shreem Kamale Kamalalaye Praseed Praseed, Om Shreem Hreem Shreem Mahalakshmaye Namah',
      meaning: 'Attracts auspicious abundance, luxury, prosperity, and removes financial stagnation.',
      recommendedFor: 'Friday Evenings & Business Success'
    }
  ];

  const handleToggleMantra = (mantraId) => {
    if (playingMantra === mantraId) {
      setPlayingMantra(null);
    } else {
      setPlayingMantra(mantraId);
      setTimeout(() => setPlayingMantra(null), 8000);
    }
  };

  const filteredNakshatras = NAKSHATRAS.filter(n =>
    n.name.toLowerCase().includes(nakshatraSearch.toLowerCase()) ||
    n.rashi.toLowerCase().includes(nakshatraSearch.toLowerCase()) ||
    n.lord.toLowerCase().includes(nakshatraSearch.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <section className="p-8 rounded-[3rem] bg-gradient-to-r from-blue-900/20 via-[#0A0D21] to-[#0A0D21] border border-blue-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-500/70">Esoteric Vibrations & Lunar Mansions</span>
            <h2 className="text-3xl font-black font-heading text-white">Numerology & Nakshatra Vault</h2>
            <p className="text-sm text-slate-400 max-w-2xl">
              Unlock your Life Path vibrations, explore the mystical powers of the 27 Nakshatras, and chant sacred Vedic frequencies.
            </p>
          </div>
          <Compass className="w-16 h-16 text-blue-500/20 hidden lg:block" />
        </div>
      </section>

      {/* Tab Navigation Grid */}
      <div className="flex items-center space-x-3 bg-slate-900/40 p-1.5 rounded-[2rem] border border-slate-800 w-fit mx-auto lg:mx-0">
        {[
          { id: 'numerology', label: 'Life Path Numerology' },
          { id: 'nakshatras', label: '27 Lunar Nakshatras' },
          { id: 'mantras', label: 'Sacred Mantras' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); }}
            className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-amber-500 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content Area */}
      <div className="animate-fade-in min-h-[500px]">

        {/* TAB 1: Numerology Dashboard */}
        {activeTab === 'numerology' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
             {/* LEFT: Analysis & Inputs (4 cols) */}
             <div className="lg:col-span-4 space-y-6">
                <section className="p-6 rounded-[2.5rem] bg-[#0A0D21]/80 border border-amber-500/10 shadow-xl space-y-6">
                   <div className="flex items-center space-x-2 text-amber-500">
                      <Calculator className="w-5 h-5" />
                      <h4 className="text-sm font-black uppercase tracking-widest">Number Decoder</h4>
                   </div>

                   <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500 font-bold uppercase ml-2">Full Name</label>
                        <input
                          type="text"
                          value={calcName}
                          onChange={(e) => setCalcName(e.target.value)}
                          className="w-full px-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500 transition shadow-inner"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500 font-bold uppercase ml-2">Date of Birth</label>
                        <input
                          type="date"
                          value={calcDob}
                          onChange={(e) => setCalcDob(e.target.value)}
                          className="w-full px-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500 transition shadow-inner"
                        />
                      </div>
                   </div>

                   <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-[10px] text-slate-400 leading-relaxed italic">
                      "Each name carries a vibration. By reducing your name to a single digit using the Pythagorean system, we reveal your core destiny."
                   </div>
                </section>

                {/* Personal Year Breakdown */}
                <section className="p-6 rounded-[2.5rem] bg-gradient-to-br from-indigo-900/20 to-transparent border border-indigo-500/30 shadow-xl space-y-4">
                   <div className="flex items-center space-x-3 text-indigo-400">
                      <Calendar className="w-6 h-6" />
                      <h4 className="text-sm font-black uppercase tracking-widest">2026 Forecast</h4>
                   </div>
                   <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                      <p className="text-[10px] text-slate-500 font-black uppercase mb-1">Personal Year Cycle</p>
                      <p className="text-2xl font-black text-white">{numerology.personalYear}</p>
                   </div>
                   <p className="text-xs text-slate-300 leading-relaxed font-medium">{numerology.personalYearForecast}</p>
                </section>
             </div>

             {/* CENTER: Main Vibrations (8 cols) */}
             <div className="lg:col-span-8 space-y-6">
                {/* Life Path Hero Card */}
                <section className="p-8 rounded-[3.5rem] bg-gradient-to-br from-[#121838] via-[#0E132B] to-[#07091A] border border-amber-500/20 shadow-2xl relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none"></div>

                   <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
                      <div className="relative">
                        <div className="w-40 h-40 rounded-full border-4 border-amber-500/20 flex flex-col items-center justify-center bg-slate-900/40 shadow-[0_0_40px_rgba(245,158,11,0.2)]">
                           <span className="text-6xl font-black font-mono text-amber-400">{numerology.lifePathNumber}</span>
                           <span className="text-[10px] font-black uppercase text-slate-500 tracking-tighter">Life Path</span>
                        </div>
                        <div className="absolute inset-0 rounded-full border-b-4 border-blue-500 animate-spin-slow opacity-20"></div>
                      </div>

                      <div className="flex-1 text-center md:text-left space-y-4">
                         <div className="space-y-1">
                            <span className="text-[11px] font-black uppercase tracking-widest text-amber-500/70">The Vibration of</span>
                            <h3 className="text-3xl font-black font-heading text-white">{numerology.title}</h3>
                         </div>
                         <p className="text-sm font-bold text-blue-400 uppercase tracking-[0.2em]">Ruling Planet: {numerology.ruler}</p>
                         <p className="text-base text-slate-300 leading-relaxed font-medium">{numerology.traits}</p>
                      </div>
                   </div>

                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-800/60">
                      {[
                        { label: 'Lucky Day', val: numerology.luckyDay, color: 'amber' },
                        { label: 'Gemstone', val: numerology.gemstone, color: 'emerald' },
                        { label: 'Frequency', val: 'Low/High Resonance', color: 'blue' },
                        { label: 'Shadow Trait', val: 'Needs Awareness', color: 'purple' }
                      ].map((item) => (
                        <div key={item.label} className="p-4 rounded-3xl bg-slate-900/40 border border-slate-800 text-center group hover:border-amber-500/30 transition">
                           <span className="text-[9px] text-slate-500 font-black uppercase mb-1 block">{item.label}</span>
                           <span className="text-sm font-bold text-white group-hover:text-amber-400 transition">{item.val}</span>
                        </div>
                      ))}
                   </div>
                </section>

                {/* Core Destiny Numbers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {[
                     { label: 'Destiny (Name)', val: numerology.destinyNumber, desc: 'Your outer mission and expression.', icon: Star, color: 'amber' },
                     { label: 'Soul Urge', val: numerology.soulUrgeNumber, desc: 'Your deepest heart desire.', icon: Heart, color: 'purple' },
                     { label: 'Birthday Gift', val: numerology.birthdayNumber, desc: 'Natural talent given at birth.', icon: Flame, color: 'emerald' }
                   ].map((item) => (
                     <div key={item.label} className="p-6 rounded-[2.5rem] bg-[#0A0D21]/90 border border-slate-800 hover:border-amber-500/20 transition group flex flex-col items-center text-center shadow-xl">
                        <div className={`w-16 h-16 rounded-[1.5rem] bg-${item.color}-500/10 text-${item.color}-400 flex items-center justify-center mb-3 group-hover:scale-110 transition shadow-inner`}>
                           <span className="text-3xl font-black font-mono">{item.val}</span>
                        </div>
                        <h5 className="text-base font-bold text-white mb-1">{item.label}</h5>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">{item.desc}</p>
                        <div className="w-full h-1 bg-slate-900 rounded-full mt-2 overflow-hidden">
                           <div className={`h-full bg-${item.color}-500 w-[${item.val * 10}%] opacity-60`}></div>
                        </div>
                     </div>
                   ))}
                </div>

                {/* Pythagorean Map Breakdown Table */}
                <section className="p-8 rounded-[3rem] bg-[#0A0D21]/90 border border-amber-500/10 shadow-xl space-y-4">
                   <div className="flex items-center justify-between mb-2">
                      <h4 className="text-[10px] font-black font-heading text-slate-500 uppercase tracking-[0.2em]">Name to Number Resonance (Pythagorean)</h4>
                      <Info className="w-4 h-4 text-slate-700" />
                   </div>

                   <div className="flex flex-wrap gap-2">
                      {calcName.split('').map((char, idx) => {
                        const val = char.toLowerCase().charCodeAt(0) - 96;
                        const reduced = val > 0 ? (val % 9 || 9) : 0;
                        if (!char.match(/[a-z]/i)) return null;
                        return (
                          <div key={idx} className="flex flex-col items-center justify-center w-10 h-14 rounded-xl bg-slate-900 border border-slate-800 group hover:border-amber-500 transition shadow-inner">
                             <span className="text-lg font-black text-white">{char.toUpperCase()}</span>
                             <span className="text-[10px] font-mono font-bold text-amber-500">{reduced}</span>
                          </div>
                        );
                      })}
                      <div className="flex items-center px-4 font-black text-amber-500 text-xl">= {numerology.destinyNumber}</div>
                   </div>
                </section>
             </div>
          </div>
        )}

        {/* TAB 2: Nakshatra Explorer */}
        {activeTab === 'nakshatras' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
             {/* LEFT: Search & List (4 cols) */}
             <div className="lg:col-span-4 space-y-4">
                <div className="relative">
                   <input
                    type="text"
                    value={nakshatraSearch}
                    onChange={(e) => setNakshatraSearch(e.target.value)}
                    placeholder="Search 27 Nakshatras..."
                    className="w-full pl-12 pr-6 py-4 rounded-[2rem] bg-slate-900/60 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500 transition shadow-inner"
                   />
                   <Search className="w-5 h-5 text-slate-500 absolute left-4 top-4" />
                </div>

                <div className="space-y-2 h-[600px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-amber-500/10">
                   {filteredNakshatras.map((n) => {
                     const isSel = selectedNakshatra.id === n.id;
                     return (
                        <div
                          key={n.id}
                          onClick={() => { setSelectedNakshatra(n); }}
                          className={`p-4 rounded-[1.5rem] border-2 flex items-center justify-between cursor-pointer transition-all duration-300 ${isSel ? 'bg-amber-500/15 border-amber-500 text-amber-300 shadow-lg' : 'bg-slate-900/40 border-slate-800 text-slate-500 hover:border-slate-700'}`}
                        >
                           <div className="flex items-center space-x-3">
                              <span className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500">{n.id}</span>
                              <span className="text-sm font-bold">{n.name}</span>
                           </div>
                           <ChevronRight className={`w-4 h-4 transition ${isSel ? 'rotate-90' : ''}`} />
                        </div>
                     );
                   })}
                </div>
             </div>

             {/* RIGHT: Detailed Insights (8 cols) */}
             <div className="lg:col-span-8">
                <section className="p-8 rounded-[3.5rem] bg-gradient-to-br from-[#121635] to-[#07091A] border border-amber-500/20 shadow-2xl space-y-8 animate-fade-in">
                   <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-2">
                         <span className="text-[11px] font-black uppercase tracking-[0.3em] text-amber-500/70">Lunar Mansion Insights</span>
                         <h3 className="text-4xl font-black font-heading text-white">{selectedNakshatra.name}</h3>
                         <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{selectedNakshatra.rashi} • Part of Zodiac</p>
                      </div>
                      <div className="px-6 py-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-lg font-black uppercase shadow-inner">
                         Lord: {selectedNakshatra.lord}
                      </div>
                   </div>

                   <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-slate-800/60">
                      {[
                        { label: 'Deity', val: selectedNakshatra.deity, color: 'blue' },
                        { label: 'Symbol', val: selectedNakshatra.symbol, color: 'amber' },
                        { label: 'Gana', val: selectedNakshatra.gana, color: 'purple' },
                        { label: 'Yoni', val: selectedNakshatra.yoni, color: 'rose' }
                      ].map((attr) => (
                        <div key={attr.label} className="text-center md:text-left space-y-1">
                           <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{attr.label}</p>
                           <p className="text-base font-bold text-white">{attr.val}</p>
                        </div>
                      ))}
                   </div>

                   <div className="space-y-4">
                      <h4 className="text-lg font-black font-heading text-amber-400">Esoteric Significance</h4>
                      <p className="text-base text-slate-300 leading-relaxed font-medium">
                         {selectedNakshatra.name} is a powerful lunar station that governs specific karmic patterns. Individuals born under this Nakshatra are often gifted with {selectedNakshatra.gana.toLowerCase()} traits and a natural inclination towards {selectedNakshatra.lord.toLowerCase()}ian energies.
                      </p>

                      <div className="p-6 rounded-[2rem] bg-amber-500/5 border border-amber-500/20 text-sm text-slate-400 leading-relaxed italic">
                         "Invoke the power of {selectedNakshatra.deity} to align your personal vibrations with the higher cosmic frequency of {selectedNakshatra.name}."
                      </div>
                   </div>
                </section>
             </div>
          </div>
        )}

        {/* TAB 3: Mantras Sanctuary */}
        {activeTab === 'mantras' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {mantrasList.map((item) => {
               const isPlaying = playingMantra === item.id;
               return (
                  <div
                    key={item.id}
                    className={`p-8 rounded-[3rem] border-2 transition-all duration-500 flex flex-col h-full ${isPlaying ? 'bg-gradient-to-br from-amber-900/20 to-purple-900/20 border-amber-500 shadow-2xl scale-[1.02]' : 'bg-[#0A0D21]/80 border-slate-800 hover:border-slate-700 shadow-xl'}`}
                  >
                     <div className="flex items-center justify-between mb-6">
                        <h4 className="text-lg font-black font-heading text-amber-400">{item.title}</h4>
                        <button
                          onClick={() => handleToggleMantra(item.id)}
                          className={`p-4 rounded-full transition cursor-pointer shadow-lg ${isPlaying ? 'bg-amber-500 text-slate-950 animate-pulse' : 'bg-slate-800 text-amber-400 hover:bg-slate-700'}`}
                        >
                          {isPlaying ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                        </button>
                     </div>

                     <div className="p-6 rounded-[2rem] bg-slate-950/80 border border-amber-500/20 mb-6 flex-1 flex flex-col justify-center text-center">
                        <p className="text-2xl font-vedic text-amber-200 tracking-wide leading-relaxed italic mb-4">“{item.mantra}”</p>
                        <p className="text-sm text-slate-400 leading-relaxed italic">{item.meaning}</p>
                     </div>

                     <div className="mt-auto pt-4 flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-emerald-400">
                        <span>Best for: {item.recommendedFor}</span>
                        <ArrowRight className="w-4 h-4" />
                     </div>
                  </div>
               );
             })}
          </div>
        )}
      </div>
    </div>
  );
}
