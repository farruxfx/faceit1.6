import React, { useState } from 'react';
import { GameServer, AntiCheatLog } from '../types';
import { Settings, Server, Users, ShieldAlert, Activity, Cpu, HardDrive, Terminal, Play, Lock } from 'lucide-react';

interface AdminPanelProps {
  servers: GameServer[];
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ servers }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'servers' | 'bans'>('overview');

  return (
    <div className="space-y-6 font-mono">
      
      {/* Banner */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded bg-[#FF4B4B]/10 text-[#FF4B4B] text-[10px] font-bold border border-[#FF4B4B]/20">
            SUPERADMIN CONTROL PANEL
          </span>
          <h2 className="text-2xl font-black text-white tracking-tight mt-1">
            FACEIT PLATFORM INFRASTRUCTURE & METRICS
          </h2>
          <p className="text-xs text-white/50 mt-0.5">Real-time Node.js backend monitoring, server cluster control, and ban enforcement.</p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] text-xs font-bold">
          <Activity className="w-4 h-4" /> ALL SYSTEMS OPERATIONAL
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10 space-y-1">
          <span className="text-[10px] text-white/40 uppercase font-bold">Active Users</span>
          <span className="text-2xl font-black text-[#00FF88] block">142,890</span>
        </div>
        <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10 space-y-1">
          <span className="text-[10px] text-white/40 uppercase font-bold">Live 5v5 Matches</span>
          <span className="text-2xl font-black text-[#FF6321] block">2,410</span>
        </div>
        <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10 space-y-1">
          <span className="text-[10px] text-white/40 uppercase font-bold">Server Clusters</span>
          <span className="text-2xl font-black text-white block">48 Node Clusters</span>
        </div>
        <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10 space-y-1">
          <span className="text-[10px] text-white/40 uppercase font-bold">HWID Bans Today</span>
          <span className="text-2xl font-black text-[#FF4B4B] block">18 Bans</span>
        </div>
      </div>

      {/* Server Health Monitoring Table */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl space-y-4">
        <h3 className="text-xs font-bold text-white/80 uppercase tracking-wider flex items-center gap-2">
          <Server className="w-4 h-4 text-[#FF6321]" />
          Game Server Cluster Health & CPU Load
        </h3>

        <div className="space-y-2">
          {servers.map((srv) => (
            <div key={srv.id} className="p-3.5 rounded-lg bg-black/50 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00FF88]" />
                <div>
                  <span className="font-bold text-white">{srv.name}</span>
                  <span className="text-[10px] text-white/40 block">{srv.ip}:{srv.port}</span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div>
                  <span className="text-[10px] text-white/40 block">CPU Load</span>
                  <span className="font-bold text-white">{srv.cpuUsagePct}%</span>
                </div>
                <div>
                  <span className="text-[10px] text-white/40 block">Tickrate</span>
                  <span className="font-bold text-[#00FF88]">{srv.tickrate} FPS</span>
                </div>
                <button className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold cursor-pointer">
                  RESTART
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
