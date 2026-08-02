import React, { useState } from 'react';
import { UserProfile } from '../types';
import { getRankFromElo } from '../lib/eloCalculator';
import { 
  Shield, 
  Coins, 
  Bell, 
  Search, 
  ChevronDown, 
  Flame, 
  Zap, 
  Crown, 
  LogOut, 
  Settings, 
  User as UserIcon,
  CheckCircle2,
  Volume2,
  Radio,
  Gamepad2,
  ShieldCheck
} from 'lucide-react';

interface HeaderProps {
  user: UserProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isQueuing: boolean;
  queueTimer: number;
  onLeaveQueue: () => void;
  onOpenSteamModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  activeTab,
  setActiveTab,
  isQueuing,
  queueTimer,
  onLeaveQueue,
  onOpenSteamModal,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const rank = getRankFromElo(user.elo);

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0F1116]/95 border-b border-white/10 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Status */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('lobby')}>
          <div className="relative flex items-center justify-center w-9 h-9 rounded-md bg-gradient-to-tr from-[#FF6321] to-[#FF9050] shadow-lg shadow-[#FF6321]/20">
            <span className="font-black tracking-tighter text-black text-xl italic font-sans">
              C
            </span>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#00FF88] rounded-full border-2 border-[#0F1116] animate-pulse" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-lg tracking-tighter text-white uppercase italic">
                CS16 FACEIT <span className="text-[#FF6321]">PRO</span>
              </span>
              <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold rounded bg-[#FF6321]/10 text-[#FF6321] border border-[#FF6321]/30">
                1000 FPS
              </span>
            </div>
            <p className="text-[10px] text-white/40 font-mono tracking-wider uppercase">Official Esports Hub</p>
          </div>
        </div>

        {/* Live Match Queue Banner (If Queuing) */}
        {isQueuing && (
          <div className="hidden md:flex items-center gap-3 px-4 py-1.5 rounded-lg bg-[#FF6321]/10 border border-[#FF6321]/40 text-[#FF6321] animate-pulse">
            <Radio className="w-4 h-4 text-[#FF6321] animate-spin" />
            <span className="text-xs font-mono font-bold">SEARCHING MATCH ({formatTimer(queueTimer)})</span>
            <button 
              onClick={onLeaveQueue}
              className="text-[10px] bg-[#FF4B4B]/20 hover:bg-[#FF4B4B]/30 text-[#FF4B4B] px-2 py-0.5 rounded font-bold transition-all"
            >
              CANCEL
            </button>
          </div>
        )}

        {/* Search Bar */}
        <div className="hidden lg:flex items-center flex-1 max-w-xs relative">
          <Search className="w-4 h-4 text-white/30 absolute left-3" />
          <input
            type="text"
            placeholder="Search players, matches, demos..."
            className="w-full pl-9 pr-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#FF6321] transition-all"
          />
        </div>

        {/* User Stats & Controls */}
        <div className="flex items-center gap-3">
          
          {/* Steam Login / Account Status Pill */}
          <button
            onClick={onOpenSteamModal}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#171a21] to-[#2a475e] border border-[#66c0f4]/40 text-[#66c0f4] hover:border-[#66c0f4] text-xs font-bold font-mono transition-all cursor-pointer shadow-md"
            title="Steam OpenID & Firebase Account Sync"
          >
            <Gamepad2 className="w-4 h-4 text-[#66c0f4]" />
            <span className="truncate max-w-[100px]">{user.steamId ? user.username : 'STEAM LOGIN'}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00FF88] animate-pulse" />
          </button>

          {/* ELO & Rank Pill */}
          <div 
            onClick={() => setActiveTab('profile')}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#FF6321]/50 cursor-pointer transition-all"
          >
            <span className="text-base">{rank.badgeUrl}</span>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white">{user.elo} ELO</span>
                <span className="text-[9px] font-mono font-bold px-1 rounded bg-[#FF6321]/20 text-[#FF6321]">
                  {rank.tier}
                </span>
              </div>
              <p className="text-[10px] text-white/40 font-mono">Rank #{user.seasonRank}</p>
            </div>
          </div>

          {/* Coins Balance */}
          <div 
            onClick={() => setActiveTab('store')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-bold cursor-pointer hover:bg-[#FFD700]/20 transition-all"
          >
            <Coins className="w-4 h-4 text-[#FFD700]" />
            <span>{user.coins.toLocaleString()}</span>
          </div>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-[#FF6321]/40 transition-all relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#FF6321] animate-ping" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#FF6321]" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl bg-[#0F1116] border border-white/10 shadow-2xl p-4 z-50 backdrop-blur-2xl">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-3">
                  <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">Notifications</span>
                  <span className="text-[10px] text-[#FF6321] font-semibold cursor-pointer">Mark all read</span>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-xs text-white/80">
                    <p className="font-semibold text-[#00FF88] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Match Found & Allocated
                    </p>
                    <p className="text-[11px] text-white/50 mt-1">Frankfurt #1 (1000 FPS) is ready. Click Connect to join.</p>
                    <span className="text-[9px] text-white/30 mt-1 block font-mono">2 mins ago</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-xs text-white/80">
                    <p className="font-semibold text-[#FFD700] flex items-center gap-1">
                      <Crown className="w-3.5 h-3.5" /> Weekly ELO Bonus
                    </p>
                    <p className="text-[11px] text-white/50 mt-1">You gained +45 ELO for maintaining 7 win streak!</p>
                    <span className="text-[9px] text-white/30 mt-1 block font-mono">1 hour ago</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-0.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#FF6321]/50 transition-all"
            >
              <img
                src={user.avatar}
                alt={user.username}
                className="w-8 h-8 rounded-md object-cover border border-[#FF6321]"
              />
              <ChevronDown className="w-3.5 h-3.5 text-white/50 hidden sm:block pr-1" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl bg-[#0F1116] border border-white/10 shadow-2xl p-3 z-50 backdrop-blur-2xl">
                <div className="px-2 py-2 border-b border-white/10 mb-2">
                  <p className="text-xs font-bold text-white flex items-center gap-1.5">
                    {user.username}
                    <span className="text-xs">{user.flag}</span>
                  </p>
                  <p className="text-[11px] text-[#FF6321] font-mono mt-0.5">{user.steamId}</p>
                </div>

                <div className="space-y-1">
                  <button
                    onClick={() => { onOpenSteamModal?.(); setShowUserMenu(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-[#66c0f4] bg-[#66c0f4]/10 hover:bg-[#66c0f4]/20 transition-all text-left border border-[#66c0f4]/30"
                  >
                    <Gamepad2 className="w-4 h-4 text-[#66c0f4]" /> Steam Auth & Firebase
                  </button>
                  <button
                    onClick={() => { setActiveTab('profile'); setShowUserMenu(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-white/70 hover:bg-white/10 hover:text-white transition-all text-left"
                  >
                    <UserIcon className="w-4 h-4 text-[#FF6321]" /> Profile & Demos
                  </button>
                  <button
                    onClick={() => { setActiveTab('season'); setShowUserMenu(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-white/70 hover:bg-white/10 hover:text-white transition-all text-left"
                  >
                    <Flame className="w-4 h-4 text-[#FFD700]" /> Season Pass ({user.seasonPassLevel})
                  </button>
                  <button
                    onClick={() => { setActiveTab('admin'); setShowUserMenu(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-white/70 hover:bg-white/10 hover:text-white transition-all text-left"
                  >
                    <Settings className="w-4 h-4 text-[#00FF88]" /> Admin Dashboard
                  </button>
                  <button
                    onClick={() => { setActiveTab('architecture'); setShowUserMenu(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-white/70 hover:bg-white/10 hover:text-white transition-all text-left"
                  >
                    <Zap className="w-4 h-4 text-purple-400" /> System Architecture
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
