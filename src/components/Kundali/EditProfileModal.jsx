import React, { useState } from 'react';
import { X, User, Calendar, Clock, MapPin, Sparkles, Check } from 'lucide-react';
import { SAMPLE_PROFILES } from '../../data/sampleProfiles';

export default function EditProfileModal({
  isOpen,
  onClose,
  currentProfile,
  onSaveProfile
}) {
  const [name, setName] = useState(currentProfile?.name || 'Sagar Mapari');
  const [dob, setDob] = useState(currentProfile?.dob || '1998-05-15');
  const [time, setTime] = useState(currentProfile?.time || '08:45');
  const [place, setPlace] = useState(currentProfile?.place || 'Pune, Maharashtra, India');
  const [gender, setGender] = useState(currentProfile?.gender || 'Male');

  if (!isOpen) return null;

  const handleSelectSample = (sample) => {
    setName(sample.name);
    setDob(sample.dob);
    setTime(sample.time);
    setPlace(sample.place);
    setGender(sample.gender);
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSaveProfile({
      name: name.trim() || 'Seeker',
      dob,
      time,
      place,
      gender
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-sm bg-[#0E132B] border border-amber-500/30 rounded-3xl p-5 shadow-2xl relative text-slate-100 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center space-x-2.5 mb-3">
          <div className="p-2 rounded-2xl bg-amber-500/20 text-amber-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base text-amber-300">Birth Details</h3>
            <p className="text-xs text-slate-400">Generates your personalized Kundali</p>
          </div>
        </div>

        {/* Quick Sample Profiles Picker */}
        <div className="mb-4">
          <p className="text-[11px] font-semibold text-slate-400 mb-1.5">Quick Switch Demo Profile</p>
          <div className="grid grid-cols-2 gap-1.5">
            {SAMPLE_PROFILES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSelectSample(sample)}
                className={`px-2.5 py-1.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                  name === sample.name
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="block truncate">{sample.name}</span>
                <span className="text-[9px] text-slate-500 block">{sample.place.split(',')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-3 text-xs">
          <div>
            <label className="block text-slate-300 font-medium mb-1">Full Name</label>
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-2 pl-8 rounded-xl bg-slate-900/90 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
              />
              <User className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Date of Birth</label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-medium mb-1">Birth Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Birth Place / City</label>
            <div className="relative">
              <input
                type="text"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="e.g. Pune, Mumbai, Delhi"
                required
                className="w-full px-3 py-2 pl-8 rounded-xl bg-slate-900/90 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
              />
              <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Gender</label>
            <div className="grid grid-cols-3 gap-2">
              {['Male', 'Female', 'Other'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`py-1.5 rounded-xl border text-center font-medium transition cursor-pointer ${
                    gender === g
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm flex items-center justify-center space-x-1.5 transition shadow-[0_0_20px_rgba(245,158,11,0.4)] cursor-pointer"
          >
            <Check className="w-4 h-4 text-slate-950" />
            <span>Recalculate Kundali</span>
          </button>
        </form>
      </div>
    </div>
  );
}
