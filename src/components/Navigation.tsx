import React from 'react';
import { 
  Play, 
  BarChart3, 
  Trophy, 
  Swords, 
  Bot, 
  Server, 
  ShieldCheck, 
  Flame, 
  ShoppingBag, 
  Settings, 
  Cpu,
  Radio,
  History
} from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  hasActiveMatch: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  hasActiveMatch,
}) => {
  const tabs = [
    { id: 'lobby', label: 'Play Match', icon: Play, badge: 'CS 1.6' },
    { id: 'matchroom', label: 'Match Room', icon: Radio, highlight: hasActiveMatch },
    { id: 'matches', label: 'Recent Matches', icon: History, badge: 'Last 5' },
    { id: 'hltv', label: 'HLTV Stats', icon: BarChart3 },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'tournaments', label: 'Tournaments', icon: Swords },
    { id: 'aicoach', label: 'AI Coach', icon: Bot, badge: 'Gemini' },
    { id: 'servers', label: '1000 FPS Servers', icon: Server },
    { id: 'anticheat', label: 'Anti-Cheat', icon: ShieldCheck },
    { id: 'season', label: 'Season 1 Pass', icon: Flame },
    { id: 'store', label: 'Store', icon: ShoppingBag },
    { id: 'admin', label: 'Admin', icon: Settings },
    { id: 'architecture', label: 'Architecture', icon: Cpu },
  ];

  return (
    <div className="w-full bg-[#0F1116] border-b border-white/10 px-4 overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto flex items-center gap-1 sm:gap-2 py-1 min-w-max">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-3.5 py-3 font-mono font-bold text-xs uppercase tracking-wider transition-all border-b-2 ${
                isActive
                  ? 'border-[#FF6321] text-[#FF6321] bg-[#FF6321]/5'
                  : 'border-transparent text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#FF6321]' : 'text-white/40'}`} />
              <span>{tab.label}</span>

              {tab.badge && (
                <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-bold ${
                  isActive ? 'bg-[#FF6321]/20 text-[#FF6321]' : 'bg-white/10 text-white/40'
                }`}>
                  {tab.badge}
                </span>
              )}

              {tab.highlight && (
                <span className="w-2 h-2 rounded-full bg-[#00FF88] animate-ping absolute top-2 right-1" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
