import React, { useState } from 'react';
import { X, Wallet, Sparkles, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function WalletModal({
  isOpen,
  onClose,
  walletBalance,
  onRecharge
}) {
  const [selectedAmount, setSelectedAmount] = useState(250);
  const [isProcessing, setIsProcessing] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const amounts = [100, 250, 500, 1000];

  const handleTopUp = () => {
    setIsProcessing(true);

    setTimeout(() => {
      onRecharge(selectedAmount);
      setIsProcessing(false);
      setSuccessMsg(`Successfully added ₹${selectedAmount} to your AstroLive wallet!`);

      try {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#F59E0B', '#7C3AED', '#10B981']
        });
      } catch (e) {}

      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 1800);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl animate-fade-in">
      <div className="w-full max-w-lg bg-[#0E132B] border border-amber-500/30 rounded-[3.5rem] p-10 shadow-[0_0_120px_rgba(0,0,0,0.9)] relative text-slate-100 overflow-hidden">
        {/* Background cosmic glow */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none"></div>

        <button
          onClick={onClose}
          className="absolute top-8 right-8 p-2 rounded-2xl bg-slate-900 border border-slate-800 text-slate-500 hover:text-white transition cursor-pointer z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center space-x-4 mb-8 relative z-10">
          <div className="p-4 rounded-[1.5rem] bg-gradient-to-tr from-amber-600 to-yellow-400 text-slate-950 font-bold shadow-xl">
            <Wallet className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-heading font-black text-2xl text-white tracking-wide">AstroLive Wallet</h3>
            <p className="text-[10px] text-amber-500 font-bold uppercase tracking-[0.2em] mt-1">Premium Consultation Credits</p>
          </div>
        </div>

        {/* Current Balance Card */}
        <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-amber-500/15 via-purple-900/10 to-slate-900 border border-amber-500/30 mb-8 text-center relative z-10 overflow-hidden">
           <div className="absolute top-0 right-0 p-2"><Sparkles className="w-5 h-5 text-amber-500/30" /></div>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-2">Available Balance</p>
          <div className="text-5xl font-black font-mono text-amber-400 drop-shadow-[0_0_30px_rgba(245,158,11,0.5)]">
            ₹{walletBalance}
          </div>
          <p className="text-xs text-slate-400 mt-4 flex items-center justify-center space-x-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Includes hackathon complimentary credits</span>
          </p>
        </div>

        {successMsg ? (
          <div className="p-8 rounded-[2.5rem] bg-emerald-950/40 border-2 border-emerald-500/40 text-emerald-300 text-center space-y-4 animate-fade-in relative z-10">
            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto border border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
               <CheckCircle2 className="w-8 h-8 text-emerald-400 animate-bounce" />
            </div>
            <p className="text-base font-bold text-white">{successMsg}</p>
          </div>
        ) : (
          <div className="relative z-10 animate-fade-in">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4 mb-3 block">Choose Top-up Amount</p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {amounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => setSelectedAmount(amt)}
                  className={`p-6 rounded-[2rem] border-2 text-center font-mono font-black transition-all duration-300 cursor-pointer ${
                    selectedAmount === amt
                      ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-xl scale-105'
                      : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xl">₹{amt}</span>
                  {amt === 500 && (
                    <span className="block text-[8px] font-black uppercase tracking-tighter mt-1 opacity-80">Best Value</span>
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={handleTopUp}
              disabled={isProcessing}
              className="w-full py-5 rounded-[2.5rem] bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-base flex items-center justify-center space-x-3 transition shadow-[0_0_40px_rgba(245,158,11,0.4)] cursor-pointer disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <div className="w-6 h-6 border-4 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                  <span>Securing Cosmic Funds...</span>
                </>
              ) : (
                <>
                  <Zap className="w-6 h-6 text-slate-950 fill-current" />
                  <span>Recharge ₹{selectedAmount} Instantly</span>
                </>
              )}
            </button>
          </div>
        )}

        <div className="mt-8 flex items-center justify-center space-x-3 text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] relative z-10">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <span>Secured by Vedic Encryption Protocol</span>
        </div>
      </div>
    </div>
  );
}
