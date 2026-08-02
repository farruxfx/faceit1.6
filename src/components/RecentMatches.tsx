import React, { useState } from 'react';
import { CompletedMatch } from '../types';
import { MOCK_RECENT_MATCHES } from '../data/mockData';
import { 
  Trophy, 
  Crosshair, 
  Flame, 
  Download, 
  Copy, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Filter, 
  Shield, 
  Calendar, 
  Clock, 
  TrendingUp, 
  Bot, 
  Star
} from 'lucide-react';

interface RecentMatchesProps {
  matches?: CompletedMatch[];
  className?: string;
  onAnalyzeWithAi?: (matchId: string) => void;
}

export const RecentMatches: React.FC<RecentMatchesProps> = ({ 
  matches = MOCK_RECENT_MATCHES, 
  className = '',
  onAnalyzeWithAi
}) => {
  const [selectedMapFilter, setSelectedMapFilter] = useState<string>('ALL');
  const [resultFilter, setResultFilter] = useState<'ALL' | 'WIN' | 'LOSS'>('ALL');
  const [expandedMatchId, setExpandedMatchId] = useState<string | null>(matches[0]?.id || null);
  const [downloadingDemoId, setDownloadingDemoId] = useState<string | null>(null);
  const [copiedMatchId, setCopiedMatchId] = useState<string | null>(null);
  const [aiAnalysisMap, setAiAnalysisMap] = useState<Record<string, string>>({});
  const [analyzingMatchId, setAnalyzingMatchId] = useState<string | null>(null);

  // Filtered matches (capped at 5 as requested)
  const filteredMatches = matches
    .filter((m) => {
      const matchMap = selectedMapFilter === 'ALL' || m.mapName.toLowerCase() === selectedMapFilter.toLowerCase();
      const matchResult = resultFilter === 'ALL' || m.result === resultFilter;
      return matchMap && matchResult;
    })
    .slice(0, 5);

  // Calculate summary metrics for the 5 matches
  const totalGames = matches.slice(0, 5).length;
  const winsCount = matches.slice(0, 5).filter((m) => m.result === 'WIN').length;
  const lossesCount = matches.slice(0, 5).filter((m) => m.result === 'LOSS').length;
  const winRate = totalGames > 0 ? Math.round((winsCount / totalGames) * 100) : 0;

  const totalEloChange = matches.slice(0, 5).reduce((acc, m) => acc + m.eloChange, 0);
  const avgRating = totalGames > 0 
    ? (matches.slice(0, 5).reduce((acc, m) => acc + m.performance.hltvRating, 0) / totalGames).toFixed(2)
    : '0.00';
  const avgAdr = totalGames > 0
    ? (matches.slice(0, 5).reduce((acc, m) => acc + m.performance.adr, 0) / totalGames).toFixed(1)
    : '0.0';

  const handleCopyMatchId = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopiedMatchId(id);
    setTimeout(() => setCopiedMatchId(null), 2000);
  };

  const handleDownloadDemo = (match: CompletedMatch, e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloadingDemoId(match.id);
    setTimeout(() => {
      setDownloadingDemoId(null);
      alert(`Started downloading HLTV 1000 FPS demo file: ${match.demoFileName}`);
    }, 1200);
  };

  const handleAiAnalyze = (match: CompletedMatch, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAnalyzeWithAi) {
      onAnalyzeWithAi(match.id);
      return;
    }

    setAnalyzingMatchId(match.id);
    setTimeout(() => {
      let analysisText = '';
      if (match.result === 'WIN') {
        analysisText = `Dominant entry performance on ${match.mapName}! Your HLTV rating of ${match.performance.hltvRating} and ${match.performance.headshotPct}% headshot precision secured key opening duels. Your spray control during retakes was crisp with ${match.performance.clutchesWon} clutches won.`;
      } else {
        analysisText = `Tight round losses on ${match.mapName} (${match.scoreline}). Despite a solid ${match.performance.adr} ADR, mid-game economy reset rounds favored the enemy. Focus on crosshair placement when holding execution bottlenecks.`;
      }
      setAiAnalysisMap((prev) => ({ ...prev, [match.id]: analysisText }));
      setAnalyzingMatchId(null);
    }, 1000);
  };

  const toggleExpandMatch = (id: string) => {
    setExpandedMatchId((prev) => (prev === id ? null : id));
  };

  // Map image backgrounds
  const getMapBg = (map: string) => {
    switch (map.toLowerCase()) {
      case 'de_dust2':
        return 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80';
      case 'de_inferno':
        return 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&auto=format&fit=crop&q=80';
      case 'de_nuke':
        return 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&auto=format&fit=crop&q=80';
      case 'de_train':
        return 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80';
      default:
        return 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&auto=format&fit=crop&q=80';
    }
  };

  return (
    <div className={`space-y-6 font-mono ${className}`}>
      
      {/* Component Header / Summary Bar */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-5 shadow-2xl space-y-4">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#FF6321]/10 text-[#FF6321] text-[10px] font-bold border border-[#FF6321]/20">
                FACEIT MATCH HISTORY
              </span>
              <span className="text-white/40 text-xs">• 1000 FPS Server Demos</span>
            </div>
            <h2 className="text-xl font-black text-white tracking-tight mt-1">
              RECENT MATCHES (LAST 5 GAMES)
            </h2>
            <p className="text-xs text-white/50 mt-0.5">
              Detailed breakdown of scorelines, map picks, individual HLTV 2.0 ratings, and downloadable HLTV demos.
            </p>
          </div>

          {/* Form Trend Badges */}
          <div className="flex items-center gap-2 bg-black/50 p-2 rounded-lg border border-white/10">
            <span className="text-[10px] text-white/40 font-bold uppercase mr-1">Recent Form:</span>
            {matches.slice(0, 5).map((m) => (
              <span
                key={m.id}
                className={`w-6 h-6 rounded flex items-center justify-center font-black text-xs ${
                  m.result === 'WIN' 
                    ? 'bg-[#00FF88]/20 text-[#00FF88] border border-[#00FF88]/40 shadow-sm' 
                    : m.result === 'LOSS'
                    ? 'bg-[#FF4B4B]/20 text-[#FF4B4B] border border-[#FF4B4B]/40'
                    : 'bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40'
                }`}
                title={`${m.mapName} (${m.scoreline}) - ${m.result}`}
              >
                {m.result[0]}
              </span>
            ))}
          </div>
        </div>

        {/* Aggregate Stats Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-black/40 border border-white/10">
            <span className="text-[10px] text-white/40 font-bold block uppercase">Win Rate (Last 5)</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-lg font-black text-[#00FF88]">{winRate}%</span>
              <span className="text-[10px] text-white/50 font-bold">{winsCount}W - {lossesCount}L</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/10">
            <span className="text-[10px] text-white/40 font-bold block uppercase">Avg HLTV Rating</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-lg font-black text-[#FF6321]">{avgRating}</span>
              <span className="text-[10px] text-white/50">HLTV 2.0</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/10">
            <span className="text-[10px] text-white/40 font-bold block uppercase">Avg ADR</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-lg font-black text-white">{avgAdr}</span>
              <span className="text-[10px] text-white/50">Dmg / Round</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/10">
            <span className="text-[10px] text-white/40 font-bold block uppercase">Net ELO Gained</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className={`text-lg font-black ${totalEloChange >= 0 ? 'text-[#00FF88]' : 'text-[#FF4B4B]'}`}>
                {totalEloChange >= 0 ? `+${totalEloChange}` : totalEloChange} ELO
              </span>
              <TrendingUp className="w-3.5 h-3.5 text-[#00FF88]" />
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-[#FF6321]" />
            <span className="text-[11px] font-bold text-white/60 uppercase">Filter Result:</span>
            <div className="flex bg-black/60 rounded p-1 border border-white/10 text-[10px]">
              {(['ALL', 'WIN', 'LOSS'] as const).map((res) => (
                <button
                  key={res}
                  onClick={() => setResultFilter(res)}
                  className={`px-2.5 py-1 rounded font-bold transition-all cursor-pointer ${
                    resultFilter === res 
                      ? 'bg-[#FF6321] text-black' 
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-[10px]">
            <span className="text-white/40">Filter Map:</span>
            <select
              value={selectedMapFilter}
              onChange={(e) => setSelectedMapFilter(e.target.value)}
              className="bg-black border border-white/10 text-white rounded px-2.5 py-1 focus:outline-none focus:border-[#FF6321]"
            >
              <option value="ALL">All Maps</option>
              <option value="de_dust2">de_dust2</option>
              <option value="de_inferno">de_inferno</option>
              <option value="de_nuke">de_nuke</option>
              <option value="de_train">de_train</option>
              <option value="de_tuscan">de_tuscan</option>
            </select>
          </div>
        </div>

      </div>

      {/* Matches List */}
      <div className="space-y-3">
        {filteredMatches.length === 0 ? (
          <div className="p-8 rounded-xl bg-[#0F1116] border border-white/10 text-center text-white/40 text-xs">
            No completed matches found matching the selected filters.
          </div>
        ) : (
          filteredMatches.map((match) => {
            const isWin = match.result === 'WIN';
            const isExpanded = expandedMatchId === match.id;

            return (
              <div 
                key={match.id}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isWin 
                    ? 'bg-[#0F1116] border-white/10 hover:border-[#00FF88]/40' 
                    : 'bg-[#0F1116] border-white/10 hover:border-[#FF4B4B]/40'
                }`}
              >
                {/* Main Match Card Row */}
                <div 
                  onClick={() => toggleExpandMatch(match.id)}
                  className="p-4 cursor-pointer flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative overflow-hidden"
                >
                  
                  {/* Result Accent Bar */}
                  <div 
                    className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                      isWin ? 'bg-[#00FF88]' : match.result === 'LOSS' ? 'bg-[#FF4B4B]' : 'bg-[#FFD700]'
                    }`} 
                  />

                  {/* Left Column: Map & Scoreline */}
                  <div className="flex items-center gap-4 pl-2">
                    
                    {/* Map Badge with Image Background */}
                    <div className="relative w-28 h-16 rounded-lg overflow-hidden border border-white/10 flex-shrink-0">
                      <img
                        src={getMapBg(match.mapName)}
                        alt={match.mapName}
                        className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                      <div className="absolute bottom-1 left-2 right-2 flex items-center justify-between text-[11px] font-extrabold text-white">
                        <span>{match.mapName}</span>
                      </div>
                    </div>

                    {/* Result & Scoreline */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span 
                          className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider border ${
                            isWin 
                              ? 'bg-[#00FF88]/10 text-[#00FF88] border-[#00FF88]/30' 
                              : match.result === 'LOSS'
                              ? 'bg-[#FF4B4B]/10 text-[#FF4B4B] border-[#FF4B4B]/30'
                              : 'bg-[#FFD700]/10 text-[#FFD700] border-[#FFD700]/30'
                          }`}
                        >
                          {match.result}
                        </span>

                        <span className="text-lg font-black text-white font-mono tracking-wider">
                          {match.scoreline}
                        </span>

                        {match.isMvp && (
                          <span className="px-1.5 py-0.5 rounded bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/30 text-[9px] font-bold flex items-center gap-1">
                            <Star className="w-2.5 h-2.5 fill-[#FFD700]" /> MVP
                          </span>
                        )}
                      </div>

                      <div className="text-xs text-white/50 flex items-center gap-2">
                        <span>vs <strong className="text-white">{match.opponentTeamName}</strong></span>
                        <span>•</span>
                        <span className="text-[10px] text-white/40">{match.gameMode}</span>
                      </div>

                      <div className="text-[10px] text-white/40 flex items-center gap-2">
                        <Clock className="w-3 h-3 text-white/30" />
                        <span>{match.date} ({match.duration})</span>
                        <span>•</span>
                        <span>{match.serverRegion}</span>
                      </div>
                    </div>

                  </div>

                  {/* Middle Column: Player Personal Stats Summary */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-6 bg-black/40 p-2.5 rounded-lg border border-white/10 w-full lg:w-auto justify-around">
                    
                    <div className="text-center">
                      <span className="text-[9px] text-white/40 block font-bold">K / D / A</span>
                      <span className="text-sm font-black text-white font-mono">
                        {match.performance.kills} / <span className="text-[#FF4B4B]">{match.performance.deaths}</span> / {match.performance.assists}
                      </span>
                    </div>

                    <div className="text-center">
                      <span className="text-[9px] text-white/40 block font-bold">HLTV RATING</span>
                      <span className={`text-sm font-black ${match.performance.hltvRating >= 1.2 ? 'text-[#00FF88]' : 'text-[#FF6321]'}`}>
                        {match.performance.hltvRating}
                      </span>
                    </div>

                    <div className="text-center hidden sm:block">
                      <span className="text-[9px] text-white/40 block font-bold">ADR</span>
                      <span className="text-sm font-black text-white font-mono">{match.performance.adr}</span>
                    </div>

                    <div className="text-center hidden sm:block">
                      <span className="text-[9px] text-white/40 block font-bold">HS %</span>
                      <span className="text-sm font-black text-[#FFD700] font-mono">{match.performance.headshotPct}%</span>
                    </div>

                    <div className="text-center">
                      <span className="text-[9px] text-white/40 block font-bold">ELO CHANGE</span>
                      <span className={`text-sm font-black ${match.eloChange >= 0 ? 'text-[#00FF88]' : 'text-[#FF4B4B]'}`}>
                        {match.eloChange >= 0 ? `+${match.eloChange}` : match.eloChange}
                      </span>
                    </div>

                  </div>

                  {/* Right Column: Actions & Chevron */}
                  <div className="flex items-center gap-2 self-end lg:self-center">
                    
                    <button
                      onClick={(e) => handleDownloadDemo(match, e)}
                      disabled={downloadingDemoId === match.id}
                      className="px-2.5 py-1.5 rounded bg-black/60 hover:bg-black border border-white/10 text-white/80 hover:text-white text-[10px] font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                      title="Download HLTV Match Demo"
                    >
                      <Download className="w-3 h-3 text-[#FF6321]" />
                      <span className="hidden md:inline">
                        {downloadingDemoId === match.id ? 'DOWNLOADING...' : 'DEMO'}
                      </span>
                    </button>

                    <button
                      onClick={(e) => handleCopyMatchId(match.id, e)}
                      className="p-1.5 rounded bg-black/60 hover:bg-black border border-white/10 text-white/80 hover:text-white text-[10px] transition-all cursor-pointer"
                      title="Copy Match ID"
                    >
                      {copiedMatchId === match.id ? <Check className="w-3 h-3 text-[#00FF88]" /> : <Copy className="w-3 h-3" />}
                    </button>

                    <div className="p-1 text-white/40 hover:text-white">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>

                  </div>

                </div>

                {/* Expanded Scoreboard & Breakdown */}
                {isExpanded && (
                  <div className="border-t border-white/10 bg-black/60 p-4 space-y-4">
                    
                    {/* Action Bar inside expanded view */}
                    <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0F1116] p-3 rounded-lg border border-white/10">
                      <div className="flex items-center gap-2 text-xs">
                        <Shield className="w-4 h-4 text-[#00FF88]" />
                        <span className="font-bold text-white">Match ID:</span>
                        <code className="text-[#FF6321]">{match.id}</code>
                        <span className="text-white/40">• 1000 FPS Tickrate HLTV Recorded</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => handleAiAnalyze(match, e)}
                          disabled={analyzingMatchId === match.id}
                          className="px-3 py-1.5 rounded bg-[#FF6321] hover:bg-[#ff7b44] text-black font-black text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{analyzingMatchId === match.id ? 'ANALYZING...' : 'AI TACTICAL BREAKDOWN'}</span>
                        </button>
                      </div>
                    </div>

                    {/* AI Match Commentary Output */}
                    {aiAnalysisMap[match.id] && (
                      <div className="p-4 rounded-lg bg-[#FF6321]/10 border border-[#FF6321]/30 text-xs text-white space-y-2">
                        <div className="flex items-center gap-2 font-bold text-[#FF6321]">
                          <Bot className="w-4 h-4" />
                          <span>AI COACH MATCH SUMMARY DIAGNOSIS:</span>
                        </div>
                        <p className="text-white/80 leading-relaxed font-sans">{aiAnalysisMap[match.id]}</p>
                      </div>
                    )}

                    {/* Team 1 vs Team 2 Detailed Scoreboard */}
                    <div className="space-y-4">
                      
                      {/* Team 1 Scoreboard */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-[#00FF88] border-b border-white/10 pb-1">
                          <span>TEAM 1 (YOUR TEAM) - SCORE: {match.userTeamScore}</span>
                          <span className="text-[10px] text-white/40">HLTV 2.0 STATS</span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs text-white">
                            <thead>
                              <tr className="text-[10px] text-white/40 border-b border-white/10">
                                <th className="py-1.5 font-bold">PLAYER</th>
                                <th className="py-1.5 font-bold text-center">K</th>
                                <th className="py-1.5 font-bold text-center">D</th>
                                <th className="py-1.5 font-bold text-center">A</th>
                                <th className="py-1.5 font-bold text-center">ADR</th>
                                <th className="py-1.5 font-bold text-center">HS%</th>
                                <th className="py-1.5 font-bold text-right">HLTV RATING</th>
                              </tr>
                            </thead>
                            <tbody>
                              {match.team1Players.map((p) => (
                                <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 text-[11px]">
                                  <td className="py-2 flex items-center gap-2">
                                    <span className="text-sm">{p.flag}</span>
                                    <span className="font-bold">{p.username}</span>
                                    {p.isCaptain && <span className="text-[9px] px-1 rounded bg-[#FF6321]/20 text-[#FF6321]">CPT</span>}
                                  </td>
                                  <td className="py-2 text-center font-bold">{p.kills}</td>
                                  <td className="py-2 text-center text-[#FF4B4B]">{p.deaths}</td>
                                  <td className="py-2 text-center text-white/60">{p.assists}</td>
                                  <td className="py-2 text-center">{p.adr}</td>
                                  <td className="py-2 text-center text-[#FFD700]">{p.hsPct}%</td>
                                  <td className="py-2 text-right font-black text-[#00FF88]">{p.hltvRating}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Team 2 Scoreboard */}
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center justify-between text-xs font-bold text-[#FF4B4B] border-b border-white/10 pb-1">
                          <span>TEAM 2 ({match.opponentTeamName}) - SCORE: {match.opponentTeamScore}</span>
                          <span className="text-[10px] text-white/40">OPPONENTS</span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs text-white">
                            <thead>
                              <tr className="text-[10px] text-white/40 border-b border-white/10">
                                <th className="py-1.5 font-bold">PLAYER</th>
                                <th className="py-1.5 font-bold text-center">K</th>
                                <th className="py-1.5 font-bold text-center">D</th>
                                <th className="py-1.5 font-bold text-center">A</th>
                                <th className="py-1.5 font-bold text-center">ADR</th>
                                <th className="py-1.5 font-bold text-center">HS%</th>
                                <th className="py-1.5 font-bold text-right">HLTV RATING</th>
                              </tr>
                            </thead>
                            <tbody>
                              {match.team2Players.map((p) => (
                                <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 text-[11px]">
                                  <td className="py-2 flex items-center gap-2">
                                    <span className="text-sm">{p.flag}</span>
                                    <span className="font-bold">{p.username}</span>
                                    {p.isCaptain && <span className="text-[9px] px-1 rounded bg-[#FF6321]/20 text-[#FF6321]">CPT</span>}
                                  </td>
                                  <td className="py-2 text-center font-bold">{p.kills}</td>
                                  <td className="py-2 text-center text-[#FF4B4B]">{p.deaths}</td>
                                  <td className="py-2 text-center text-white/60">{p.assists}</td>
                                  <td className="py-2 text-center">{p.adr}</td>
                                  <td className="py-2 text-center text-[#FFD700]">{p.hsPct}%</td>
                                  <td className="py-2 text-right font-black text-white">{p.hltvRating}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                    </div>

                  </div>
                )}

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
