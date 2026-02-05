
export enum ExerciseType {
  WATER = 'WATER',
  LAND = 'LAND'
}

export interface TrainingLog {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  groupName: string; // Added group support
  distance: number; // in km
  type: ExerciseType;
  timestamp: number;
  photoUrl?: string;
  comment?: string;
}

export interface UserStats {
  userId: string;
  userName: string;
  userAvatar: string;
  totalDistance: number;
  waterDistance: number;
  landDistance: number;
  lastActive: number;
}

export type RankPeriod = 'WEEK' | 'MONTH' | 'YEAR';
export type ViewType = 'DASHBOARD' | 'LOG' | 'RANKING' | 'COACH' | 'SETTINGS';
