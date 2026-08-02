export type RankTier = 
  | 'Recruit'
  | 'Bronze'
  | 'Silver'
  | 'Gold'
  | 'Platinum'
  | 'Diamond'
  | 'Master'
  | 'Elite'
  | 'Legend'
  | 'Champion'
  | 'Pro'
  | 'Grandmaster';

export interface RankInfo {
  tier: RankTier;
  level: number; // 1 to 10
  minElo: number;
  maxElo: number;
  color: string;
  badgeUrl: string;
}

export interface PlayerStats {
  ratingHLTV: number; // HLTV 2.0 Rating e.g. 1.28
  adr: number; // Average Damage per Round e.g. 88.5
  kast: number; // Percentage of rounds with Kill, Assist, Survived or Traded e.g. 74.5%
  kdRatio: number; // Kills / Deaths
  headshotPct: number; // e.g. 58.2%
  kpr: number; // Kills per Round e.g. 0.82
  dpr: number; // Deaths per Round e.g. 0.61
  impactRating: number; // e.g. 1.35
  openingDuelWinPct: number; // e.g. 62.0%
  tradePct: number; // e.g. 21.4%
  clutchWinPct: number; // e.g. 35.0%
  utilityDamagePerMatch: number; // e.g. 145
  flashAssistsPerMatch: number; // e.g. 2.4
  aimAccuracyPct: number; // e.g. 24.8%
  totalMatches: number;
  wins: number;
  losses: number;
  draws: number;
  winRatePct: number;
  currentStreak: number;
  mvpCount: number;
}

export interface WeaponStat {
  id: string;
  name: string;
  category: 'Rifle' | 'Sniper' | 'Pistol' | 'SMG' | 'Heavy';
  kills: number;
  headshots: number;
  accuracyPct: number;
  damageDealt: number;
  iconName: string;
}

export interface HeatmapPoint {
  id: string;
  mapName: string;
  x: number; // percentage 0-100 on map canvas
  y: number; // percentage 0-100 on map canvas
  type: 'kill' | 'death';
  weapon: string;
  attackerName?: string;
  victimName?: string;
}

export interface MatchPlayer {
  id: string;
  username: string;
  avatar: string;
  elo: number;
  rank: RankTier;
  steamId: string;
  country: string;
  flag: string;
  kills: number;
  deaths: number;
  assists: number;
  adr: number;
  headshots: number;
  hsPct: number;
  mvps: number;
  hltvRating: number;
  ping: number;
  isCaptain?: boolean;
}

export interface CompletedMatch {
  id: string;
  mapName: string;
  result: 'WIN' | 'LOSS' | 'DRAW';
  scoreline: string; // e.g. "16 - 12"
  userTeamScore: number;
  opponentTeamScore: number;
  opponentTeamName: string;
  serverRegion: string;
  gameMode: string;
  date: string;
  duration: string;
  eloChange: number; // e.g. +25 or -18
  isMvp: boolean;
  performance: {
    kills: number;
    deaths: number;
    assists: number;
    hltvRating: number;
    adr: number;
    headshotPct: number;
    kastPct: number;
    clutchesWon: number;
  };
  demoFileName: string;
  team1Players: MatchPlayer[];
  team2Players: MatchPlayer[];
}

export type MatchStatus = 'searching' | 'veto' | 'allocated' | 'warmup' | 'live' | 'finished';

export interface MatchRoom {
  id: string;
  serverRegion: string;
  serverAddress: string;
  serverPort: number;
  serverPassword?: string;
  selectedMap: string;
  bannedMaps: string[];
  team1: {
    name: string;
    captain: MatchPlayer;
    players: MatchPlayer[];
    score: number;
  };
  team2: {
    name: string;
    captain: MatchPlayer;
    players: MatchPlayer[];
    score: number;
  };
  status: MatchStatus;
  currentRound: number;
  maxRounds: number;
  demoUrl?: string;
  startedAt: string;
  tickrate: number;
  serverFps: number;
}

export interface GameServer {
  id: string;
  name: string;
  region: 'Frankfurt' | 'Stockholm' | 'London' | 'New York' | 'Singapore' | 'Warsaw' | 'Sao Paulo';
  ip: string;
  port: number;
  ping: number;
  status: 'online' | 'busy' | 'maintenance' | 'offline';
  activeMatches: number;
  maxMatches: number;
  cpuUsagePct: number;
  memUsagePct: number;
  tickrate: number; // e.g. 1000 FPS for CS 1.6
  hltvConnected: boolean;
}

export interface Tournament {
  id: string;
  title: string;
  gameMode: '5v5' | '2v2' | '1v1';
  type: 'Single Elimination' | 'Double Elimination' | 'Swiss' | 'Round Robin';
  prizePool: string;
  entryFee: string;
  startDate: string;
  maxTeams: number;
  enrolledTeamsCount: number;
  status: 'Upcoming' | 'Registration Open' | 'Check-in' | 'Live' | 'Completed';
  organizer: string;
  bannerUrl: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  category: 'Combat' | 'Rank' | 'Social' | 'Tournament';
  progress: number;
  maxProgress: number;
}

export interface UserProfile {
  id: string;
  username: string;
  nicknameColor?: string;
  avatar: string;
  avatarUrl?: string;
  animatedBanner?: string;
  steamId: string;
  steamLevel: number;
  level?: number;
  country: string;
  flag: string;
  elo: number;
  peakElo: number;
  rank: RankTier;
  seasonRank: number; // e.g. #42 in Global
  isPremium: boolean;
  premiumTier?: 'VIP' | 'PRO' | 'LEGEND';
  coins: number;
  xp: number;
  seasonPassLevel: number;
  stats: PlayerStats;
  weapons: WeaponStat[];
  heatmaps: HeatmapPoint[];
  followersCount: number;
  followingCount: number;
  socialLinks: {
    discord?: string;
    steam?: string;
    twitch?: string;
    youtube?: string;
  };
}

export interface AntiCheatLog {
  id: string;
  timestamp: string;
  userId: string;
  username: string;
  event: string;
  riskScore: number; // 0 - 100
  detectionModule: 'Kernel Driver' | 'Memory Guard' | 'DLL Scanner' | 'ML Vision' | 'HWID Fingerprint';
  actionTaken: 'Flagged' | 'Temp Ban' | 'Permanent Ban' | 'Cleared';
  details: string;
}

export interface StoreItem {
  id: string;
  name: string;
  type: 'Premium' | 'Coins' | 'Border' | 'NameEffect' | 'Badge' | 'Theme';
  priceCoins?: number;
  priceUSD?: number;
  description: string;
  imageUrl: string;
  popular?: boolean;
}
