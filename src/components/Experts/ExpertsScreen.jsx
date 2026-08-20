import React, { useState } from 'react';
import {
  PhoneCall,
  Video,
  MessageSquare,
  Star,
  ShieldCheck,
  Sparkles,
  Filter,
  Search,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { ASTROLOGERS } from '../../data/astrologersData';
import LiveCallModal from './LiveCallModal';

export default function ExpertsScreen({
  walletBalance,
  onDeductWallet,
  onOpenWallet
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSession, setActiveSession] = useState(null);

  const categories = ['All', 'Vedic Astrology', 'Tarot & Love', 'KP System', 'Numerology', 'Vastu & Puja'];

  const filteredAstrologers = ASTROLOGERS.filter((astro) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      astro.title.toLowerCase().includes(selectedCategory.toLowerCase().split(' ')[0]) ||
      astro.specialties.some(s => s.toLowerCase().includes(selectedCategory.toLowerCase().split(' ')[0]));

    const matchesSearch =
      astro.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      astro.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      astro.languages.some(l => l.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const handleStartConsultation = (astro, type) => {
    if (walletBalance < astro.ratePerMin * 2) {
      alert(`Your wallet balance (₹${walletBalance}) is low. Please recharge at least ₹${astro.ratePerMin * 5} to initiate consultation.`);
      onOpenWallet();
      return;
    }
    setActiveSession({ astro, type });
  };

  return (
    <div className="space-y-8">
      {/* Header & Search Banner */}
      <section className="p-8 rounded-[3rem] bg-gradient-to-br from-amber-900/20 via-[#0A0D21] to-[#0A0D21] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
          <div className="space-y-2 flex-1">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-amber-500/70">Verified Professional Counsel</span>
            <h2 className="text-3xl font-black font-heading text-white">Consult Vedic Experts</h2>
            <p className="text-sm text-slate-400 max-w-xl">
              Connect with India's top verified astrologers for personalized voice, video, and chat sessions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
             <div className="relative flex-1 sm:w-80">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, specialty, or language..."
                  className="w-full pl-12 pr-6 py-4 rounded-[2rem] bg-slate-900/60 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500 transition shadow-inner"
                />
                <Search className="w-5 h-5 text-slate-500 absolute left-4 top-4" />
             </div>
             <button className="p-4 rounded-[2rem] bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition cursor-pointer">
                <Filter className="w-6 h-6" />
             </button>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <div className="flex items-center space-x-3 overflow-x-auto pb-2 scrollbar-none px-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setSelectedCategory(cat); }}
            className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-amber-500 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                : 'bg-slate-900/60 border border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Trust Banner (Desktop Only) */}
      <div className="hidden lg:grid grid-cols-3 gap-6">
         {[
           { label: 'Verified Experts', desc: '100% Background Check', icon: ShieldCheck, color: 'emerald' },
           { label: 'Secure Payments', desc: 'Encrypted Wallet Logic', icon: CheckCircle2, color: 'amber' },
           { label: 'Privacy Assured', desc: 'Anonymous Consultations', icon: ShieldAlert, color: 'blue' }
         ].map((item) => (
           <div key={item.label} className="flex items-center space-x-4 p-5 rounded-[2rem] bg-[#0A0D21]/60 border border-slate-800">
              <div className={`p-3 rounded-2xl bg-${item.color}-500/10 text-${item.color}-400`}><item.icon className="w-6 h-6" /></div>
              <div>
                 <p className="text-sm font-bold text-white">{item.label}</p>
                 <p className="text-[10px] text-slate-500 font-bold uppercase">{item.desc}</p>
              </div>
           </div>
         ))}
      </div>

      {/* Astrologers Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredAstrologers.map((astro) => (
          <div
            key={astro.id}
            className="p-8 rounded-[3rem] bg-[#0C1027]/95 backdrop-blur-md border border-amber-500/10 hover:border-amber-500/30 transition-all duration-500 shadow-2xl flex flex-col group h-full"
          >
            {/* Upper Section: Profile Header */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="relative">
                <img
                  src={astro.avatar}
                  alt={astro.name}
                  className="w-20 h-20 rounded-[2rem] object-cover border-4 border-slate-900 shadow-xl group-hover:scale-105 transition-transform"
                />
                <span className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-[9px] font-black uppercase border-2 border-[#0C1027] shadow-lg ${
                  astro.isOnline ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-400'
                }`}>
                  {astro.isOnline ? 'Active' : 'Offline'}
                </span>
              </div>

              <div className="text-right">
                <div className="flex items-center justify-end space-x-1 text-amber-400 mb-1">
                   <Star className="w-4 h-4 fill-current" />
                   <span className="text-sm font-black font-mono">{astro.rating}</span>
                </div>
                <p className="text-xl font-black font-mono text-white">₹{astro.ratePerMin}<span className="text-xs text-slate-500 font-sans">/min</span></p>
              </div>
            </div>

            {/* Middle Section: Name & Specialties */}
            <div className="flex-1 space-y-4">
              <div>
                <div className="flex items-center space-x-2">
                   <h3 className="text-lg font-black font-heading text-white">{astro.name}</h3>
                   <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-xs font-bold text-amber-500/80 uppercase tracking-widest">{astro.title}</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">{astro.experience} Exp • {astro.orders} Consults</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {astro.specialties.map((s, i) => (
                  <span key={i} className="px-3 py-1 rounded-xl bg-slate-900/80 border border-slate-800 text-[10px] text-slate-400 font-medium">
                    {s}
                  </span>
                ))}
              </div>

              <div className="text-[11px] text-slate-400 flex items-center gap-2">
                 <span className="font-bold">🗣️ {astro.languages.join(', ')}</span>
              </div>
            </div>

            {/* Bottom Section: Actions */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              <button
                onClick={() => handleStartConsultation(astro, 'voice')}
                className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 transition flex items-center justify-center group/btn cursor-pointer"
                title="Voice Call"
              >
                <PhoneCall className="w-5 h-5 group-hover/btn:scale-110 transition" />
              </button>

              <button
                onClick={() => handleStartConsultation(astro, 'video')}
                className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 hover:bg-purple-500 hover:text-slate-950 transition flex items-center justify-center group/btn cursor-pointer"
                title="Video Call"
              >
                <Video className="w-5 h-5 group-hover/btn:scale-110 transition" />
              </button>

              <button
                onClick={() => handleStartConsultation(astro, 'chat')}
                className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500 hover:text-slate-950 transition flex items-center justify-center group/btn cursor-pointer"
                title="Direct Chat"
              >
                <MessageSquare className="w-5 h-5 group-hover/btn:scale-110 transition" />
              </button>
            </div>

            {!astro.isOnline && (
               <p className="mt-4 text-[10px] text-center text-slate-600 font-bold uppercase tracking-widest">Next available: {astro.nextAvailable}</p>
            )}
          </div>
        ))}
      </div>

      {activeSession && (
        <LiveCallModal
          isOpen={!!activeSession}
          onClose={() => setActiveSession(null)}
          astrologer={activeSession.astro}
          callType={activeSession.type}
          walletBalance={walletBalance}
          onDeductWallet={onDeductWallet}
        />
      )}
    </div>
  );
}
