import React, { useState } from 'react';
import { Tournament } from '../types';
import { MOCK_TOURNAMENTS } from '../data/mockData';
import { Swords, Trophy, Users, Calendar, DollarSign, CheckCircle, Play, ChevronRight } from 'lucide-react';

export const TournamentSystem: React.FC = () => {
  const [tournaments, setTournaments] = useState<Tournament[]>(MOCK_TOURNAMENTS);
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(MOCK_TOURNAMENTS[0]);

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded bg-[#FF6321]/10 text-[#FF6321] font-mono text-[10px] font-bold border border-[#FF6321]/20">
            COMPETITIVE ESPORTS CUPS
          </span>
          <h2 className="text-2xl font-black text-white font-mono tracking-tight mt-1">
            FACEIT CS 1.6 TOURNAMENT CIRCUIT
          </h2>
          <p className="text-xs text-white/50 mt-0.5">Automated brackets, live server allocation & prize pool distributions.</p>
        </div>

        <button className="px-5 py-2.5 rounded bg-[#FF6321] hover:bg-[#ff7b44] text-black font-black text-xs font-mono tracking-wider transition-all w-fit cursor-pointer">
          + CREATE PRIVATE TOURNAMENT
        </button>
      </div>

      {/* Tournaments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tournaments.map((t) => (
          <div
            key={t.id}
            onClick={() => setSelectedTournament(t)}
            className={`cursor-pointer rounded-xl overflow-hidden border transition-all ${
              selectedTournament?.id === t.id
                ? 'border-[#FF6321] bg-[#0F1116] ring-1 ring-[#FF6321] shadow-2xl'
                : 'border-white/10 bg-[#0F1116]/60 hover:bg-[#0F1116]'
            }`}
          >
            <div className="h-32 relative">
              <img src={t.bannerUrl} alt={t.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1116] via-[#0F1116]/40 to-transparent" />
              <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md text-[#00FF88] font-mono text-[10px] font-bold border border-white/10">
                {t.status}
              </span>
            </div>

            <div className="p-5 space-y-3 font-mono">
              <h3 className="font-bold text-sm text-white line-clamp-1">{t.title}</h3>

              <div className="space-y-1.5 text-xs text-white/50">
                <div className="flex justify-between">
                  <span>Prize Pool:</span>
                  <span className="font-bold text-[#FFD700]">{t.prizePool}</span>
                </div>
                <div className="flex justify-between">
                  <span>Game Mode:</span>
                  <span className="font-bold text-white">{t.gameMode} ({t.type})</span>
                </div>
                <div className="flex justify-between">
                  <span>Teams Registered:</span>
                  <span className="font-bold text-[#00FF88]">{t.enrolledTeamsCount} / {t.maxTeams}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Tournament Bracket Preview */}
      {selectedTournament && (
        <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-4 gap-4">
            <div>
              <span className="text-[10px] text-[#FF6321] font-mono uppercase font-bold block">Live Tournament Bracket</span>
              <h3 className="text-lg font-black text-white font-mono">{selectedTournament.title}</h3>
            </div>
            <button className="px-6 py-2.5 rounded bg-[#FF6321] hover:bg-[#ff7b44] text-black font-black text-xs font-mono tracking-wider transition-all cursor-pointer">
              REGISTER TEAM
            </button>
          </div>

          {/* Interactive Bracket Visualizer Simulation */}
          <div className="p-6 rounded-lg bg-black/50 border border-white/10 overflow-x-auto">
            <div className="flex items-center gap-12 min-w-[700px]">
              
              {/* Quarter Finals */}
              <div className="space-y-6 flex-1">
                <span className="text-[10px] font-mono text-white/40 uppercase font-bold block mb-2">Quarter Finals</span>
                
                <div className="p-3 rounded bg-[#0F1116] border border-white/10 space-y-1 font-mono text-xs">
                  <div className="flex justify-between text-[#00FF88] font-bold"><span>Fnatic 1.6</span><span>16</span></div>
                  <div className="flex justify-between text-white/40"><span>SK Gaming</span><span>12</span></div>
                </div>

                <div className="p-3 rounded bg-[#0F1116] border border-white/10 space-y-1 font-mono text-xs">
                  <div className="flex justify-between text-[#00FF88] font-bold"><span>NaVi 2010</span><span>16</span></div>
                  <div className="flex justify-between text-white/40"><span>mTw</span><span>9</span></div>
                </div>
              </div>

              {/* Semi Finals */}
              <div className="space-y-12 flex-1">
                <span className="text-[10px] font-mono text-white/40 uppercase font-bold block mb-2">Semi Finals</span>

                <div className="p-3 rounded bg-[#0F1116] border border-[#FF6321]/40 space-y-1 font-mono text-xs shadow-lg">
                  <div className="flex justify-between text-[#00FF88] font-bold"><span>Fnatic 1.6</span><span>16</span></div>
                  <div className="flex justify-between text-white/40"><span>NaVi 2010</span><span>14</span></div>
                </div>
              </div>

              {/* Grand Final */}
              <div className="flex-1">
                <span className="text-[10px] font-mono text-[#FFD700] uppercase font-bold block mb-2">GRAND FINAL 🏆</span>

                <div className="p-4 rounded bg-gradient-to-br from-[#FFD700]/10 via-[#FF6321]/10 to-[#0F1116] border border-[#FFD700]/40 space-y-2 font-mono text-xs">
                  <div className="flex justify-between text-[#FFD700] font-black text-sm"><span>Fnatic 1.6</span><span>CHAMPION</span></div>
                  <div className="text-[10px] text-white/50">Winner Takes $15,000 + Gold Trophy</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
