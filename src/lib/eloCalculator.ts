import { RankInfo, RankTier } from '../types';

export const RANKS_TIERS: RankInfo[] = [
  { tier: 'Recruit', level: 1, minElo: 0, maxElo: 800, color: '#9CA3AF', badgeUrl: '🛡️' },
  { tier: 'Bronze', level: 2, minElo: 801, maxElo: 1100, color: '#CD7F32', badgeUrl: '🥉' },
  { tier: 'Silver', level: 3, minElo: 1101, maxElo: 1400, color: '#C0C0C0', badgeUrl: '🥈' },
  { tier: 'Gold', level: 4, minElo: 1401, maxElo: 1700, color: '#FFD700', badgeUrl: '🥇' },
  { tier: 'Platinum', level: 5, minElo: 1701, maxElo: 2000, color: '#38BDF8', badgeUrl: '💎' },
  { tier: 'Diamond', level: 6, minElo: 2001, maxElo: 2300, color: '#818CF8', badgeUrl: '🔷' },
  { tier: 'Master', level: 7, minElo: 2301, maxElo: 2600, color: '#C084FC', badgeUrl: '🔮' },
  { tier: 'Elite', level: 8, minElo: 2601, maxElo: 2900, color: '#F43F5E', badgeUrl: '⚡' },
  { tier: 'Legend', level: 9, minElo: 2901, maxElo: 3200, color: '#F97316', badgeUrl: '👑' },
  { tier: 'Champion', level: 10, minElo: 3201, maxElo: 3500, color: '#EAB308', badgeUrl: '🔥' },
  { tier: 'Pro', level: 10, minElo: 3501, maxElo: 3900, color: '#22C55E', badgeUrl: '🌟' },
  { tier: 'Grandmaster', level: 10, minElo: 3901, maxElo: 9999, color: '#EC4899', badgeUrl: '🏆' },
];

export function getRankFromElo(elo: number): RankInfo {
  const match = RANKS_TIERS.find(r => elo >= r.minElo && elo <= r.maxElo);
  return match || RANKS_TIERS[RANKS_TIERS.length - 1];
}

/**
 * Calculates Expected Win Probability using standard Elo formula
 */
export function calculateExpectedWinRate(playerElo: number, opponentTeamAvgElo: number): number {
  return 1 / (1 + Math.pow(10, (opponentTeamAvgElo - playerElo) / 400));
}

/**
 * Calculates ELO change after a CS 1.6 match based on outcome, MVPs, ADR, and streak
 */
export function calculateEloChange(params: {
  playerElo: number;
  teamAvgElo: number;
  opponentAvgElo: number;
  isWin: boolean;
  isDraw?: boolean;
  mvpCount: number;
  adr: number;
  winStreak: number;
}): { delta: number; newElo: number } {
  const { playerElo, opponentAvgElo, isWin, isDraw, mvpCount, adr, winStreak } = params;
  
  const K = 32; // Base K-Factor
  const expected = calculateExpectedWinRate(playerElo, opponentAvgElo);
  const actual = isDraw ? 0.5 : (isWin ? 1.0 : 0.0);
  
  let baseChange = K * (actual - expected);
  
  // Performance bonuses
  const mvpBonus = mvpCount * 2.5;
  const adrBonus = Math.max(0, (adr - 75) * 0.15);
  const streakBonus = isWin && winStreak >= 3 ? Math.min(15, winStreak * 2) : 0;

  let totalDelta = baseChange;
  if (isWin) {
    totalDelta += mvpBonus + adrBonus + streakBonus;
  } else if (!isDraw) {
    // Mitigate loss if player performed exceptionally
    totalDelta += Math.min(10, mvpBonus + adrBonus);
  }

  const roundedDelta = Math.round(totalDelta);
  const newElo = Math.max(100, playerElo + roundedDelta);

  return {
    delta: roundedDelta,
    newElo,
  };
}

/**
 * Calculates HLTV 2.0 Rating approximation:
 * HLTV Rating = 0.0073*KAST + 0.3591*KPR - 0.5329*DPR + 0.2372*Impact + 0.0032*ADR + 0.1587
 */
export function calculateHLTVRating(params: {
  kills: number;
  deaths: number;
  rounds: number;
  adr: number;
  kastPct: number;
  openingKills: number;
  multiKills: number;
}): number {
  const { kills, deaths, rounds, adr, kastPct, openingKills, multiKills } = params;
  const safeRounds = Math.max(1, rounds);
  
  const kpr = kills / safeRounds;
  const dpr = deaths / safeRounds;
  const impact = (2.13 * (kills / safeRounds)) + (0.42 * (openingKills / safeRounds)) + (0.41 * (multiKills / safeRounds)) - 0.41;
  
  const rating = (0.0073 * kastPct) + (0.3591 * kpr) - (0.5329 * dpr) + (0.2372 * impact) + (0.0032 * adr) + 0.1587;
  return Number(Math.max(0.1, rating).toFixed(2));
}
