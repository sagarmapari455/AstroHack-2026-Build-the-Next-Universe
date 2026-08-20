// LocalStorage State Persistence Manager

import { DEFAULT_PROFILE } from '../data/sampleProfiles';

const KEYS = {
  PROFILE: 'astrolive_user_profile',
  CHECKINS: 'astrolive_daily_checkins',
  CHAT_MESSAGES: 'astrolive_ai_chat_messages',
  WALLET_BALANCE: 'astrolive_wallet_balance',
  CALL_HISTORY: 'astrolive_call_history',
  SAVED_MATCHES: 'astrolive_saved_matches',
  NOTIFICATIONS: 'astrolive_notifications',
  SETTINGS: 'astrolive_user_settings'
};

export const Storage = {
  getProfile: () => {
    try {
      const data = localStorage.getItem(KEYS.PROFILE);
      return data ? JSON.parse(data) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  },
  saveProfile: (profile) => {
    localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  },

  getCheckIns: () => {
    try {
      const data = localStorage.getItem(KEYS.CHECKINS);
      return data ? JSON.parse(data) : [
        { date: '2026-08-15', mood: 'good', tags: ['Productive', 'Calm'], note: 'Great alignment in client meeting today.', correlation: 'Moon in 10th house supported career decisions.' },
        { date: '2026-08-16', mood: 'normal', tags: ['Busy', 'Creative'], note: 'Focused on designing app wireframes.', correlation: 'Mercury trine Ascendant boosted intellectual focus.' },
        { date: '2026-08-17', mood: 'good', tags: ['Romantic', 'Joyous'], note: 'Lovely family dinner and peaceful evening.', correlation: 'Venus transit in Taurus activated 2nd house of family bliss.' }
      ];
    } catch {
      return [];
    }
  },
  saveCheckIn: (entry) => {
    const list = Storage.getCheckIns();
    // Filter out if today already exists and replace
    const filtered = list.filter(item => item.date !== entry.date);
    const updated = [entry, ...filtered];
    localStorage.setItem(KEYS.CHECKINS, JSON.stringify(updated));
    return updated;
  },

  getWalletBalance: () => {
    try {
      const data = localStorage.getItem(KEYS.WALLET_BALANCE);
      return data ? parseFloat(data) : 500; // Free ₹500 hackathon welcome credit!
    } catch {
      return 500;
    }
  },
  updateWalletBalance: (newBalance) => {
    localStorage.setItem(KEYS.WALLET_BALANCE, newBalance.toString());
  },

  getSavedMatches: () => {
    try {
      const data = localStorage.getItem(KEYS.SAVED_MATCHES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
  saveMatch: (match) => {
    const list = Storage.getSavedMatches();
    const updated = [match, ...list.filter(m => m.id !== match.id)];
    localStorage.setItem(KEYS.SAVED_MATCHES, JSON.stringify(updated.slice(0, 10)));
    return updated;
  },

  getSettings: () => {
    try {
      const data = localStorage.getItem(KEYS.SETTINGS);
      return data ? JSON.parse(data) : {
        morningNotificationTime: '07:30 AM',
        enableNotifications: true,
        enableSound: true,
        chartStyle: 'north', // 'north' or 'south'
        geminiApiKey: ''
      };
    } catch {
      return {
        morningNotificationTime: '07:30 AM',
        enableNotifications: true,
        enableSound: true,
        chartStyle: 'north',
        geminiApiKey: ''
      };
    }
  },
  saveSettings: (settings) => {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  }
};
