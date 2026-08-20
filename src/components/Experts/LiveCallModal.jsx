import React, { useState, useEffect } from 'react';
import {
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  Video,
  VideoOff,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Star,
  DollarSign
} from 'lucide-react';

export default function LiveCallModal({
  isOpen,
  onClose,
  astrologer,
  callType = 'voice', // 'voice' | 'video' | 'chat'
  walletBalance,
  onDeductWallet
}) {
  const [seconds, setSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(callType === 'video');
  const [activeTab, setActiveTab] = useState('call'); // 'call' | 'notes' | 'chat'
  const [callNotes, setCallNotes] = useState('');
  const [simulatedChat, setSimulatedChat] = useState([
    { sender: 'astro', text: `Namaste! I am ${astrologer?.name || 'Acharya'}. I have opened your Prashna Kundali. What is your primary query?`, time: '00:02' }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Call timer & per-minute wallet deduction
  useEffect(() => {
    if (!isOpen) {
      setSeconds(0);
      return;
    }

    const interval = setInterval(() => {
      setSeconds((prev) => {
        const next = prev + 1;
        // Deduct every 60 seconds
        if (next > 0 && next % 60 === 0) {
          const rate = astrologer?.ratePerMin || 35;
          onDeductWallet(rate);
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, astrologer, onDeductWallet]);

  if (!isOpen || !astrologer) return null;

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    onClose();
  };

  const handleSendInCallChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { sender: 'user', text: chatInput, time: formatTime(seconds) };
    setSimulatedChat((prev) => [...prev, userMsg]);
    setChatInput('');

    setTimeout(() => {
      const replies = [
        'I see strong planetary support from Jupiter in your 9th house.',
        'Consider wearing silver ring on little finger for Moon peace.',
        'The sub-lord period shifts favorably from next month.'
      ];
      const replyMsg = {
        sender: 'astro',
        text: replies[Math.floor(Math.random() * replies.length)],
        time: formatTime(seconds + 2)
      };
      setSimulatedChat((prev) => [...prev, replyMsg]);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-lg animate-fade-in">
      <div className="w-full max-w-md bg-[#0A0D1F] border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[600px] max-h-[92vh] text-slate-100 relative">
        {/* Top consultation status bar */}
        <div className="px-4 py-2.5 bg-[#0F142E] border-b border-amber-500/20 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              {callType === 'video' ? 'Live Video Session' : 'Live Voice Consultation'}
            </span>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <span className="font-mono text-amber-300 font-bold bg-amber-950/60 px-2 py-0.5 rounded-lg border border-amber-500/30">
              {formatTime(seconds)}
            </span>
            <span className="text-[11px] text-slate-400 font-mono">
              ₹{astrologer.ratePerMin}/min
            </span>
          </div>
        </div>

        {/* Tab Switcher (Call Screen, In-Call Chat, Notes) */}
        <div className="grid grid-cols-3 bg-[#070A18] border-b border-slate-800 text-xs shrink-0">
          <button
            onClick={() => setActiveTab('call')}
            className={`py-2 text-center font-semibold transition cursor-pointer ${
              activeTab === 'call' ? 'text-amber-400 border-b-2 border-amber-400 bg-amber-500/10' : 'text-slate-400'
            }`}
          >
            Session View
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`py-2 text-center font-semibold transition cursor-pointer ${
              activeTab === 'chat' ? 'text-amber-400 border-b-2 border-amber-400 bg-amber-500/10' : 'text-slate-400'
            }`}
          >
            In-Call Chat ({simulatedChat.length})
          </button>
          <button
            onClick={() => setActiveTab('notes')}
            className={`py-2 text-center font-semibold transition cursor-pointer ${
              activeTab === 'notes' ? 'text-amber-400 border-b-2 border-amber-400 bg-amber-500/10' : 'text-slate-400'
            }`}
          >
            Prashna Notes
          </button>
        </div>

        {/* Tab 1: Main Call & Video Visualization */}
        {activeTab === 'call' && (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden bg-gradient-to-b from-[#0F142E] via-[#0A0D1F] to-[#060812]">
            {/* Background pulsating aura */}
            <div className="absolute w-64 h-64 bg-amber-500/10 rounded-full blur-3xl animate-pulse"></div>

            {/* Astrologer Avatar with speaking audio waves */}
            <div className="relative mb-4 z-10">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-amber-500 via-purple-500 to-emerald-400 shadow-[0_0_35px_rgba(245,158,11,0.4)]">
                <img
                  src={astrologer.avatar}
                  alt={astrologer.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              {/* Dynamic waveform simulation */}
              <div className="flex items-center justify-center space-x-1 mt-3 h-6">
                {[4, 12, 20, 8, 24, 16, 6, 22, 14, 8, 18, 4].map((h, i) => (
                  <span
                    key={i}
                    className="w-1 bg-amber-400 rounded-full animate-pulse"
                    style={{
                      height: `${(h * (1 + (seconds % 3))) % 24 + 4}px`,
                      animationDelay: `${i * 0.1}s`
                    }}
                  ></span>
                ))}
              </div>
            </div>

            <h3 className="text-base font-bold text-white font-heading z-10">{astrologer.name}</h3>
            <p className="text-xs text-amber-300 z-10">{astrologer.title}</p>
            <p className="text-[11px] text-slate-400 mt-1 max-w-xs z-10">
              Astrologer is analyzing your planetary dasha timeline...
            </p>

            {/* Quick in-call advice badge */}
            <div className="mt-4 p-2.5 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-[11px] text-amber-200/90 max-w-xs z-10">
              ✨ Transit Insight: Focus queries around your 10th house career growth & Sade Sati remedies.
            </div>
          </div>
        )}

        {/* Tab 2: In-Call Chat */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col bg-[#070A18] overflow-hidden">
            <div className="flex-1 p-3 overflow-y-auto space-y-2 text-xs">
              {simulatedChat.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[9px] text-slate-500 mb-0.5">{msg.time}</span>
                  <div
                    className={`max-w-[85%] p-2.5 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendInCallChat} className="p-2 bg-[#0C1027] border-t border-slate-800 flex space-x-1.5">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type query to astrologer..."
                className="flex-1 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>
        )}

        {/* Tab 3: Consultation Notes */}
        {activeTab === 'notes' && (
          <div className="flex-1 p-4 bg-[#070A18] overflow-y-auto text-xs space-y-2">
            <label className="block text-slate-300 font-semibold">
              Live Astrologer Recommendations & Mantras:
            </label>
            <textarea
              value={callNotes}
              onChange={(e) => setCallNotes(e.target.value)}
              placeholder="Take notes of remedies, gemstones, fasting days suggested by the astrologer..."
              rows={8}
              className="w-full p-3 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            <p className="text-[10px] text-slate-500">
              Notes will be saved locally with your consultation transcript.
            </p>
          </div>
        )}

        {/* Bottom Call Action Control Bar */}
        <div className="p-4 bg-[#0B0E24] border-t border-amber-500/20 flex items-center justify-around shrink-0 z-20">
          {/* Mute Button */}
          <button
            onClick={() => {
              setIsMuted(!isMuted);
            }}
            className={`p-3 rounded-2xl border transition cursor-pointer ${
              isMuted ? 'bg-rose-500/20 border-rose-500 text-rose-300' : 'bg-slate-800 border-slate-700 text-slate-200'
            }`}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* Video Toggle */}
          {callType === 'video' && (
            <button
              onClick={() => {
                setIsVideoOn(!isVideoOn);
              }}
              className={`p-3 rounded-2xl border transition cursor-pointer ${
                !isVideoOn ? 'bg-rose-500/20 border-rose-500 text-rose-300' : 'bg-slate-800 border-slate-700 text-slate-200'
              }`}
            >
              {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>
          )}

          {/* End Call Button */}
          <button
            onClick={handleEndCall}
            className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center space-x-2 transition shadow-[0_0_20px_rgba(225,29,72,0.4)] cursor-pointer"
          >
            <PhoneOff className="w-4 h-4" />
            <span>End Call</span>
          </button>
        </div>
      </div>
    </div>
  );
}
