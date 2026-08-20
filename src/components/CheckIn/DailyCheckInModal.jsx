import React, { useState } from 'react';
import { X, Sparkles, Smile, Meh, Frown, CheckCircle, Calendar, Flame, ArrowRight, Heart, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DailyCheckInModal({
  isOpen,
  onClose,
  chartData,
  onSaveCheckIn,
  existingCheckIns = []
}) {
  const [selectedMood, setSelectedMood] = useState('good');
  const [selectedTags, setSelectedTags] = useState(['Productive']);
  const [note, setNote] = useState('');
  const [submittedEntry, setSubmittedEntry] = useState(null);

  if (!isOpen) return null;

  const todayStr = new Date().toISOString().split('T')[0];
  const tagsList = ['Productive', 'Calm', 'Romantic', 'Creative', 'Stressful', 'Spiritual', 'Tired', 'Anxious'];

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const getCosmicCorrelation = (mood, tags) => {
    const moonSign = chartData?.moonRashi?.name || 'Taurus';
    const lagna = chartData?.lagnaRashi?.name || 'Gemini';

    if (mood === 'good') {
      if (tags.includes('Productive') || tags.includes('Creative')) {
        return `🌟 Cosmic Alignment: Mars in your 10th house aspected your ${lagna} Lagna, providing executive drive and creative stamina.`;
      }
      return `💖 Venusian Harmony: Moon transiting in ${moonSign} activated your 2nd and 11th houses of peace, domestic contentment, and emotional bliss.`;
    } else if (mood === 'normal') {
      return `⚖️ Balanced Prana: Neutral transit of Saturn in your 9th house fostered steady routine discipline and balanced mental focus.`;
    } else {
      return `🪐 Karmic Cleansing: Mars transit aspecting Rahu triggered temporary restlessness. Chanting your Moon mantra (Om Som Somaya Namah) will restore inner equilibrium.`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const correlation = getCosmicCorrelation(selectedMood, selectedTags);
    const entry = {
      date: todayStr,
      mood: selectedMood,
      tags: selectedTags,
      note: note.trim() || (selectedMood === 'good' ? 'Had a great productive day!' : selectedMood === 'normal' ? 'Steady routine day.' : 'Challenging moments handled with patience.'),
      correlation,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onSaveCheckIn(entry);
    setSubmittedEntry(entry);

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#F59E0B', '#7C3AED', '#10B981']
      });
    } catch (e) {}
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl animate-fade-in">
      <div className="w-full max-w-xl bg-[#0E132B] border border-amber-500/30 rounded-[3.5rem] p-10 shadow-[0_0_120px_rgba(0,0,0,0.9)] relative text-slate-100 max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-amber-500/20">
        <button
          onClick={onClose}
          className="absolute top-8 right-8 p-2 rounded-2xl bg-slate-900 border border-slate-800 text-slate-500 hover:text-white transition cursor-pointer z-10"
        >
          <X className="w-6 h-6" />
        </button>

        {!submittedEntry ? (
          <div className="animate-fade-in">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex p-4 rounded-[2rem] bg-amber-500/10 border border-amber-500/30 text-amber-500 mb-4 shadow-inner">
                <Sparkles className="w-10 h-10 animate-pulse" />
              </div>
              <h3 className="font-heading font-black text-3xl text-white tracking-wide">Evening Reflection</h3>
              <p className="text-[11px] text-amber-500 font-bold uppercase tracking-[0.3em] mt-2">Personalized Experience Log</p>
            </div>

            {/* Mood selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              {[
                { id: 'good', icon: Smile, color: 'emerald', label: 'Radiant', desc: 'Joyous / Success' },
                { id: 'normal', icon: Meh, color: 'amber', label: 'Balanced', desc: 'Steady / Calm' },
                { id: 'difficult', icon: Frown, color: 'rose', label: 'Challenging', desc: 'Tough / Growth' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => { setSelectedMood(m.id); }}
                  className={`p-6 rounded-[2.5rem] border-2 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer ${
                    selectedMood === m.id
                      ? `bg-${m.color}-500/15 border-${m.color}-500 shadow-[0_0_30px_rgba(0,0,0,0.3)] scale-105`
                      : 'bg-slate-900/40 border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  <m.icon className={`w-10 h-10 mb-2 ${selectedMood === m.id ? `text-${m.color}-400` : 'text-slate-600'}`} />
                  <span className={`text-sm font-black uppercase tracking-widest ${selectedMood === m.id ? 'text-white' : 'text-slate-500'}`}>{m.label}</span>
                  <span className="text-[9px] font-bold opacity-60 mt-1">{m.desc}</span>
                </button>
              ))}
            </div>

            {/* Emotion / Activity Tags */}
            <div className="mb-8 space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-4 block">
                What shaped your day?
              </label>
              <div className="flex flex-wrap gap-2 px-2">
                {tagsList.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-lg'
                          : 'bg-slate-900/60 border-slate-800 text-slate-500 hover:border-slate-600'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reflection note */}
            <div className="mb-8 space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-4 block">
                Reflection Note
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="E.g., Balanced an important meeting with a long evening walk..."
                rows={3}
                className="w-full px-8 py-4 rounded-[2rem] bg-slate-950/80 border border-slate-800 text-sm text-white placeholder-slate-700 focus:outline-none focus:border-amber-500/50 transition shadow-inner"
              />
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full py-5 rounded-[2.5rem] bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-base flex items-center justify-center space-x-3 transition shadow-[0_0_40px_rgba(245,158,11,0.4)] cursor-pointer"
            >
              <Sparkles className="w-6 h-6 text-slate-950 fill-current" />
              <span>Reveal Cosmic Correlation</span>
            </button>
          </div>
        ) : (
          /* Success & Insight View */
          <div className="text-center py-6 space-y-8 animate-fade-in">
            <div className="w-24 h-24 mx-auto rounded-[2rem] bg-emerald-500/10 border-2 border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
              <CheckCircle className="w-12 h-12" />
            </div>

            <div className="space-y-2">
              <h3 className="font-heading font-black text-3xl text-white">Entry Recorded!</h3>
              <div className="flex items-center justify-center space-x-3 text-sm font-black uppercase tracking-widest">
                <span className="text-amber-500">4-Day Streak</span>
                <span className="text-slate-600">•</span>
                <span className="text-emerald-400">Karma Logged</span>
              </div>
            </div>

            <section className="p-8 rounded-[3rem] bg-gradient-to-br from-amber-900/20 via-purple-900/20 to-[#0A0D21] border border-amber-500/40 text-left space-y-4 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl"></div>
              <div className="flex items-center space-x-3 text-sm font-black uppercase tracking-widest text-amber-400">
                <Zap className="w-5 h-5 fill-current" />
                <span>Astrological Transit Correlation</span>
              </div>
              <p className="text-lg text-slate-100 leading-relaxed font-medium">
                {submittedEntry.correlation}
              </p>
            </section>

            <button
              onClick={onClose}
              className="w-full py-4 rounded-[2rem] bg-slate-900 hover:bg-slate-800 text-amber-500 hover:text-white font-black uppercase tracking-widest transition cursor-pointer border-2 border-slate-800"
            >
              Return to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
