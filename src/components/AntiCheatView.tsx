import React, { useState } from 'react';
import { AntiCheatLog } from '../types';
import { MOCK_ANTICHEAT_LOGS } from '../data/mockData';
import { ShieldCheck, ShieldAlert, Cpu, Terminal, FileText, Lock, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const AntiCheatView: React.FC = () => {
  const [logs, setLogs] = useState<AntiCheatLog[]>(MOCK_ANTICHEAT_LOGS);
  const [showAppealModal, setShowAppealModal] = useState(false);
  const [appealReason, setAppealReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="space-y-6 font-mono">
      
      {/* Banner */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded bg-[#00FF88]/10 text-[#00FF88] text-[10px] font-bold border border-[#00FF88]/20">
            CS16 PRO ANTI-CHEAT v4.2 (KERNEL ENGINE)
          </span>
          <h2 className="text-2xl font-black text-white tracking-tight mt-1">
            CLIENT & SERVER SECURITY ARCHITECTURE
          </h2>
          <p className="text-xs text-white/50 mt-0.5">Kernel-level ring 0 driver protection, memory scan, and machine learning aimlock detection.</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 rounded bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] font-bold text-xs flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> KERNEL DRIVER ACTIVE
          </span>
        </div>
      </div>

      {/* Security Modules Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10 space-y-2">
          <span className="text-[10px] text-white/40 uppercase font-bold block">Kernel Integrity</span>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-white">Ring 0 Driver</span>
            <span className="text-xs text-[#00FF88] font-bold">SECURE</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10 space-y-2">
          <span className="text-[10px] text-white/40 uppercase font-bold block">OpenGL DLL Scanner</span>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-white">Hook Protection</span>
            <span className="text-xs text-[#00FF88] font-bold">ACTIVE</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10 space-y-2">
          <span className="text-[10px] text-white/40 uppercase font-bold block">HWID Fingerprint</span>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-white">Hardware Banning</span>
            <span className="text-xs text-[#00FF88] font-bold">ENFORCED</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0F1116] border border-white/10 space-y-2">
          <span className="text-[10px] text-white/40 uppercase font-bold block">ML Vision Analysis</span>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-white">Crosshair Delta</span>
            <span className="text-xs text-[#00FF88] font-bold">LOGGING</span>
          </div>
        </div>
      </div>

      {/* Live Anti-Cheat Detections Table */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="text-xs font-bold text-white/80 uppercase tracking-wider flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#FF6321]" />
            Live Anti-Cheat Detection Stream & Ban Waves
          </h3>
          <button 
            onClick={() => setShowAppealModal(true)}
            className="text-xs text-white/50 hover:text-white underline font-semibold cursor-pointer"
          >
            Submit Ban Appeal
          </button>
        </div>

        <div className="space-y-3">
          {logs.map((log) => (
            <div key={log.id} className="p-4 rounded-lg bg-black/50 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`font-bold ${log.actionTaken === 'Permanent Ban' ? 'text-[#FF4B4B]' : 'text-white'}`}>
                    {log.username}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/10 text-white/60">{log.detectionModule}</span>
                </div>
                <p className="text-[11px] text-white/50 mt-1">{log.event}</p>
                <span className="text-[9px] text-white/40 mt-0.5 block">{log.timestamp}</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#FFD700]">Risk: {log.riskScore}%</span>
                <span className={`px-2.5 py-1 rounded font-bold text-[11px] ${
                  log.actionTaken === 'Permanent Ban' ? 'bg-[#FF4B4B]/20 text-[#FF4B4B] border border-[#FF4B4B]/30' : 'bg-[#00FF88]/20 text-[#00FF88] border border-[#00FF88]/30'
                }`}>
                  {log.actionTaken}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Appeal Modal */}
      {showAppealModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-lg rounded-xl bg-[#0F1116] border border-white/10 p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="font-bold text-sm text-white">SUBMIT BAN APPEAL & PROOF</h3>
              <button onClick={() => setShowAppealModal(false)} className="text-white/40 hover:text-white cursor-pointer">✕</button>
            </div>

            {submitted ? (
              <div className="p-4 rounded bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] text-xs space-y-2">
                <p className="font-bold">Appeal Received!</p>
                <p>An Anti-Cheat Security Engineer will review your HLTV demo and kernel memory dumps within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4 text-xs">
                <div>
                  <label className="text-white/50 block mb-1">Reason & CS 1.6 Demo Link:</label>
                  <textarea
                    value={appealReason}
                    onChange={(e) => setAppealReason(e.target.value)}
                    placeholder="Provide details and link to your demo file..."
                    className="w-full h-28 p-3 rounded bg-black border border-white/10 text-white focus:outline-none focus:border-[#FF6321]"
                  />
                </div>
                <button type="submit" className="w-full py-3 rounded bg-[#FF6321] hover:bg-[#ff7b44] text-black font-black tracking-wider uppercase cursor-pointer">
                  SUBMIT APPEAL
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
