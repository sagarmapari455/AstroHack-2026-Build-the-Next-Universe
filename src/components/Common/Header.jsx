import React from 'react';
import { Sparkles, Bell, Wallet, UserCircle, Settings } from 'lucide-react';

export default function Header({
  profile,
  chartData,
  walletBalance,
  onOpenWallet,
  onOpenNotifications,
  onOpenProfile,
  onOpenSettings,
  unreadCount = 1
}) {
  return (
    <header className="w-full px-4 py-3 bg-[#0A0D21]/80 backdrop-blur-lg border-b border-amber-500/15 flex items-center justify-between shrink-0 z-20">
      {/* User Info & Rashi Avatar */}
      <div
        onClick={onOpenProfile}
        className="flex items-center space-x-2.5 cursor-pointer group"
      >
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-600 via-purple-600 to-indigo-500 p-[1.5px] shadow-[0_0_12px_rgba(245,158,11,0.3)] group-hover:scale-105 transition-transform">
          <div className="w-full h-full rounded-full bg-[#0E122A] flex items-center justify-center text-base">
            <span>{chartData?.moonRashi?.symbol || '♈'}</span>
          </div>
        </div>
        <div>
          <div className="flex items-center space-x-1.5">
            <span className="text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
              {profile?.name || 'Sagar Mapari'}
            </span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              {chartData?.moonRashi?.name || 'Taurus'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            {chartData?.nakshatra?.name || 'Rohini'} • Lagna: {chartData?.lagnaRashi?.name || 'Gemini'}
          </p>
        </div>
      </div>

      {/* Action Buttons: Wallet & Notifications */}
      <div className="flex items-center space-x-2">
        {/* Wallet Balance Pill */}
        <button
          onClick={() => {
            onOpenWallet();
          }}
          className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-amber-950/40 border border-amber-500/30 text-amber-300 hover:bg-amber-900/50 transition shadow-sm cursor-pointer"
        >
          <Wallet className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-xs font-bold font-mono">₹{walletBalance}</span>
          <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-1 rounded-full">+</span>
        </button>

        {/* Notifications Bell */}
        <button
          onClick={() => {
            onOpenNotifications();
          }}
          className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 relative transition cursor-pointer"
          title="Notifications & Morning Updates"
        >
          <Bell className="w-4 h-4 text-slate-200" />
          {unreadCount > 0 && (
            <span className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-rose-500 border-2 border-[#0A0D21] animate-pulse"></span>
          )}
        </button>
      </div>
    </header>
  );
}
