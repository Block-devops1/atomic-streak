// File: types/habits.ts

export interface Habit {
  id: string;
  name: string;
  goalValue: number;
  goalUnit: string;
  symbioteTone: string;
  currentStreak: number;
  lastCompleted?: string;
}
