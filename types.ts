export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  accountNumber: string;
  investorPassword: string;
  tradingPlatform: string;
  paid: boolean;
  isAdmin?: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  gain: number;
}