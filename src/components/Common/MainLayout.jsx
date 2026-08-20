import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import BottomNav from './BottomNav';
import StarfieldBackground from './StarfieldBackground';
import { Bell } from 'lucide-react';

export default function MainLayout({
  children,
  activeTab,
  setTab,
  profile,
  chartData,
  walletBalance,
  onOpenWallet,
  onOpenNotifications,
  onOpenProfile,
  unreadCount,
  onTriggerMorningAlarm
}) {
  return (
    <div className="min-h-screen bg-[#070913] text-slate-100 font-sans selection:bg-amber-500 selection:text-black flex overflow-hidden">
      {/* Animated Background */}
      <StarfieldBackground />

      {/* Desktop Sidebar */}
      <Sidebar
        currentTab={activeTab}
        setTab={setTab}
        profile={profile}
        chartData={chartData}
        walletBalance={walletBalance}
        onOpenWallet={onOpenWallet}
        onOpenNotifications={onOpenNotifications}
        onOpenProfile={onOpenProfile}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative z-10 w-full min-w-0 h-screen overflow-hidden">
        {/* Mobile Header (Hidden on Desktop) */}
        <div className="md:hidden sticky top-0 z-30 shrink-0">
          <Header
            profile={profile}
            chartData={chartData}
            walletBalance={walletBalance}
            onOpenWallet={onOpenWallet}
            onOpenNotifications={onOpenNotifications}
            onOpenProfile={onOpenProfile}
            unreadCount={unreadCount}
          />
        </div>

        {/* Desktop Top Bar / Toolbar (Subtle) */}
        <div className="hidden md:flex items-center justify-between px-8 py-4 bg-[#0A0D21]/30 backdrop-blur-sm border-b border-amber-500/10 shrink-0">
          <div>
            <h2 className="text-lg font-heading font-bold text-slate-100 capitalize">
              {activeTab === 'chat' ? 'Acharya AI JYOTISH' : activeTab === 'home' ? 'Daily Dashboard' : activeTab}
            </h2>
          </div>

          <div className="flex items-center space-x-4">
             {/* Simulation Tool */}
             <button
              onClick={onTriggerMorningAlarm}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20 transition cursor-pointer text-xs font-bold"
            >
              <Bell className="w-3.5 h-3.5 animate-bounce" />
              <span>Simulate Morning Alert</span>
            </button>

            {/* Wallet Quick View */}
            <div className="flex items-center space-x-3 bg-slate-900/50 px-4 py-2 rounded-xl border border-slate-800">
               <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Wallet</span>
               <span className="text-sm font-mono font-bold text-amber-400">₹{walletBalance}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Screen Content */}
        <main className="flex-1 overflow-y-auto scroll-smooth">
          <div className="max-w-6xl mx-auto w-full p-4 md:p-8">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Navigation (Hidden on Desktop) */}
        <div className="md:hidden sticky bottom-0 z-30 shrink-0">
          <BottomNav
            currentTab={activeTab}
            setTab={setTab}
          />
        </div>
      </div>
    </div>
  );
}
