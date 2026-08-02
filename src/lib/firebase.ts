import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInAnonymously, 
  onAuthStateChanged, 
  signOut,
  User as FirebaseUser 
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  onSnapshot, 
  collection, 
  query, 
  where, 
  getDocs, 
  orderBy, 
  limit 
} from 'firebase/firestore';
import { UserProfile, CompletedMatch } from '../types';
import { CURRENT_USER } from '../data/mockData';
import config from '../../firebase-applet-config.json';

const firebaseConfig = {
  apiKey: config.apiKey,
  authDomain: config.authDomain,
  projectId: config.projectId,
  storageBucket: config.storageBucket,
  messagingSenderId: config.messagingSenderId,
  appId: config.appId,
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);

// Initialize Firestore with specific databaseId if provided
export const db = config.firestoreDatabaseId && config.firestoreDatabaseId !== '(default)'
  ? getFirestore(app, config.firestoreDatabaseId)
  : getFirestore(app);

export interface SteamAccountPreset {
  steamId64: string;
  username: string;
  avatarUrl: string;
  profileUrl: string;
  countryFlag: string;
  rankElo: number;
}

export const FAMOUS_STEAM_PRESETS: SteamAccountPreset[] = [
  {
    steamId64: '76561197960287930',
    username: 'f0rest',
    avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80',
    profileUrl: 'https://steamcommunity.com/profiles/76561197960287930',
    countryFlag: '🇸🇪',
    rankElo: 3050,
  },
  {
    steamId64: '76561197960287931',
    username: 'Neo_CS',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    profileUrl: 'https://steamcommunity.com/profiles/76561197960287931',
    countryFlag: '🇵🇱',
    rankElo: 2980,
  },
  {
    steamId64: '76561197960287932',
    username: 'markeloff',
    avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    profileUrl: 'https://steamcommunity.com/profiles/76561197960287932',
    countryFlag: '🇺🇦',
    rankElo: 2920,
  },
  {
    steamId64: '76561198012345678',
    username: 'Custom_Steam_Gamer',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    profileUrl: 'https://steamcommunity.com/id/cs16_legend',
    countryFlag: '🇺🇿',
    rankElo: 2150,
  }
];

// Login via Steam OpenID credentials or Steam Preset
export async function loginWithSteam(steamAccount: {
  steamId64: string;
  username: string;
  avatarUrl?: string;
  profileUrl?: string;
  countryFlag?: string;
}): Promise<UserProfile> {
  // Sign in to Firebase Auth anonymously or with token
  const userCredential = await signInAnonymously(auth);
  const fbUid = userCredential.user.uid;

  const userRef = doc(db, 'users', fbUid);
  const docSnap = await getDoc(userRef);

  const steamAvatar = steamAccount.avatarUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80';
  const steamProfile = steamAccount.profileUrl || `https://steamcommunity.com/profiles/${steamAccount.steamId64}`;

  let profileData: UserProfile;

  if (docSnap.exists()) {
    // Update existing user with Steam info
    const existing = docSnap.data() as UserProfile;
    profileData = {
      ...CURRENT_USER,
      ...existing,
      id: fbUid,
      steamId: steamAccount.steamId64,
      username: steamAccount.username || existing.username,
      avatar: steamAvatar,
      avatarUrl: steamAvatar,
      flag: steamAccount.countryFlag || existing.flag || '🇺🇿',
    };
    await setDoc(userRef, profileData, { merge: true });
  } else {
    // Create new Steam User Profile in Firestore
    profileData = {
      ...CURRENT_USER,
      id: fbUid,
      username: steamAccount.username,
      steamId: steamAccount.steamId64,
      elo: 2150,
      avatar: steamAvatar,
      avatarUrl: steamAvatar,
      flag: steamAccount.countryFlag || '🇺🇿',
      coins: 2450,
      seasonPassLevel: 24,
    };
    await setDoc(userRef, profileData);
  }

  return profileData;
}

// Subscribe to real-time user profile updates from Firestore
export function subscribeToUserProfile(
  userId: string, 
  callback: (user: UserProfile) => void
) {
  const userRef = doc(db, 'users', userId);
  return onSnapshot(userRef, (docSnap) => {
    if (docSnap.exists()) {
      callback(docSnap.data() as UserProfile);
    }
  });
}

// Update User Coins or ELO in Firestore
export async function updateUserCoins(userId: string, newCoins: number) {
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, { coins: newCoins });
}

export async function updateUserElo(userId: string, newElo: number, matchesCount: number, winsCount: number) {
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, { 
    elo: newElo, 
    matchesPlayed: matchesCount,
    wins: winsCount 
  });
}

// Save Completed Match to Firestore
export async function saveMatchToFirestore(userId: string, match: CompletedMatch) {
  const matchRef = doc(db, 'matches', match.id);
  await setDoc(matchRef, {
    ...match,
    userId,
    createdAt: new Date().toISOString()
  });
}

// Load User Matches from Firestore
export async function fetchUserMatches(userId: string): Promise<CompletedMatch[]> {
  try {
    const q = query(
      collection(db, 'matches'),
      where('userId', '==', userId),
      limit(10)
    );
    const querySnapshot = await getDocs(q);
    const matches: CompletedMatch[] = [];
    querySnapshot.forEach((docSnap) => {
      matches.push(docSnap.data() as CompletedMatch);
    });
    return matches;
  } catch (err) {
    console.error('Error fetching matches from Firestore:', err);
    return [];
  }
}

// Sign out from Steam / Firebase
export async function logoutSteam() {
  await signOut(auth);
}
