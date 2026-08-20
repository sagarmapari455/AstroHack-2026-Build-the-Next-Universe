import React from 'react';
import {
  Home,
  Sparkles,
  MessageSquare,
  HeartHandshake,
  PhoneCall,
  Compass,
  CalendarDays,
  UserCircle,
  Settings,
  Bell,
  Wallet
} from 'lucide-react';

export default function Sidebar({ currentTab, setTab, profile, chartData, walletBalance, onOpenWallet, onOpenNotifications, onOpenProfile }) {
  const menuItems = [
    { id: 'home', label: 'Daily Dashboard', icon: Home },
    { id: 'kundali', label: 'Janam Kundali', icon: Sparkles },
    { id: 'chat', label: 'Acharya AI Chat', icon: MessageSquare, badge: 'AI' },
    { id: 'matching', label: 'Kundali Matching', icon: HeartHandshake },
    { id: 'experts', label: 'Talk to Experts', icon: PhoneCall, badge: 'Live' },
    { id: 'horoscope', label: 'Rashi Horoscope', icon: CalendarDays },
    { id: 'vault', label: 'Numerology', icon: Compass }
  ];

  const handleNavClick = (id) => {
    setTab(id);
  };

  return (
    <aside className="hidden md:flex flex-col w-72 bg-[#0A0D21]/95 backdrop-blur-xl border-r border-amber-500/20 h-screen sticky top-0 z-30 overflow-y-auto scrollbar-none">
      {/* App Logo/Branding */}
      <div className="p-6 border-b border-amber-500/10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.4)]">
            <Sparkles className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <h1 className="text-xl font-black font-heading tracking-wider text-amber-400">ASTROLIVE</h1>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Vedic Wisdom</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 group cursor-pointer ${
                isActive
                  ? 'bg-amber-500/15 border border-amber-500/30 text-amber-300 shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110 drop-shadow-[0_0_5px_rgba(245,158,11,0.5)]' : 'group-hover:scale-110'}`} />
                <span className={`text-sm font-semibold ${isActive ? 'font-bold' : ''}`}>{item.label}</span>
              </div>

              {item.badge && (
                <span className={`px-2 py-0.5 text-[10px] font-black rounded-lg border ${
                  item.badge === 'AI'
                    ? 'bg-purple-600/20 text-purple-300 border-purple-500/30'
                    : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Quick Controls & Wallet */}
      <div className="p-4 border-t border-amber-500/10 bg-[#07091A]/50 space-y-3">
        {/* Wallet Balance */}
        <button
          onClick={() => { onOpenWallet(); }}
          className="w-full p-3 rounded-2xl bg-slate-900/80 border border-amber-500/20 hover:border-amber-500/40 flex items-center justify-between group transition cursor-pointer"
        >
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 group-hover:scale-110 transition">
              <Wallet className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-slate-500 font-bold uppercase">Balance</p>
              <p className="text-sm font-mono font-bold text-slate-100">₹{walletBalance}</p>
            </div>
          </div>
          <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs group-hover:scale-110 transition">+</span>
        </button>

        {/* Profile Card */}
        <div
          onClick={onOpenProfile}
          className="p-3 rounded-2xl bg-gradient-to-br from-[#1A1E35] to-[#0D1024] border border-slate-800 hover:border-amber-500/30 transition cursor-pointer group flex items-center space-x-3"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-xl border border-slate-700 group-hover:scale-105 transition">
             <span>{chartData?.moonRashi?.symbol || '♈'}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-100 truncate">{profile?.name || 'Sagar Mapari'}</p>
            <p className="text-[10px] text-amber-500 font-bold uppercase">{chartData?.moonRashi?.name || 'Taurus'} Moon</p>
          </div>
          <Settings className="w-4 h-4 text-slate-500 group-hover:text-amber-400 group-hover:rotate-45 transition-all" />
        </div>
      </div>
    </aside>
  );
}
