import React, { useState } from 'react';
import { Cpu, Database, Server, Terminal, ShieldCheck, Zap, GitBranch, Layers, Box } from 'lucide-react';

export const SystemArchitectureModal: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'architecture' | 'database' | 'elo' | 'anticheat' | 'k8s'>('architecture');

  return (
    <div className="space-y-6 font-mono text-xs">
      
      {/* Banner */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded bg-[#FF6321]/10 text-[#FF6321] font-mono text-[10px] font-bold border border-[#FF6321]/20">
            ENTERPRISE ARCHITECTURE SPECIFICATION
          </span>
          <h2 className="text-2xl font-black text-white tracking-tight mt-1">
            CS16 FACEIT PRO PLATFORM ARCHITECTURE
          </h2>
          <p className="text-xs text-white/50 mt-0.5">High-scale distributed esports engine blueprint & database schemas.</p>
        </div>

        <div className="flex gap-2 bg-black/50 p-1.5 rounded-lg border border-white/10 flex-wrap">
          <button
            onClick={() => setActiveSection('architecture')}
            className={`px-3 py-1.5 rounded font-bold transition-all cursor-pointer ${
              activeSection === 'architecture' ? 'bg-[#FF6321] text-black' : 'text-white/50 hover:text-white'
            }`}
          >
            System Specs
          </button>
          <button
            onClick={() => setActiveSection('database')}
            className={`px-3 py-1.5 rounded font-bold transition-all cursor-pointer ${
              activeSection === 'database' ? 'bg-[#FF6321] text-black' : 'text-white/50 hover:text-white'
            }`}
          >
            ER Diagram
          </button>
          <button
            onClick={() => setActiveSection('elo')}
            className={`px-3 py-1.5 rounded font-bold transition-all cursor-pointer ${
              activeSection === 'elo' ? 'bg-[#FF6321] text-black' : 'text-white/50 hover:text-white'
            }`}
          >
            ELO Math
          </button>
          <button
            onClick={() => setActiveSection('anticheat')}
            className={`px-3 py-1.5 rounded font-bold transition-all cursor-pointer ${
              activeSection === 'anticheat' ? 'bg-[#FF6321] text-black' : 'text-white/50 hover:text-white'
            }`}
          >
            Anti-Cheat
          </button>
          <button
            onClick={() => setActiveSection('k8s')}
            className={`px-3 py-1.5 rounded font-bold transition-all cursor-pointer ${
              activeSection === 'k8s' ? 'bg-[#FF6321] text-black' : 'text-white/50 hover:text-white'
            }`}
          >
            DevOps & K8s
          </button>
        </div>
      </div>

      {/* System Specs Section */}
      {activeSection === 'architecture' && (
        <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-4">
          <h3 className="text-sm font-bold text-[#FF6321] uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#FF6321]" /> High-Level Platform Microservices Architecture
          </h3>

          <div className="p-4 rounded-lg bg-black/50 border border-white/10 text-white/80 leading-relaxed space-y-3">
            <p><strong className="text-[#00FF88]">1. Client Layer:</strong> React 19 + TypeScript SPA with Framer Motion, TailwindCSS v4, Recharts, and WebSockets for real-time match state.</p>
            <p><strong className="text-[#FF6321]">2. Backend Gateway:</strong> Express + Vite server with proxy routing for Gemini 3.6 Flash AI endpoints (`/api/ai/coach`, `/api/ai/predict`, `/api/ai/anticheat`).</p>
            <p><strong className="text-[#FFD700]">3. Matchmaking Engine:</strong> Queue buckets (Skill + Ping threshold) using Redis Pub/Sub for sub-10ms match allocation.</p>
            <p><strong className="text-purple-400">4. CS 1.6 Server Cluster:</strong> Dedicated Linux servers running custom HLTV proxy recording plugins and 1000 FPS kernel timer tickrate tuning.</p>
          </div>
        </div>
      )}

      {/* Database & ER Diagram */}
      {activeSection === 'database' && (
        <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-4">
          <h3 className="text-sm font-bold text-[#FF6321] uppercase tracking-wider flex items-center gap-2">
            <Database className="w-4 h-4 text-[#FF6321]" /> Database Schema (PostgreSQL Entity Relationship)
          </h3>

          <pre className="p-4 rounded-lg bg-black/50 border border-white/10 text-white/80 overflow-x-auto text-[11px]">
{`TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(64) UNIQUE NOT NULL,
  steam_id VARCHAR(32) UNIQUE NOT NULL,
  elo_rating INT DEFAULT 1000,
  rank_tier VARCHAR(32) DEFAULT 'Recruit',
  country VARCHAR(32),
  created_at TIMESTAMP DEFAULT NOW()
);

TABLE match_rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  map_name VARCHAR(32) NOT NULL,
  server_ip VARCHAR(64) NOT NULL,
  server_port INT NOT NULL,
  team1_score INT DEFAULT 0,
  team2_score INT DEFAULT 0,
  status VARCHAR(32) DEFAULT 'live',
  demo_s3_url TEXT,
  started_at TIMESTAMP DEFAULT NOW()
);

TABLE player_match_stats (
  id UUID PRIMARY KEY,
  match_id UUID REFERENCES match_rooms(id),
  user_id UUID REFERENCES users(id),
  kills INT DEFAULT 0,
  deaths INT DEFAULT 0,
  assists INT DEFAULT 0,
  adr FLOAT DEFAULT 0.0,
  headshot_pct FLOAT DEFAULT 0.0,
  hltv_rating FLOAT DEFAULT 1.00
);`}
          </pre>
        </div>
      )}

      {/* ELO Formula Section */}
      {activeSection === 'elo' && (
        <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-4">
          <h3 className="text-sm font-bold text-[#FF6321] uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#FF6321]" /> CS 1.6 Dynamic ELO & HLTV 2.0 Math Formula
          </h3>

          <div className="p-4 rounded-lg bg-black/50 border border-white/10 space-y-3 text-white/80">
            <p><strong>Expected Win Rate Formula:</strong></p>
            <code className="block bg-black p-3 rounded border border-white/10 text-[#00FF88]">
              E_A = 1 / (1 + 10^((Elo_B - Elo_A) / 400))
            </code>

            <p><strong>HLTV 2.0 Rating Approximation:</strong></p>
            <code className="block bg-black p-3 rounded border border-white/10 text-[#FF6321]">
              Rating = 0.0073*KAST + 0.3591*KPR - 0.5329*DPR + 0.2372*Impact + 0.0032*ADR + 0.1587
            </code>
          </div>
        </div>
      )}

      {/* Anti-Cheat Section */}
      {activeSection === 'anticheat' && (
        <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-4">
          <h3 className="text-sm font-bold text-[#FF6321] uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#FF6321]" /> CS 1.6 Ring 0 Kernel Anti-Cheat Blueprint
          </h3>

          <div className="p-4 rounded-lg bg-black/50 border border-white/10 space-y-3 text-white/80">
            <p><strong className="text-[#FF4B4B]">1. Kernel Driver (cs16ac.sys):</strong> Hook detection for <code className="text-[#FFD700]">wglGetProcAddress</code> and OpenGL rendering context swaps.</p>
            <p><strong className="text-[#00FF88]">2. Memory Scanner:</strong> Scans hl.exe memory space for injected DLL modules (<code className="text-[#FFD700]">cd.dll</code>, <code className="text-[#FFD700]">opengl32.dll</code>).</p>
            <p><strong className="text-[#FF6321]">3. HWID Fingerprinting:</strong> Combines SMBIOS UUID, CPU serial, and disk HWID to enforce permanent hardware bans.</p>
          </div>
        </div>
      )}

      {/* DevOps & Kubernetes */}
      {activeSection === 'k8s' && (
        <div className="p-6 rounded-xl bg-[#0F1116] border border-white/10 space-y-4">
          <h3 className="text-sm font-bold text-[#FF6321] uppercase tracking-wider flex items-center gap-2">
            <Box className="w-4 h-4 text-[#FF6321]" /> Kubernetes Deployment Specification (k8s.yaml)
          </h3>

          <pre className="p-4 rounded-lg bg-black/50 border border-white/10 text-white/80 overflow-x-auto text-[11px]">
{`apiVersion: apps/v1
kind: Deployment
metadata:
  name: cs16-faceit-pro
spec:
  replicas: 3
  selector:
    matchLabels:
      app: cs16-faceit
  template:
    metadata:
      labels:
        app: cs16-faceit
    spec:
      containers:
      - name: web
        image: faceitpro/cs16-web:v2.5.0
        ports:
        - containerPort: 3000
        env:
        - name: GEMINI_API_KEY
          valueFrom:
            secretKeyRef:
              name: faceit-secrets
              key: gemini-api-key`}
          </pre>
        </div>
      )}

    </div>
  );
};
