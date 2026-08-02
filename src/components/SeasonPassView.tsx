import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Flame, Trophy, Award, Gift, Check, Lock, Sparkles } from 'lucide-react';

interface SeasonPassViewProps {
  user: UserProfile;
}

export const SeasonPassView: React.FC<SeasonPassViewProps> = ({ user }) => {
  const [claimedLevels, setClaimedLevels] = useState<number[]>([1, 2, 3, 5, 10]);

  const rewards = [
    { level: 1, title: 'Tactical Veteran Badge', type: 'Badge', free: true, icon: '🛡️' },
    { level: 5, title: '500 FACEIT Coins', type: 'Coins', free: true, icon: '🪙' },
    { level: 10, title: 'Cyber Neon Name Effect', type: 'Effect', free: false, icon: '🔥' },
    { level: 20, title: 'Golden AK-47 Spray Icon', type: 'Spray', free: true, icon: '🔫' },
    { level: 30, title: '1,500 FACEIT Coins', type: 'Coins', free: false, icon: '🪙' },
    { level: 42, title: 'Legendary CS 1.6 Animated Banner', type: 'Banner', free: false, icon: '👑' },
  ];

  const handleClaim = (lvl: number) => {
    if (!claimedLevels.includes(lvl)) {
      setClaimedLevels([...claimedLevels, lvl]);
    }
  };

  return (
    <div className="space-y-6 font-mono">
      
      {/* Banner */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded bg-[#FFD700]/10 text-[#FFD700] text-[10px] font-bold border border-[#FFD700]/20">
            SEASON 1: TACTICAL LEGENDS
          </span>
          <h2 className="text-2xl font-black text-white tracking-tight mt-1">
            SEASON PASS & XP MISSIONS
          </h2>
          <p className="text-xs text-white/50 mt-0.5">Earn XP from FACEIT matches and unlock exclusive CS 1.6 badges and animated frames.</p>
        </div>

        <div className="px-5 py-2.5 rounded bg-black/50 border border-white/10 text-right">
          <span className="text-[10px] text-white/40 block font-bold">CURRENT LEVEL</span>
          <span className="text-xl font-black text-[#FFD700]">LEVEL {user.seasonPassLevel}</span>
        </div>
      </div>

      {/* Rewards Track */}
      <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-4">
        <h3 className="text-xs font-bold text-white/80 uppercase tracking-wider">
          Pass Rewards Track
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {rewards.map((r) => {
            const isUnlocked = user.seasonPassLevel >= r.level;
            const isClaimed = claimedLevels.includes(r.level);

            return (
              <div
                key={r.level}
                className={`p-4 rounded-lg border text-center space-y-3 transition-all ${
                  isUnlocked ? 'bg-black/50 border-[#FFD700]/40 shadow-lg' : 'bg-black/20 border-white/10 opacity-60'
                }`}
              >
                <div className="flex justify-between items-center text-[10px] font-bold">
                  <span className="text-white/40">LVL {r.level}</span>
                  <span className={r.free ? 'text-[#00FF88]' : 'text-[#FFD700]'}>{r.free ? 'FREE' : 'PREMIUM'}</span>
                </div>

                <div className="text-3xl my-2">{r.icon}</div>

                <div>
                  <span className="font-bold text-xs text-white block line-clamp-1">{r.title}</span>
                  <span className="text-[9px] text-white/40 block mt-0.5">{r.type}</span>
                </div>

                {isUnlocked ? (
                  <button
                    onClick={() => handleClaim(r.level)}
                    disabled={isClaimed}
                    className={`w-full py-1.5 rounded font-bold text-[10px] transition-all cursor-pointer ${
                      isClaimed ? 'bg-white/10 text-white/40' : 'bg-[#FF6321] hover:bg-[#ff7b44] text-black shadow-md'
                    }`}
                  >
                    {isClaimed ? 'CLAIMED' : 'CLAIM'}
                  </button>
                ) : (
                  <div className="py-1.5 text-[10px] text-white/40 font-bold flex items-center justify-center gap-1">
                    <Lock className="w-3 h-3" /> LOCKED
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
