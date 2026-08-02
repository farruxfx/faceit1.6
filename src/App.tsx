import React, { useState, useEffect } from 'react';
import { CURRENT_USER, MOCK_MATCH, MOCK_SERVERS } from './data/mockData';
import { UserProfile, MatchRoom, GameServer } from './types';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { MatchmakingLobby } from './components/MatchmakingLobby';
import { PlayerProfile } from './components/PlayerProfile';
import { HLTVStatsEngine } from './components/HLTVStatsEngine';
import { LeaderboardView } from './components/LeaderboardView';
import { TournamentSystem } from './components/TournamentSystem';
import { AICoachHub } from './components/AICoachHub';
import { ServerSystemView } from './components/ServerSystemView';
import { AntiCheatView } from './components/AntiCheatView';
import { SeasonPassView } from './components/SeasonPassView';
import { StoreView } from './components/StoreView';
import { AdminPanel } from './components/AdminPanel';
import { SystemArchitectureModal } from './components/SystemArchitectureModal';
import { ChatVoiceOverlay } from './components/ChatVoiceOverlay';
import { RecentMatches } from './components/RecentMatches';
import { SteamLoginModal } from './components/SteamLoginModal';
import { auth, subscribeToUserProfile } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

export default function App() {
  const [user, setUser] = useState<UserProfile>(CURRENT_USER);
  const [match, setMatch] = useState<MatchRoom>(MOCK_MATCH);
  const [servers, setServers] = useState<GameServer[]>(MOCK_SERVERS);
  const [activeTab, setActiveTab] = useState<string>('lobby');
  const [isQueuing, setIsQueuing] = useState<boolean>(false);
  const [queueTimer, setQueueTimer] = useState<number>(0);
  const [isSteamModalOpen, setIsSteamModalOpen] = useState<boolean>(false);

  // Subscribe to Firebase Auth & Firestore user profile changes
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        const unsubscribeProfile = subscribeToUserProfile(fbUser.uid, (updatedProfile) => {
          if (updatedProfile) {
            setUser((prev) => ({
              ...prev,
              ...updatedProfile,
              avatar: updatedProfile.avatarUrl || prev.avatar,
              steamId: updatedProfile.steamId || prev.steamId,
            }));
          }
        });
        return () => unsubscribeProfile();
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // Queue timer ticker
  useEffect(() => {
    let interval: any = null;
    if (isQueuing) {
      interval = setInterval(() => {
        setQueueTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setQueueTimer(0);
    }
    return () => clearInterval(interval);
  }, [isQueuing]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0B0E] via-[#0F1116] to-[#0A0B0E] text-white font-sans selection:bg-[#FF6321] selection:text-black relative overflow-x-hidden">
      
      {/* Background Ambient Lighting */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-[#FF6321]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-[#FF9050]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Header Bar */}
      <Header
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isQueuing={isQueuing}
        queueTimer={queueTimer}
        onLeaveQueue={() => setIsQueuing(false)}
        onOpenSteamModal={() => setIsSteamModalOpen(true)}
      />

      {/* Primary Navigation Tabs */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasActiveMatch={match.status === 'live'}
      />

      {/* Main View Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {activeTab === 'lobby' && (
          <MatchmakingLobby
            user={user}
            match={match}
            setMatch={setMatch}
            servers={servers}
            isQueuing={isQueuing}
            setIsQueuing={setIsQueuing}
            queueTimer={queueTimer}
            onConnectMatch={() => setActiveTab('lobby')}
          />
        )}

        {activeTab === 'matchroom' && (
          <MatchmakingLobby
            user={user}
            match={match}
            setMatch={setMatch}
            servers={servers}
            isQueuing={isQueuing}
            setIsQueuing={setIsQueuing}
            queueTimer={queueTimer}
            onConnectMatch={() => setActiveTab('matchroom')}
          />
        )}

        {activeTab === 'matches' && (
          <RecentMatches onAnalyzeWithAi={() => setActiveTab('aicoach')} />
        )}

        {activeTab === 'profile' && <PlayerProfile user={user} />}

        {activeTab === 'hltv' && <HLTVStatsEngine user={user} />}

        {activeTab === 'leaderboard' && <LeaderboardView />}

        {activeTab === 'tournaments' && <TournamentSystem />}

        {activeTab === 'aicoach' && <AICoachHub user={user} />}

        {activeTab === 'servers' && <ServerSystemView servers={servers} />}

        {activeTab === 'anticheat' && <AntiCheatView />}

        {activeTab === 'season' && <SeasonPassView user={user} />}

        {activeTab === 'store' && <StoreView user={user} />}

        {activeTab === 'admin' && <AdminPanel servers={servers} />}

        {activeTab === 'architecture' && <SystemArchitectureModal />}
      </main>

      {/* Floating Tactical Chat & Voice Overlay */}
      <ChatVoiceOverlay />

      {/* Steam Authorization Modal */}
      <SteamLoginModal
        isOpen={isSteamModalOpen}
        onClose={() => setIsSteamModalOpen(false)}
        currentUser={user}
        onSteamAuthenticated={(authenticatedUser) => {
          setUser(authenticatedUser);
        }}
      />

      {/* Footer */}
      <footer className="w-full border-t border-white/10 bg-[#0F1116] py-6 mt-12 text-center text-xs font-mono text-white/40">
        <p>CS16 FACEIT PRO © 2026. Official Counter-Strike 1.6 Esports Matchmaking Platform.</p>
        <p className="mt-1 text-[10px] text-white/20">1000 FPS Tickrate Dedicated Servers • Kernel Anti-Cheat Protected • HLTV 2.0 Rating</p>
      </footer>

    </div>
  );
}
