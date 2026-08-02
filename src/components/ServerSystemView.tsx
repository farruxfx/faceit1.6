import React, { useState } from 'react';
import { GameServer } from '../types';
import { Server, Wifi, Cpu, HardDrive, Radio, Download, CheckCircle2, ShieldCheck } from 'lucide-react';

interface ServerSystemViewProps {
  servers: GameServer[];
}

export const ServerSystemView: React.FC<ServerSystemViewProps> = ({ servers }) => {
  const [selectedRegion, setSelectedRegion] = useState('All');

  const filtered = selectedRegion === 'All' ? servers : servers.filter(s => s.region === selectedRegion);

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded bg-[#00FF88]/10 text-[#00FF88] font-mono text-[10px] font-bold border border-[#00FF88]/20">
            DEDICATED 1000 FPS CLUSTERS
          </span>
          <h2 className="text-2xl font-black text-white font-mono tracking-tight mt-1">
            GAME SERVER CLUSTERS & DEMO NETWORK
          </h2>
          <p className="text-xs text-white/50 mt-0.5">High-frequency kernel-tuned CS 1.6 Linux servers with automatic HLTV recording.</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00FF88] animate-ping" />
          <span className="text-xs font-mono text-[#00FF88] font-bold">100% NETWORK UP-TIME</span>
        </div>
      </div>

      {/* Server List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((srv) => (
          <div key={srv.id} className="p-6 rounded-xl bg-[#0F1116] border border-white/10 shadow-xl space-y-4 font-mono">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <Server className="w-4 h-4 text-[#FF6321]" />
                  {srv.name}
                </h3>
                <span className="text-[10px] text-white/40">{srv.ip}:{srv.port}</span>
              </div>
              <span className="px-2.5 py-1 rounded bg-[#00FF88]/10 text-[#00FF88] font-bold text-xs border border-[#00FF88]/20">
                {srv.ping}ms
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded bg-black/50 border border-white/10">
                <span className="text-[10px] text-white/40 block">Tickrate</span>
                <span className="font-bold text-[#00FF88]">{srv.tickrate} FPS</span>
              </div>
              <div className="p-3 rounded bg-black/50 border border-white/10">
                <span className="text-[10px] text-white/40 block">CPU Load</span>
                <span className="font-bold text-white">{srv.cpuUsagePct}%</span>
              </div>
              <div className="p-3 rounded bg-black/50 border border-white/10">
                <span className="text-[10px] text-white/40 block">Active Matches</span>
                <span className="font-bold text-[#FF6321]">{srv.activeMatches}/{srv.maxMatches}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-[11px] text-white/50">
              <span className="flex items-center gap-1.5 text-[#00FF88]">
                <ShieldCheck className="w-3.5 h-3.5" /> CS16 Anti-Cheat Active
              </span>
              <span className="flex items-center gap-1 text-white/70">
                <Download className="w-3.5 h-3.5 text-white/40" /> Auto Demo Recording
              </span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
