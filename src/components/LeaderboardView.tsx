import React, { useState } from 'react';
import { getRankFromElo } from '../lib/eloCalculator';
import { Trophy, Search, Filter, Globe, Flag, Flame, Award, Shield } from 'lucide-react';

export const LeaderboardView: React.FC = () => {
  const [regionFilter, setRegionFilter] = useState('Global');
  const [searchQuery, setSearchQuery] = useState('');

  const leaderboardData = [
    { rank: 1, name: 'f0rest', elo: 3890, tier: 'Pro', wins: 1420, hsPct: 64.2, country: '🇸🇪', flag: '🇸🇪', isUser: false },
    { rank: 2, name: 'NEO', elo: 3820, tier: 'Pro', wins: 1380, hsPct: 61.8, country: '🇵🇱', flag: '🇵🇱', isUser: false },
    { rank: 3, name: 'Patrik "f0rest" Lindberg', elo: 3640, tier: 'Pro', wins: 980, hsPct: 62.1, country: '🇸🇪', flag: '🇸🇪', isUser: true },
    { rank: 4, name: 'markeloff', elo: 3610, tier: 'Pro', wins: 1210, hsPct: 54.0, country: '🇺🇦', flag: '🇺🇦', isUser: false },
    { rank: 5, name: 'SpawN', elo: 3510, tier: 'Pro', wins: 1100, hsPct: 61.1, country: '🇸🇪', flag: '🇸🇪', isUser: false },
    { rank: 6, name: 'HeatoN', elo: 3480, tier: 'Champion', wins: 1040, hsPct: 58.2, country: '🇸🇪', flag: '🇸🇪', isUser: false },
    { rank: 7, name: 'Edward', elo: 3450, tier: 'Champion', wins: 990, hsPct: 65.0, country: '🇺🇦', flag: '🇺🇦', isUser: false },
    { rank: 8, name: 'TaZ', elo: 3410, tier: 'Champion', wins: 950, hsPct: 52.4, country: '🇵🇱', flag: '🇵🇱', isUser: false },
  ];

  const filtered = leaderboardData.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded bg-[#FFD700]/10 text-[#FFD700] font-mono text-[10px] font-bold border border-[#FFD700]/20">
            SEASON 1 HALL OF FAME
          </span>
          <h2 className="text-2xl font-black text-white font-mono tracking-tight mt-1">
            GLOBAL CS 1.6 LEADERBOARDS
          </h2>
          <p className="text-xs text-white/50 mt-0.5">Top players ranked by dynamic FACEIT ELO algorithm.</p>
        </div>

        {/* Region Filter Buttons */}
        <div className="flex rounded bg-black/40 p-1 border border-white/10 text-xs font-mono font-bold">
          {['Global', 'Europe', 'North America', 'Asia'].map((reg) => (
            <button
              key={reg}
              onClick={() => setRegionFilter(reg)}
              className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
                regionFilter === reg ? 'bg-[#FF6321] text-black shadow-md' : 'text-white/50 hover:text-white'
              }`}
            >
              {reg}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-white/30 absolute left-3.5 top-3" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by username or country..."
          className="w-full pl-10 pr-4 py-2 bg-[#0F1116] border border-white/10 rounded-lg text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#FF6321]"
        />
      </div>

      {/* Leaderboard Table */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-black/40 font-mono text-[11px] text-white/40 uppercase">
                <th className="py-3.5 px-6">Rank</th>
                <th className="py-3.5 px-6">Player</th>
                <th className="py-3.5 px-6">Rank Tier</th>
                <th className="py-3.5 px-6 text-right">ELO</th>
                <th className="py-3.5 px-6 text-right">Wins</th>
                <th className="py-3.5 px-6 text-right">HS %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs font-mono">
              {filtered.map((player) => {
                const rankInfo = getRankFromElo(player.elo);

                return (
                  <tr 
                    key={player.rank}
                    className={`transition-colors ${
                      player.isUser ? 'bg-[#FF6321]/10 border-l-4 border-l-[#FF6321]' : 'hover:bg-white/5'
                    }`}
                  >
                    <td className="py-4 px-6 font-bold">
                      {player.rank === 1 && <span className="text-xl">🥇</span>}
                      {player.rank === 2 && <span className="text-xl">🥈</span>}
                      {player.rank === 3 && <span className="text-xl">🥉</span>}
                      {player.rank > 3 && <span className="text-white/40">#{player.rank}</span>}
                    </td>

                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{player.flag}</span>
                        <span className={`font-bold ${player.isUser ? 'text-[#FF6321]' : 'text-white'}`}>
                          {player.name}
                        </span>
                        {player.isUser && (
                          <span className="text-[9px] bg-[#FF6321]/20 text-[#FF6321] px-1.5 py-0.2 rounded font-mono font-bold">
                            YOU
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-4 px-6">
                      <span className="px-2.5 py-1 rounded bg-white/5 text-white/80 text-[11px] font-bold border border-white/10 flex items-center gap-1.5 w-fit">
                        <span>{rankInfo.badgeUrl}</span>
                        <span>{player.tier}</span>
                      </span>
                    </td>

                    <td className="py-4 px-6 text-right font-bold text-[#00FF88] text-sm">
                      {player.elo.toLocaleString()}
                    </td>

                    <td className="py-4 px-6 text-right text-white/80 font-semibold">
                      {player.wins.toLocaleString()}
                    </td>

                    <td className="py-4 px-6 text-right text-[#FFD700] font-bold">
                      {player.hsPct}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
