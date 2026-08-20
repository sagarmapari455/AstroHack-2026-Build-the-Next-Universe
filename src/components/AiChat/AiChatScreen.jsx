import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Sparkles,
  User,
  Bot,
  Flame,
  PhoneCall,
  RefreshCw,
  Zap,
  Award,
  ChevronRight,
  ShieldCheck,
  Star
} from 'lucide-react';

export default function AiChatScreen({
  profile,
  chartData,
  onNavigateToExperts
}) {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: `Namaste ${profile?.name || 'Sagar'}! 🙏 I am **Acharya Dev**, your Vedic AI Companion.\n\nI have loaded your Janam Kundali: **${chartData?.lagnaRashi?.name || 'Gemini'} Ascendant**, **${chartData?.moonRashi?.name || 'Taurus'} Moon**, and **${chartData?.nakshatra?.name || 'Rohini'} Nakshatra**.\n\nYou are currently running the **${chartData?.currentMahadasha || 'Venus Mahadasha'}**. How may I guide your karma today?`,
      timestamp: 'Just now',
      card: {
        type: 'transit',
        title: 'Active Celestial Energy',
        details: `Moon is transiting your ${chartData?.moonRashi?.name || 'Taurus'} sign. Auspicious yoga for creative endeavors and important conversations.`
      }
    }
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const quickPrompts = [
    '💼 Career & Job 2026',
    '❤️ Marriage Timing',
    '💰 Wealth & Finance',
    '🪐 Shani Remedies',
    '💎 Best Gemstone'
  ];

  const generateVedicResponse = (userQuestion) => {
    const q = userQuestion.toLowerCase();
    const lagna = chartData?.lagnaRashi?.name || 'Gemini';
    const moon = chartData?.moonRashi?.name || 'Taurus';
    const dasha = chartData?.currentMahadasha || 'Venus Mahadasha';
    const gem = chartData?.luckyGemstone || 'Emerald';

    if (q.includes('career') || q.includes('job')) {
      return {
        text: `Based on your **${lagna} Lagna** and current **${dasha}**, your 10th house shows strong potential for growth.\n\n✨ **Forecast:** Mid-2026 brings an auspicious window for career transitions.\n💎 **Remedy:** Worship Surya Dev and consider wearing a ${gem}.`,
        card: { type: 'career', title: 'Career Insight', details: `Auspicious period starts from June 2026.` }
      };
    } else if (q.includes('marriage') || q.includes('love')) {
      return {
        text: `Your 7th house and Venus positioning suggest a partner who values stability.\n\n💍 **Relationship:** Harmonic transits are upcoming. Ashtakoot matching is recommended for serious commitments.`,
        card: { type: 'love', title: 'Love Yoga', details: 'Venus is well-placed for emotional fulfillment.' }
      };
    } else {
      return {
        text: `Evaluating your **${moon} Moon** under **${dasha}**:\n\nYour cosmic energies favor disciplined action and creative mastery right now. Meditation will help ground your intuitive insights.`,
        card: { type: 'general', title: 'Daily Guidance', details: `Lucky Gemstone: ${gem}` }
      };
    }
  };

  const handleSend = (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateVedicResponse(query);
      const aiMsg = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.text,
        card: response.card,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="h-[calc(100vh-140px)] md:h-[calc(100vh-180px)] flex flex-col lg:flex-row gap-6">

      {/* LEFT: Chat Interface (Flexible) */}
      <div className="flex-1 flex flex-col bg-[#0A0D21]/60 backdrop-blur-md rounded-[2.5rem] border border-amber-500/10 overflow-hidden shadow-2xl">

        {/* Chat Header */}
        <div className="px-6 py-4 bg-slate-900/50 border-b border-amber-500/10 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
             <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
                <Sparkles className="w-6 h-6" />
             </div>
             <div>
                <h3 className="text-sm font-black font-heading text-white tracking-widest uppercase">Acharya Dev</h3>
                <p className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1">
                   <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                   <span>Vedic AI Engine Active</span>
                </p>
             </div>
          </div>
          <button
            onClick={() => { setMessages([messages[0]]); }}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-amber-400 transition cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth scrollbar-thin scrollbar-thumb-amber-500/20">
          {messages.map((m) => (
            <div key={m.id} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'} animate-fade-in`}>
              <div className={`max-w-[85%] lg:max-w-[70%] p-5 rounded-[2rem] text-sm leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-amber-500 text-slate-950 font-bold rounded-tr-none shadow-xl'
                  : 'bg-slate-900/90 border border-amber-500/20 text-slate-100 rounded-tl-none shadow-lg'
              }`}>
                <p className="whitespace-pre-line">{m.text}</p>

                {m.card && (
                  <div className="mt-4 p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-xs space-y-2">
                     <div className="flex items-center space-x-2 font-black text-amber-400">
                        <Award className="w-4 h-4" />
                        <span>{m.card.title}</span>
                     </div>
                     <p className="text-slate-300">{m.card.details}</p>
                  </div>
                )}
              </div>
              <span className="text-[9px] text-slate-500 font-bold mt-1 px-2 uppercase">{m.timestamp}</span>
            </div>
          ))}

          {isTyping && (
             <div className="flex items-center space-x-2 text-amber-400 p-4 bg-slate-900/50 rounded-[2rem] border border-amber-500/10 w-fit">
               <div className="flex space-x-1">
                 <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce"></div>
                 <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                 <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
               </div>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Acharya is analyzing your planetary degrees...</span>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input Section */}
        <div className="p-6 bg-slate-900/40 border-t border-amber-500/10 shrink-0">
          <div className="flex space-x-2 overflow-x-auto pb-3 scrollbar-none">
            {quickPrompts.map((p, i) => (
              <button key={i} onClick={() => handleSend(p)} className="px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-amber-500/20 text-[10px] font-black uppercase text-slate-300 transition whitespace-nowrap cursor-pointer">
                {p}
              </button>
            ))}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex items-center space-x-3">
             <input
               type="text"
               value={input}
               onChange={(e) => setInput(e.target.value)}
               placeholder="Ask Acharya about career, love, or remedies..."
               className="flex-1 px-6 py-4 rounded-3xl bg-slate-950/80 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500 transition"
             />
             <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-4 rounded-3xl bg-amber-500 hover:bg-amber-400 text-slate-950 disabled:opacity-30 transition shadow-[0_0_20px_rgba(245,158,11,0.4)] cursor-pointer"
             >
               <Send className="w-6 h-6" />
             </button>
          </form>
        </div>
      </div>

      {/* RIGHT: Birth Chart Context (Desktop Only - 4 cols width equivalent) */}
      <div className="hidden lg:flex flex-col w-80 space-y-6">
         <section className="p-6 rounded-[2.5rem] bg-[#0A0D21]/80 border border-amber-500/20 shadow-xl space-y-4">
            <h4 className="text-[10px] font-black font-heading text-amber-500 uppercase tracking-widest">Grounded Context</h4>

            <div className="space-y-4">
               <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <p className="text-[9px] text-slate-500 font-black uppercase mb-1">Birth Profile</p>
                  <p className="text-sm font-bold text-white truncate">{profile?.name || 'Sagar Mapari'}</p>
                  <p className="text-[10px] text-slate-400 truncate">{profile?.dob} • {profile?.place}</p>
               </div>

               <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                     <p className="text-[8px] text-slate-500 font-black uppercase">Lagna</p>
                     <p className="text-xs font-bold text-amber-400">{chartData?.lagnaRashi?.name}</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                     <p className="text-[8px] text-slate-500 font-black uppercase">Moon</p>
                     <p className="text-xs font-bold text-amber-400">{chartData?.moonRashi?.name}</p>
                  </div>
               </div>

               <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20">
                  <p className="text-[9px] text-amber-500 font-black uppercase mb-1">Active Dasha</p>
                  <p className="text-sm font-bold text-white">{chartData?.currentMahadasha}</p>
               </div>
            </div>

            <button
              onClick={onNavigateToExperts}
              className="w-full mt-2 py-3 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-widest hover:bg-emerald-500/30 transition flex items-center justify-center space-x-2 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Talk to Expert</span>
            </button>
         </section>

         {/* Trust Seals */}
         <div className="p-6 rounded-[2.5rem] bg-slate-900/40 border border-slate-800 space-y-3">
            <div className="flex items-center space-x-3 text-emerald-400">
               <ShieldCheck className="w-5 h-5" />
               <span className="text-[10px] font-bold uppercase">Grounded in Vedic Shastras</span>
            </div>
            <div className="flex items-center space-x-3 text-amber-400">
               <Star className="w-5 h-5" />
               <span className="text-[10px] font-bold uppercase">High-Precision D1 Analysis</span>
            </div>
         </div>
      </div>
    </div>
  );
}
