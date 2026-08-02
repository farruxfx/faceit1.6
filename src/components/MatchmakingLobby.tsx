import React, { useState, useEffect } from 'react';
import { UserProfile, MatchRoom, GameServer } from '../types';
import { 
  Play, 
  Users, 
  UserCheck, 
  Globe, 
  Wifi, 
  Check, 
  X, 
  Copy, 
  ExternalLink, 
  Radio, 
  ShieldAlert, 
  Clock, 
  Sparkles,
  Bot,
  Zap,
  Download,
  Crosshair,
  Award
} from 'lucide-react';

interface MatchmakingLobbyProps {
  user: UserProfile;
  match: MatchRoom;
  setMatch: React.Dispatch<React.SetStateAction<MatchRoom>>;
  servers: GameServer[];
  isQueuing: boolean;
  setIsQueuing: (val: boolean) => void;
  queueTimer: number;
  onConnectMatch: () => void;
}

export const MatchmakingLobby: React.FC<MatchmakingLobbyProps> = ({
  user,
  match,
  setMatch,
  servers,
  isQueuing,
  setIsQueuing,
  queueTimer,
  onConnectMatch,
}) => {
  const [queueMode, setQueueMode] = useState<'solo' | 'duo' | '5stack'>('solo');
  const [selectedRegion, setSelectedRegion] = useState('Frankfurt');
  const [maxPing, setMaxPing] = useState(50);
  const [showReadyCheck, setShowReadyCheck] = useState(false);
  const [readyCount, setReadyCount] = useState(0);
  const [copiedConnect, setCopiedConnect] = useState(false);
  const [aiPrediction, setAiPrediction] = useState<any>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  // Maps pool for CS 1.6
  const mapPool = [
    { name: 'de_dust2', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&auto=format&fit=crop&q=80', description: 'Classic 3-lane tactical map' },
    { name: 'de_inferno', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&auto=format&fit=crop&q=80', description: 'Tight banana chokepoints' },
    { name: 'de_nuke', image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=500&auto=format&fit=crop&q=80', description: 'Vertical A/B nuclear site' },
    { name: 'de_train', image: 'https://images.unsplash.com/photo-1519074069444-1ba4eae287b6?w=500&auto=format&fit=crop&q=80', description: 'Snipers paradise and train cars' },
    { name: 'de_mirage', image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop&q=80', description: 'Palace and A-site executes' },
    { name: 'de_tuscan', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80', description: 'Pro League classic map' },
  ];

  // Simulated queue finding match
  useEffect(() => {
    if (isQueuing && queueTimer > 5 && !showReadyCheck && match.status === 'searching') {
      setShowReadyCheck(true);
      setReadyCount(1); // User auto-readies or prompts
    }
  }, [isQueuing, queueTimer, showReadyCheck, match.status]);

  const handleAcceptMatch = () => {
    setReadyCount(10); // All 10 players ready
    setTimeout(() => {
      setShowReadyCheck(false);
      setIsQueuing(false);
      setMatch(prev => ({
        ...prev,
        status: 'live',
      }));
      onConnectMatch();
    }, 1000);
  };

  const copyConnectCommand = () => {
    const cmd = `connect ${match.serverAddress}:${match.serverPort}; password ${match.serverPassword || ''}`;
    navigator.clipboard.writeText(cmd);
    setCopiedConnect(true);
    setTimeout(() => setCopiedConnect(false), 2500);
  };

  const runAiPrediction = async () => {
    setLoadingAi(true);
    try {
      const res = await fetch('/api/ai/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          team1Name: match.team1.name,
          team2Name: match.team2.name,
          team1AvgElo: 3520,
          team2AvgElo: 3510,
          mapName: match.selectedMap,
        }),
      });
      const data = await res.json();
      setAiPrediction(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Ready Check Modal */}
      {showReadyCheck && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-md rounded-xl bg-[#0F1116] border border-[#FF6321]/50 shadow-2xl p-6 text-center space-y-6 animate-in fade-in zoom-in duration-200">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#FF6321]/10 border border-[#FF6321]/40 flex items-center justify-center text-[#FF6321] animate-pulse">
              <Radio className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-black text-white tracking-wider font-mono">MATCH FOUND!</h3>
              <p className="text-xs text-white/50 mt-1">Frankfurt #1 (1000 FPS Tickrate Dedicated)</p>
            </div>

            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl font-extrabold text-[#00FF88] font-mono">{readyCount}/10</span>
              <span className="text-xs text-white/50 uppercase font-semibold">Players Accepted</span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { setShowReadyCheck(false); setIsQueuing(false); }}
                className="flex-1 py-3 rounded bg-white/10 hover:bg-white/20 text-white/70 font-bold text-xs uppercase font-mono transition-all"
              >
                DECLINE
              </button>
              <button
                onClick={handleAcceptMatch}
                className="flex-1 py-3 rounded bg-[#FF6321] hover:bg-[#ff7b44] text-black font-black text-xs uppercase font-mono tracking-wider shadow-lg transition-all"
              >
                ACCEPT MATCH
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Matchmaking Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Queue Setup */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Matchmaking Queue Banner */}
          <div className="relative overflow-hidden rounded-xl bg-[#0F1116] border border-white/10 p-8 shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6321]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#FF6321]/10 text-[#FF6321] text-[10px] font-bold font-mono border border-[#FF6321]/20">
                    COMPETITIVE 5v5
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/10 text-white/60 text-[10px] font-bold font-mono">
                    PRO ELO RANKED
                  </span>
                </div>
                <h2 className="text-3xl font-black text-white uppercase tracking-tighter mt-2 italic font-sans">
                  EUROPE WEST <span className="text-white/20">5v5 LOBBY</span>
                </h2>
                <p className="text-xs text-white/50 mt-1 max-w-md">
                  Queue into 1000 FPS dedicated CS 1.6 game servers with automatic HLTV recording, kernel anti-cheat, and dynamic ELO.
                </p>
              </div>

              {/* Start Queue CTA */}
              {!isQueuing ? (
                <button
                  onClick={() => setIsQueuing(true)}
                  className="px-8 py-4 rounded bg-[#FF6321] hover:bg-[#ff7b44] text-black font-black text-sm tracking-tighter uppercase transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-black" />
                  FIND MATCH
                </button>
              ) : (
                <div className="flex flex-col items-end gap-2">
                  <div className="px-6 py-3 rounded bg-[#FF6321]/10 border border-[#FF6321]/40 text-[#FF6321] font-mono font-bold text-sm flex items-center gap-2">
                    <Radio className="w-4 h-4 text-[#FF6321] animate-spin" />
                    QUEUING: {Math.floor(queueTimer / 60).toString().padStart(2, '0')}:{(queueTimer % 60).toString().padStart(2, '0')}
                  </div>
                  <button
                    onClick={() => setIsQueuing(false)}
                    className="text-xs text-[#FF4B4B] hover:underline font-mono font-bold uppercase tracking-wider"
                  >
                    Cancel Queue
                  </button>
                </div>
              )}
            </div>

            {/* Queue Options Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
              
              {/* Queue Mode */}
              <div>
                <label className="text-[10px] font-bold text-white/40 uppercase font-mono block mb-2">Party Mode</label>
                <div className="flex rounded bg-black/40 p-1 border border-white/10">
                  <button
                    onClick={() => setQueueMode('solo')}
                    className={`flex-1 py-1.5 text-xs font-mono font-bold rounded transition-all ${
                      queueMode === 'solo' ? 'bg-[#FF6321] text-black' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    Solo
                  </button>
                  <button
                    onClick={() => setQueueMode('duo')}
                    className={`flex-1 py-1.5 text-xs font-mono font-bold rounded transition-all ${
                      queueMode === 'duo' ? 'bg-[#FF6321] text-black' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    Duo
                  </button>
                  <button
                    onClick={() => setQueueMode('5stack')}
                    className={`flex-1 py-1.5 text-xs font-mono font-bold rounded transition-all ${
                      queueMode === '5stack' ? 'bg-[#FF6321] text-black' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    5-Stack
                  </button>
                </div>
              </div>

              {/* Region */}
              <div>
                <label className="text-[10px] font-bold text-white/40 uppercase font-mono block mb-2">Game Region</label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-black/40 border border-white/10 text-xs text-white font-mono font-semibold focus:outline-none focus:border-[#FF6321]"
                >
                  <option value="Frankfurt">Frankfurt (EU West - 14ms)</option>
                  <option value="Stockholm">Stockholm (EU North - 19ms)</option>
                  <option value="London">London (UK - 22ms)</option>
                  <option value="New York">New York (NA East - 78ms)</option>
                  <option value="Singapore">Singapore (Asia - 142ms)</option>
                </select>
              </div>

              {/* Max Ping Filter */}
              <div>
                <label className="text-[10px] font-bold text-white/40 uppercase font-mono block mb-2">Max Ping Filter</label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="15"
                    max="120"
                    step="5"
                    value={maxPing}
                    onChange={(e) => setMaxPing(Number(e.target.value))}
                    className="w-full accent-[#FF6321] cursor-pointer"
                  />
                  <span className="text-xs font-bold text-[#FF6321] font-mono w-12 text-right">{maxPing}ms</span>
                </div>
              </div>

            </div>
          </div>

          {/* Active Server Connect Details (If Match Live or Allocated) */}
          {match.status === 'live' && (
            <div className="rounded-xl bg-[#0F1116] border border-[#00FF88]/40 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00FF88] animate-ping" />
                  <h3 className="text-sm font-black text-white uppercase font-mono">
                    LIVE SERVER ALLOCATED ({match.serverRegion})
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#00FF88] font-bold">1000 FPS TICKRATE</span>
              </div>

              <div className="bg-black/50 p-4 rounded-lg border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="font-mono text-xs text-[#00FF88] select-all">
                  connect {match.serverAddress}:{match.serverPort}; password {match.serverPassword}
                </div>
                <button
                  onClick={copyConnectCommand}
                  className="px-4 py-2 rounded bg-[#00FF88]/20 hover:bg-[#00FF88]/30 text-[#00FF88] font-bold text-xs font-mono flex items-center justify-center gap-2 transition-all border border-[#00FF88]/30"
                >
                  <Copy className="w-4 h-4" />
                  {copiedConnect ? 'COPIED!' : 'COPY CONNECT'}
                </button>
              </div>

              {/* Round Scoreboard Brief */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg bg-[#00FF88]/10 border border-[#00FF88]/20 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-white/40 uppercase font-mono">Team 1</span>
                    <p className="text-sm font-extrabold text-white">{match.team1.name}</p>
                  </div>
                  <span className="text-3xl font-black text-[#00FF88] font-mono">{match.team1.score}</span>
                </div>
                <div className="p-4 rounded-lg bg-[#FF4B4B]/10 border border-[#FF4B4B]/20 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-white/40 uppercase font-mono">Team 2</span>
                    <p className="text-sm font-extrabold text-white">{match.team2.name}</p>
                  </div>
                  <span className="text-3xl font-black text-[#FF4B4B] font-mono">{match.team2.score}</span>
                </div>
              </div>
            </div>
          )}

          {/* Active Map Pool Veto Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white/50 uppercase font-mono tracking-wider">
                Active Map Pool (CS 1.6 Veto Standard)
              </h3>
              <span className="text-[11px] text-white/40 font-mono">Map: {match.selectedMap}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {mapPool.map((map) => {
                const isSelected = match.selectedMap === map.name;

                return (
                  <div
                    key={map.name}
                    className={`relative overflow-hidden rounded-lg border transition-all ${
                      isSelected
                        ? 'border-[#FF6321] shadow-lg shadow-[#FF6321]/20 ring-1 ring-[#FF6321]'
                        : 'border-white/10 bg-[#0F1116] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={map.image}
                      alt={map.name}
                      className="w-full h-24 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-3 flex flex-col justify-end">
                      <span className="font-mono text-xs font-black text-white">{map.name}</span>
                      <span className="text-[9px] text-white/50 line-clamp-1">{map.description}</span>
                    </div>

                    {isSelected && (
                      <span className="absolute top-2 right-2 bg-[#FF6321] text-black p-1 rounded-full text-[10px] font-bold">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: AI Match Predictor & Player Status */}
        <div className="space-y-6">
          
          {/* AI Match Predictor Box */}
          <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-[#FF6321]" />
                <h3 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                  Gemini AI Match Predictor
                </h3>
              </div>
              <span className="text-[10px] font-mono bg-[#FF6321]/10 text-[#FF6321] px-1.5 py-0.5 rounded border border-[#FF6321]/30">
                PRO AI
              </span>
            </div>

            {aiPrediction ? (
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between font-mono font-bold">
                  <span className="text-[#00FF88]">{match.team1.name}: {aiPrediction.team1WinChance || 52}%</span>
                  <span className="text-[#FF4B4B]">{match.team2.name}: {aiPrediction.team2WinChance || 48}%</span>
                </div>

                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden flex">
                  <div className="bg-[#00FF88] h-full" style={{ width: `${aiPrediction.team1WinChance || 52}%` }} />
                  <div className="bg-[#FF4B4B] h-full" style={{ width: `${aiPrediction.team2WinChance || 48}%` }} />
                </div>

                <p className="text-white/80 text-[11px] leading-relaxed bg-black/50 p-3 rounded border border-white/10 font-mono">
                  {aiPrediction.tacticalKey || 'Economy and Middle control on de_dust2 will dictate the pace.'}
                </p>
              </div>
            ) : (
              <p className="text-xs text-white/50">
                Run Gemini AI real-time prediction model to analyze team ELO differentials and map tactics.
              </p>
            )}

            <button
              onClick={runAiPrediction}
              disabled={loadingAi}
              className="w-full py-2.5 rounded bg-white/5 hover:bg-white/10 text-white font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all border border-white/10 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#FF6321]" />
              {loadingAi ? 'ANALYZING MATCHUP...' : 'RUN AI PREDICTION'}
            </button>
          </div>

          {/* Quick Server Health Indicator */}
          <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl space-y-3">
            <h3 className="text-xs font-bold text-white/50 uppercase font-mono tracking-wider">
              Game Servers Status
            </h3>

            <div className="space-y-2">
              {servers.slice(0, 3).map((srv) => (
                <div key={srv.id} className="flex items-center justify-between text-xs p-2.5 rounded bg-black/40 border border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00FF88]" />
                    <span className="font-semibold text-white">{srv.name}</span>
                  </div>
                  <span className="font-mono text-[#00FF88] font-bold">{srv.ping}ms</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
