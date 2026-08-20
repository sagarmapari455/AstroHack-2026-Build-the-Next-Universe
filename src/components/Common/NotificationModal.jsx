import React from 'react';
import { X, Bell, Sparkles, Sun, Moon, CheckCircle, ArrowRight, Star } from 'lucide-react';

export default function NotificationModal({
  isOpen,
  onClose,
  userName = 'Sagar',
  moonRashi = 'Taurus',
  onOpenHoroscope,
  onOpenCheckIn
}) {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 1,
      type: 'morning',
      title: `🌅 Good morning, ${userName}! ✨`,
      message: `Your stars have something interesting planned for you today… 👀 Moon is transiting into ${moonRashi} ♉ — your creative yoga is active. Click to read your secret guidance.`,
      time: '07:30 AM • Today',
      isNew: true,
      actionLabel: 'Reveal Daily Forecast',
      onAction: () => {
        onClose();
        if (onOpenHoroscope) onOpenHoroscope();
      }
    },
    {
      id: 2,
      type: 'transit',
      title: '🪐 Wealth Alert: Jupiter in Gemini',
      message: 'Jupiter aspects your 9th house of fortune today. It\'s a bold day for financial leaps. Luck is on your side! 😉',
      time: '09:15 AM • Today',
      isNew: false
    },
    {
      id: 3,
      type: 'evening',
      title: '🌙 So… how did your day go? 😉',
      message: 'Your stars made a prediction this morning. Did they get it right? Record your daily experience to track your cosmic alignment.',
      time: '08:00 PM • Yesterday',
      isNew: false,
      actionLabel: 'Reflect Now',
      onAction: () => {
        onClose();
        if (onOpenCheckIn) onOpenCheckIn();
      }
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fade-in">
      <div className="w-full max-w-lg bg-[#0E132B] border border-amber-500/30 rounded-[3rem] p-8 shadow-[0_0_100px_rgba(0,0,0,0.8)] relative text-slate-100 overflow-hidden">
        {/* Background cosmic glow */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none"></div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-2xl bg-slate-900 border border-slate-800 text-slate-500 hover:text-white transition cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-4 mb-8 relative z-10">
          <div className="p-4 rounded-[1.5rem] bg-amber-500/10 border border-amber-500/30 text-amber-400 shadow-inner">
            <Bell className="w-8 h-8 animate-tada" />
          </div>
          <div>
            <h3 className="font-heading font-black text-2xl text-white tracking-wide">Cosmic Updates</h3>
            <p className="text-[10px] text-amber-500 font-bold uppercase tracking-[0.2em]">Personalized Morning Routine</p>
          </div>
        </div>

        {/* Notifications list */}
        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-amber-500/20 relative z-10">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-6 rounded-[2.5rem] border transition-all duration-500 ${
                n.isNew
                  ? 'bg-amber-500/10 border-amber-500/40 shadow-[0_0_30px_rgba(245,158,11,0.1)]'
                  : 'bg-slate-900/60 border-slate-800'
              } group hover:scale-[1.02]`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                   {n.type === 'morning' ? <Sun className="w-4 h-4 text-amber-400" /> : n.type === 'evening' ? <Moon className="w-4 h-4 text-purple-400" /> : <Star className="w-4 h-4 text-blue-400" />}
                   <span>{n.title}</span>
                </span>
                {n.isNew && (
                  <span className="text-[10px] font-black px-3 py-1 rounded-full bg-amber-500 text-slate-950 shadow-lg">
                    NEW
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-4">{n.message}</p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
                <span className="text-[10px] text-slate-500 font-bold uppercase">{n.time}</span>
                {n.actionLabel && (
                  <button
                    onClick={n.onAction}
                    className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 text-xs font-black uppercase tracking-widest transition cursor-pointer"
                  >
                    <span>{n.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-between text-[11px] relative z-10">
          <span className="flex items-center space-x-2 text-emerald-400 font-bold uppercase tracking-widest">
            <CheckCircle className="w-4 h-4" />
            <span>Schedule Active (07:30 AM)</span>
          </span>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-slate-900 text-amber-500 hover:text-white font-black uppercase tracking-widest transition cursor-pointer border border-slate-800"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
