import React, { useState, useEffect } from 'react';
import MainLayout from './components/Common/MainLayout';
import NotificationModal from './components/Common/NotificationModal';
import WalletModal from './components/Common/WalletModal';
import DailyCheckInModal from './components/CheckIn/DailyCheckInModal';
import EditProfileModal from './components/Kundali/EditProfileModal';

import HomeScreen from './components/Home/HomeScreen';
import KundaliScreen from './components/Kundali/KundaliScreen';
import AiChatScreen from './components/AiChat/AiChatScreen';
import MatchingScreen from './components/Matching/MatchingScreen';
import ExpertsScreen from './components/Experts/ExpertsScreen';
import NumerologyScreen from './components/Numerology/NumerologyScreen';
import HoroscopeScreen from './components/Horoscope/HoroscopeScreen';

import { Storage } from './utils/storage';
import { calculateBirthChart } from './utils/vedicAstrology';

export default function App() {
  // State
  const [profile, setProfile] = useState(() => Storage.getProfile());
  const [chartData, setChartData] = useState(() => calculateBirthChart(profile));
  const [walletBalance, setWalletBalance] = useState(() => Storage.getWalletBalance());
  const [checkIns, setCheckIns] = useState(() => Storage.getCheckIns());
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'kundali' | 'chat' | 'matching' | 'experts' | 'vault' | 'horoscope'

  // Modals
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  // Recalculate chart whenever profile changes
  useEffect(() => {
    const calculated = calculateBirthChart(profile);
    setChartData(calculated);
    Storage.saveProfile(profile);
  }, [profile]);

  // Handle Profile Update
  const handleSaveProfile = (newProfile) => {
    setProfile(newProfile);
  };

  // Handle Wallet Recharge
  const handleRecharge = (amount) => {
    const updated = walletBalance + amount;
    setWalletBalance(updated);
    Storage.updateWalletBalance(updated);
  };

  // Handle Wallet Deduct during consultation
  const handleDeductWallet = (amount) => {
    const updated = Math.max(0, walletBalance - amount);
    setWalletBalance(updated);
    Storage.updateWalletBalance(updated);
  };

  // Handle Daily Check In
  const handleSaveCheckIn = (entry) => {
    const updatedList = Storage.saveCheckIn(entry);
    setCheckIns(updatedList);
  };

  // Trigger Morning Notification Simulation
  const triggerMorningNotification = () => {
    setIsNotificationOpen(true);
  };

  return (
    <>
      <MainLayout
        activeTab={activeTab}
        setTab={setActiveTab}
        profile={profile}
        chartData={chartData}
        walletBalance={walletBalance}
        onOpenWallet={() => setIsWalletOpen(true)}
        onOpenNotifications={() => setIsNotificationOpen(true)}
        onOpenProfile={() => setIsEditProfileOpen(true)}
        unreadCount={1}
        onTriggerMorningAlarm={triggerMorningNotification}
      >
        {/* Tab Views */}
        {activeTab === 'home' && (
          <HomeScreen
            profile={profile}
            chartData={chartData}
            onNavigate={(tab) => {
              setActiveTab(tab);
            }}
            onOpenCheckIn={() => setIsCheckInOpen(true)}
            onTriggerMorningNotification={triggerMorningNotification}
            checkInHistory={checkIns}
          />
        )}

        {activeTab === 'kundali' && (
          <KundaliScreen
            profile={profile}
            chartData={chartData}
            onOpenEditProfile={() => setIsEditProfileOpen(true)}
          />
        )}

        {activeTab === 'chat' && (
          <AiChatScreen
            profile={profile}
            chartData={chartData}
            onNavigateToExperts={() => setActiveTab('experts')}
          />
        )}

        {activeTab === 'matching' && (
          <MatchingScreen profile={profile} />
        )}

        {activeTab === 'experts' && (
          <ExpertsScreen
            walletBalance={walletBalance}
            onDeductWallet={handleDeductWallet}
            onOpenWallet={() => setIsWalletOpen(true)}
          />
        )}

        {activeTab === 'vault' && (
          <NumerologyScreen
            profile={profile}
            chartData={chartData}
          />
        )}

        {activeTab === 'horoscope' && (
          <HoroscopeScreen chartData={chartData} />
        )}
      </MainLayout>

      {/* Global Interactive Modals */}
      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        userName={profile?.name?.split(' ')[0] || 'Sagar'}
        moonRashi={chartData?.moonRashi?.name || 'Taurus'}
        onOpenHoroscope={() => setActiveTab('horoscope')}
        onOpenCheckIn={() => setIsCheckInOpen(true)}
      />

      <WalletModal
        isOpen={isWalletOpen}
        onClose={() => setIsWalletOpen(false)}
        walletBalance={walletBalance}
        onRecharge={handleRecharge}
      />

      <DailyCheckInModal
        isOpen={isCheckInOpen}
        onClose={() => setIsCheckInOpen(false)}
        chartData={chartData}
        onSaveCheckIn={handleSaveCheckIn}
        existingCheckIns={checkIns}
      />

      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        currentProfile={profile}
        onSaveProfile={handleSaveProfile}
      />
    </>
  );
}
