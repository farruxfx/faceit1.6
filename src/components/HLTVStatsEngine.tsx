import React from 'react';
import { UserProfile } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { BarChart3, TrendingUp, Award, Flame, Target, Shield, Crosshair } from 'lucide-react';

interface HLTVStatsEngineProps {
  user: UserProfile;
}

export const HLTVStatsEngine: React.FC<HLTVStatsEngineProps> = ({ user }) => {
  // Mock ELO & HLTV Rating history data for recharts
  const ratingHistoryData = [
    { match: 'M1', rating: 1.12, elo: 3510, adr: 82 },
    { match: 'M2', rating: 1.28, elo: 3535, adr: 88 },
    { match: 'M3', rating: 1.45, elo: 3568, adr: 102 },
    { match: 'M4', rating: 0.98, elo: 3550, adr: 71 },
    { match: 'M5', rating: 1.52, elo: 3590, adr: 108 },
    { match: 'M6', rating: 1.34, elo: 3615, adr: 94 },
    { match: 'M7', rating: 1.62, elo: 3640, adr: 115 },
  ];

  return (
    <div className="space-y-6">
      
      {/* HLTV 2.0 Engine Banner */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#FF6321]/10 text-[#FF6321] font-mono text-[10px] font-bold border border-[#FF6321]/20">
              HLTV 2.0 ALGORITHM
            </span>
            <span className="text-xs text-white/50 font-mono">Counter-Strike 1.6 Analytics Engine</span>
          </div>
          <h2 className="text-xl font-black text-white font-mono tracking-tight mt-1">
            PERFORMANCE & HLTV RATING DEEP DIVE
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded bg-black/50 border border-white/10">
            <span className="text-[10px] text-white/40 block font-mono">Overall Rating</span>
            <span className="text-xl font-black text-[#00FF88] font-mono">{user.stats.ratingHLTV}</span>
          </div>
          <div className="px-4 py-2 rounded bg-black/50 border border-white/10">
            <span className="text-[10px] text-white/40 block font-mono">Impact Score</span>
            <span className="text-xl font-black text-[#FFD700] font-mono">{user.stats.impactRating}</span>
          </div>
        </div>
      </div>

      {/* HLTV Rating & ELO Progression Chart */}
      <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white/80 uppercase font-mono tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#FF6321]" />
            Recent Match Rating & ELO Progression
          </h3>
          <span className="text-[10px] text-white/40 font-mono">Last 7 FACEIT Matches</span>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ratingHistoryData}>
              <defs>
                <linearGradient id="colorRating" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF6321" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#FF6321" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" />
              <XAxis dataKey="match" stroke="#888" fontSize={11} tickLine={false} />
              <YAxis stroke="#888" fontSize={11} domain={[0.5, 2.0]} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0A0B0E', borderColor: '#333', borderRadius: '8px' }}
                labelStyle={{ color: '#FFF' }}
              />
              <Area type="monotone" dataKey="rating" stroke="#FF6321" strokeWidth={3} fillOpacity={1} fill="url(#colorRating)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Stat Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="p-5 rounded-xl bg-[#0F1116] border border-white/10 space-y-3">
          <span className="text-[11px] font-bold text-white/40 uppercase font-mono block">Opening Duels</span>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-[#00FF88] font-mono">{user.stats.openingDuelWinPct}%</span>
            <span className="text-xs text-white/40 font-mono">Win Rate</span>
          </div>
          <p className="text-[11px] text-white/50">First kill accuracy on T/CT side pushes.</p>
        </div>

        <div className="p-5 rounded-xl bg-[#0F1116] border border-white/10 space-y-3">
          <span className="text-[11px] font-bold text-white/40 uppercase font-mono block">Trade Efficiency</span>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-[#FF6321] font-mono">{user.stats.tradePct}%</span>
            <span className="text-xs text-white/40 font-mono">Traded Kills</span>
          </div>
          <p className="text-[11px] text-white/50">Percentage of teammate deaths immediately traded.</p>
        </div>

        <div className="p-5 rounded-xl bg-[#0F1116] border border-white/10 space-y-3">
          <span className="text-[11px] font-bold text-white/40 uppercase font-mono block">Clutch Conversions</span>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-[#FFD700] font-mono">{user.stats.clutchWinPct}%</span>
            <span className="text-xs text-white/40 font-mono">1vX Wins</span>
          </div>
          <p className="text-[11px] text-white/50">1v1, 1v2, 1v3 clutch rounds won under pressure.</p>
        </div>

      </div>

    </div>
  );
};
