import React, { useState } from 'react';
import { UserProfile } from '../types';
import { getRankFromElo } from '../lib/eloCalculator';
import { RecentMatches } from './RecentMatches';
import { 
  BarChart2, 
  Target, 
  Crosshair, 
  Award, 
  Trophy, 
  Flame, 
  Shield, 
  Zap, 
  ExternalLink, 
  Share2, 
  Users, 
  CheckCircle2,
  TrendingUp,
  MapPin,
  Calendar
} from 'lucide-react';

interface PlayerProfileProps {
  user: UserProfile;
}

export const PlayerProfile: React.FC<PlayerProfileProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'weapons' | 'heatmaps' | 'matches'>('overview');
  const rank = getRankFromElo(user.elo);

  return (
    <div className="space-y-6">
      
      {/* Profile Header Card */}
      <div className="relative overflow-hidden rounded-xl bg-[#0F1116] border border-white/10 shadow-2xl">
        
        {/* Banner Image */}
        <div className="h-48 w-full relative">
          <img
            src={user.animatedBanner}
            alt="Profile Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1116] via-[#0F1116]/40 to-transparent" />
        </div>

        {/* Profile Avatar & Info Bar */}
        <div className="relative z-10 px-6 pb-6 pt-0 flex flex-col md:flex-row md:items-end justify-between gap-6 -mt-16">
          
          <div className="flex flex-col md:flex-row items-center md:items-end gap-5 text-center md:text-left">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.username}
                className="w-28 h-28 rounded-xl object-cover ring-4 ring-[#0F1116] shadow-2xl border-2 border-[#FF6321]"
              />
              <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded bg-black text-[#00FF88] font-mono text-[10px] font-extrabold border border-white/10">
                LVL {user.steamLevel}
              </span>
            </div>

            <div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <h1 className="text-2xl font-black text-white font-mono tracking-tight">{user.username}</h1>
                <span className="text-xl">{user.flag}</span>
                {user.isPremium && (
                  <span className="px-2 py-0.5 rounded-full bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/30 font-extrabold text-[10px] font-mono">
                    {user.premiumTier}
                  </span>
                )}
              </div>

              <p className="text-xs text-[#FF6321] font-mono mt-1 flex items-center justify-center md:justify-start gap-2">
                <span>{user.steamId}</span>
                <span>•</span>
                <span>Season Rank #{user.seasonRank}</span>
              </p>
            </div>
          </div>

          {/* Quick Stats Pills */}
          <div className="flex items-center justify-center gap-3">
            <div className="px-4 py-2 rounded bg-black/50 border border-white/10 text-center">
              <span className="text-[10px] font-bold text-white/40 uppercase font-mono block">Current ELO</span>
              <span className="text-lg font-black text-[#00FF88] font-mono">{user.elo}</span>
            </div>
            <div className="px-4 py-2 rounded bg-black/50 border border-white/10 text-center">
              <span className="text-[10px] font-bold text-white/40 uppercase font-mono block">Peak ELO</span>
              <span className="text-lg font-black text-white font-mono">{user.peakElo}</span>
            </div>
            <div className="px-4 py-2 rounded bg-black/50 border border-white/10 text-center">
              <span className="text-[10px] font-bold text-white/40 uppercase font-mono block">Win Rate</span>
              <span className="text-lg font-black text-[#FFD700] font-mono">{user.stats.winRatePct}%</span>
            </div>
          </div>

        </div>

      </div>

      {/* Subtabs */}
      <div className="flex border-b border-white/10 gap-4 font-mono text-xs font-bold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 px-2 border-b-2 transition-all cursor-pointer ${
            activeTab === 'overview' ? 'border-[#FF6321] text-[#FF6321]' : 'border-transparent text-white/50 hover:text-white'
          }`}
        >
          CAREER OVERVIEW
        </button>
        <button
          onClick={() => setActiveTab('weapons')}
          className={`pb-3 px-2 border-b-2 transition-all cursor-pointer ${
            activeTab === 'weapons' ? 'border-[#FF6321] text-[#FF6321]' : 'border-transparent text-white/50 hover:text-white'
          }`}
        >
          WEAPON ACCURACY
        </button>
        <button
          onClick={() => setActiveTab('heatmaps')}
          className={`pb-3 px-2 border-b-2 transition-all cursor-pointer ${
            activeTab === 'heatmaps' ? 'border-[#FF6321] text-[#FF6321]' : 'border-transparent text-white/50 hover:text-white'
          }`}
        >
          DE_DUST2 HEATMAP
        </button>
        <button
          onClick={() => setActiveTab('matches')}
          className={`pb-3 px-2 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'matches' ? 'border-[#FF6321] text-[#FF6321]' : 'border-transparent text-white/50 hover:text-white'
          }`}
        >
          <span>RECENT MATCHES</span>
          <span className="px-1.5 py-0.2 rounded bg-[#FF6321]/20 text-[#FF6321] text-[9px] font-bold">5 GAMES</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* HLTV 2.0 Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            
            <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10">
              <div className="flex items-center justify-between text-white/40 mb-2">
                <span className="text-[10px] font-bold uppercase font-mono">HLTV 2.0 Rating</span>
                <Trophy className="w-4 h-4 text-[#FF6321]" />
              </div>
              <span className="text-2xl font-black text-[#00FF88] font-mono">{user.stats.ratingHLTV}</span>
              <span className="text-[10px] text-white/40 block mt-1">+0.12 vs avg</span>
            </div>

            <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10">
              <div className="flex items-center justify-between text-white/40 mb-2">
                <span className="text-[10px] font-bold uppercase font-mono">ADR (Avg Damage)</span>
                <Flame className="w-4 h-4 text-[#FFD700]" />
              </div>
              <span className="text-2xl font-black text-white font-mono">{user.stats.adr}</span>
              <span className="text-[10px] text-white/40 block mt-1">per round</span>
            </div>

            <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10">
              <div className="flex items-center justify-between text-white/40 mb-2">
                <span className="text-[10px] font-bold uppercase font-mono">Headshot %</span>
                <Crosshair className="w-4 h-4 text-[#FFD700]" />
              </div>
              <span className="text-2xl font-black text-[#FFD700] font-mono">{user.stats.headshotPct}%</span>
              <span className="text-[10px] text-white/40 block mt-1">CS 1.6 AK/M4 precision</span>
            </div>

            <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10">
              <div className="flex items-center justify-between text-white/40 mb-2">
                <span className="text-[10px] font-bold uppercase font-mono">KAST %</span>
                <Shield className="w-4 h-4 text-purple-400" />
              </div>
              <span className="text-2xl font-black text-purple-400 font-mono">{user.stats.kast}%</span>
              <span className="text-[10px] text-white/40 block mt-1">Round contribution</span>
            </div>

          </div>

          {/* Detailed Stats Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-4">
              <h3 className="text-xs font-bold text-white/80 uppercase font-mono">Combat & Duel Stats</h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/40">Kills / Deaths (K/D)</span>
                  <span className="font-bold text-[#00FF88] font-mono">{user.stats.kdRatio}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/40">Opening Duel Win Rate</span>
                  <span className="font-bold text-white font-mono">{user.stats.openingDuelWinPct}%</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/40">Clutch Win Rate (1vX)</span>
                  <span className="font-bold text-[#FFD700] font-mono">{user.stats.clutchWinPct}%</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/40">Impact Rating</span>
                  <span className="font-bold text-[#FF6321] font-mono">{user.stats.impactRating}</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-4">
              <h3 className="text-xs font-bold text-white/80 uppercase font-mono">Match Record & Streak</h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/40">Total Matches Played</span>
                  <span className="font-bold text-white font-mono">{user.stats.totalMatches}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/40">Wins / Losses / Draws</span>
                  <span className="font-bold text-white font-mono">
                    <span className="text-[#00FF88]">{user.stats.wins}W</span> / <span className="text-[#FF4B4B]">{user.stats.losses}L</span> / {user.stats.draws}D
                  </span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/40">Current Win Streak</span>
                  <span className="font-bold text-[#00FF88] font-mono">🔥 {user.stats.currentStreak} Matches</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/40">Total MVP Trophies</span>
                  <span className="font-bold text-[#FFD700] font-mono">⭐ {user.stats.mvpCount}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Matches Section in Career Overview */}
          <RecentMatches />

        </div>
      )}

      {/* Weapons Tab */}
      {activeTab === 'weapons' && (
        <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-4">
          <h3 className="text-xs font-bold text-white/80 uppercase font-mono">Weapon Mastery & Accuracy</h3>

          <div className="space-y-3">
            {user.weapons.map((w) => (
              <div key={w.id} className="p-4 rounded-lg bg-black/50 border border-white/10 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white font-mono text-sm">{w.name}</span>
                  <span className="text-[10px] text-white/40 font-mono block">{w.category}</span>
                </div>

                <div className="flex items-center gap-6 font-mono text-xs">
                  <div className="text-right">
                    <span className="text-white/40 text-[10px] block">Kills</span>
                    <span className="font-bold text-white">{w.kills.toLocaleString()}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white/40 text-[10px] block">Accuracy</span>
                    <span className="font-bold text-[#00FF88]">{w.accuracyPct}%</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white/40 text-[10px] block">Headshots</span>
                    <span className="font-bold text-[#FFD700]">{w.headshots.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Heatmaps Tab */}
      {activeTab === 'heatmaps' && (
        <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-4">
          <h3 className="text-xs font-bold text-white/80 uppercase font-mono">de_dust2 Spatial Heatmap</h3>

          <div className="relative w-full h-80 rounded-lg overflow-hidden bg-black border border-white/10 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000&auto=format&fit=crop&q=80"
              alt="de_dust2 map layout"
              className="w-full h-full object-cover opacity-30"
            />

            {/* Simulated Heatmap Plot Points */}
            {user.heatmaps.map((point) => (
              <div
                key={point.id}
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
                className={`absolute w-4 h-4 rounded-full border-2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all hover:scale-150 ${
                  point.type === 'kill' ? 'bg-[#00FF88]/60 border-[#00FF88] shadow-lg shadow-[#00FF88]' : 'bg-[#FF4B4B]/60 border-[#FF4B4B] shadow-lg shadow-[#FF4B4B]'
                }`}
                title={`${point.type.toUpperCase()}: ${point.weapon}`}
              />
            ))}

            <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded bg-black/80 border border-white/10 text-[10px] font-mono text-white/80 flex items-center gap-3">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#00FF88]" /> Kill Position</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#FF4B4B]" /> Death Position</span>
            </div>
          </div>
        </div>
      )}

      {/* Matches Tab */}
      {activeTab === 'matches' && (
        <RecentMatches />
      )}

    </div>
  );
};
