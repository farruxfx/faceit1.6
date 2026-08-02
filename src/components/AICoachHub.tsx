import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Bot, Sparkles, Send, Crosshair, ShieldAlert, Cpu, Flame, Target, MessageSquare } from 'lucide-react';

interface AICoachHubProps {
  user: UserProfile;
}

export const AICoachHub: React.FC<AICoachHubProps> = ({ user }) => {
  const [query, setQuery] = useState('');
  const [mapName, setMapName] = useState('de_dust2');
  const [loading, setLoading] = useState(false);
  const [adviceResult, setAdviceResult] = useState<string | null>(null);

  const handleAskCoach = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/ai/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerStats: user.stats,
          query: query,
          mapName: mapName,
        }),
      });

      const data = await res.json();
      setAdviceResult(data.advice);
    } catch (err) {
      console.error(err);
      setAdviceResult("Failed to reach Gemini Coach server. Practice AK-47 3-bullet burst resets!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded bg-[#FF6321]/10 text-[#FF6321] font-mono text-[10px] font-bold border border-[#FF6321]/20">
            POWERED BY GEMINI 3.6 FLASH
          </span>
          <h2 className="text-2xl font-black text-white font-mono tracking-tight mt-1">
            FACEIT PRO CS 1.6 AI TACTICAL COACH
          </h2>
          <p className="text-xs text-white/50 mt-0.5">Instant AI recoil diagnostics, positioning feedback, and crosshair drills.</p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded bg-black/50 border border-white/10 text-[#FF6321] font-mono text-xs font-bold">
          <Bot className="w-4 h-4 text-[#FF6321]" />
          <span>AI MODEL READY</span>
        </div>
      </div>

      {/* Main AI Interaction Box */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Question Form & Advice View */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl space-y-4">
            
            <form onSubmit={handleAskCoach} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <select
                  value={mapName}
                  onChange={(e) => setMapName(e.target.value)}
                  className="px-3 py-2 rounded bg-black border border-white/10 text-xs text-white font-mono font-bold focus:outline-none focus:border-[#FF6321]"
                >
                  <option value="de_dust2">de_dust2</option>
                  <option value="de_inferno">de_inferno</option>
                  <option value="de_nuke">de_nuke</option>
                  <option value="de_train">de_train</option>
                  <option value="de_tuscan">de_tuscan</option>
                </select>

                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask AI Coach (e.g., How do I hold A Short solo on de_dust2 or improve AK recoil?)"
                  className="flex-1 px-4 py-2 bg-black border border-white/10 rounded text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#FF6321] font-mono"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 rounded bg-[#FF6321] hover:bg-[#ff7b44] text-black font-black font-mono text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  {loading ? 'THINKING...' : 'ASK COACH'}
                </button>
              </div>
            </form>

            {/* Advice Result Output */}
            {adviceResult && (
              <div className="p-5 rounded-lg bg-black/50 border border-[#FF6321]/30 text-xs text-white font-mono leading-relaxed space-y-3">
                <div className="flex items-center gap-2 text-[#FF6321] font-bold border-b border-white/10 pb-2">
                  <Bot className="w-4 h-4" />
                  <span>CS 1.6 PRO COACH DIAGNOSIS:</span>
                </div>
                <div className="whitespace-pre-wrap">{adviceResult}</div>
              </div>
            )}

          </div>
        </div>

        {/* Right: Quick AI Drill Presets */}
        <div className="space-y-4">
          <div className="rounded-xl bg-[#0F1116] border border-white/10 p-5 shadow-2xl space-y-3 font-mono">
            <h3 className="text-xs font-bold text-white/80 uppercase tracking-wider flex items-center gap-2">
              <Crosshair className="w-4 h-4 text-[#FF6321]" />
              Quick AI Training Presets
            </h3>

            <div className="space-y-2">
              <button
                onClick={() => setQuery('How do I master CS 1.6 AK-47 3-bullet spray pull down and recoil reset timing?')}
                className="w-full text-left p-3 rounded bg-black/50 border border-white/10 hover:border-[#FF6321]/40 text-xs text-white/80 transition-all block cursor-pointer"
              >
                🎯 Master AK-47 3-Bullet Burst
              </button>
              <button
                onClick={() => setQuery('What are the best silent duckroll and bunnyhop angles for de_dust2 Long A peeks?')}
                className="w-full text-left p-3 rounded bg-black/50 border border-white/10 hover:border-[#FF6321]/40 text-xs text-white/80 transition-all block cursor-pointer"
              >
                🐰 CS 1.6 Duckroll & BHop Peeks
              </button>
              <button
                onClick={() => setQuery('Give me a 15 minute daily AWP quickscope warm-up routine on de_train.')}
                className="w-full text-left p-3 rounded bg-black/50 border border-white/10 hover:border-[#FF6321]/40 text-xs text-white/80 transition-all block cursor-pointer"
              >
                ⚡ 15-Min AWP Quickscope Warmup
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
