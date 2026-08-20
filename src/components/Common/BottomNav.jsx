import React from 'react';
import { Home, Sparkles, MessageSquare, HeartHandshake, PhoneCall, Compass } from 'lucide-react';

export default function BottomNav({ currentTab, setTab }) {
  const tabs = [
    { id: 'home', label: 'Daily', icon: Home },
    { id: 'kundali', label: 'Kundali', icon: Sparkles },
    { id: 'chat', label: 'AI Jyotish', icon: MessageSquare, badge: 'AI' },
    { id: 'matching', label: 'Matching', icon: HeartHandshake },
    { id: 'experts', label: 'Consult', icon: PhoneCall, badge: 'Live' },
    { id: 'vault', label: 'Numerology', icon: Compass }
  ];

  const handleTabClick = (tabId) => {
    setTab(tabId);
  };

  return (
    <nav className="w-full bg-[#0D1127]/90 backdrop-blur-xl border-t border-amber-500/20 px-2 py-2 flex items-center justify-around shrink-0 z-20 shadow-[0_-10px_25px_rgba(0,0,0,0.5)]" aria-label="Bottom Navigation">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all relative cursor-pointer group ${
              isActive ? 'text-amber-400' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {/* Active Glow Pill */}
            {isActive && (
              <div className="absolute inset-0 bg-amber-500/15 rounded-xl border border-amber-500/30 scale-105 transition-transform duration-200"></div>
            )}

            <div className="relative">
              <Icon
                className={`w-5 h-5 transition-transform duration-200 ${
                  isActive ? 'scale-110 text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]' : 'group-hover:scale-105'
                }`}
              />

              {/* Badge if any */}
              {tab.badge && (
                <span
                  className={`absolute -top-1.5 -right-2 px-1 text-[9px] font-bold rounded-full border ${
                    tab.badge === 'AI'
                      ? 'bg-purple-600 text-white border-purple-400 animate-pulse'
                      : 'bg-emerald-500 text-slate-950 border-emerald-300'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </div>

            <span
              className={`text-[10px] mt-1 font-medium transition-all ${
                isActive ? 'font-bold text-amber-300 scale-105' : 'text-slate-400'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
