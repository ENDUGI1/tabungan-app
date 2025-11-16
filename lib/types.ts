/**
 * Core types for the Tabungan Tracker application
 */

export type SavingFrequency = 'daily' | 'weekly' | 'monthly';

export interface SavingsPlan {
  id: string;
  targetAmount: number;
  savingsAmount: number;
  frequency: SavingFrequency;
  createdAt: string;
}

export interface SavingsCalculation {
  targetAmount: number;
  savingsAmount: number;
  frequency: SavingFrequency;
  periodsNeeded: number;
  daysNeeded: number;
  completionDate: Date;
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
}

export interface SavingsHistory {
  plan: SavingsPlan;
  calculation: SavingsCalculation;
}

// ============================================
// NEW TYPES - Multiple Goals & Transactions
// ============================================

/**
 * Kategori goal tabungan
 */
export type GoalCategory = 'kuliah' | 'nikah' | 'rumah' | 'kendaraan' | 'liburan' | 'darurat' | 'lainnya';

/**
 * Goal tabungan dengan target dan tracking
 */
export interface SavingsGoal {
  id: string;
  name: string;
  category: GoalCategory;
  targetAmount: number;
  currentAmount: number;
  deadline?: string; // ISO date string
  createdAt: string;
  updatedAt: string;
  description?: string;
  icon?: string; // emoji atau icon name
  color?: string; // hex color untuk UI
}

/**
 * Transaksi tabungan harian
 */
export interface Transaction {
  id: string;
  goalId: string;
  amount: number;
  contributor: string; // nama orang yang nabung (Fauzan, Mumtaz, dll)
  date: string; // ISO date string
  note?: string;
  createdAt: string;
}

/**
 * Summary untuk dashboard
 */
export interface DashboardSummary {
  totalGoals: number;
  activeGoals: number;
  completedGoals: number;
  totalSaved: number;
  totalTarget: number;
  overallProgress: number; // percentage
  recentTransactions: Transaction[];
}

/**
 * Goal dengan transaksi untuk detail page
 */
export interface GoalWithTransactions {
  goal: SavingsGoal;
  transactions: Transaction[];
  totalTransactions: number;
  progressPercentage: number;
  remainingAmount: number;
}
