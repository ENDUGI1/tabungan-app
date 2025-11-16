import type { SavingsHistory, SavingsGoal, Transaction, DashboardSummary, GoalWithTransactions } from './types';

const STORAGE_KEY = 'tabungan-history';
const GOALS_KEY = 'tabungan-goals';
const TRANSACTIONS_KEY = 'tabungan-transactions';

/**
 * Storage utility for managing savings history in localStorage
 * Provides type-safe CRUD operations with error handling
 */

// ============================================
// OLD FUNCTIONS - Savings History (Legacy)
// ============================================

/**
 * Save a new savings plan to history
 */
export function saveSavingsHistory(history: SavingsHistory): void {
  try {
    const existing = getSavingsHistory();
    const updated = [history, ...existing];
    
    // Keep only last 20 entries to prevent localStorage overflow
    const trimmed = updated.slice(0, 20);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error('Failed to save savings history:', error);
  }
}

/**
 * Get all savings history from localStorage
 */
export function getSavingsHistory(): SavingsHistory[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    
    const parsed = JSON.parse(data);
    
    // Convert date strings back to Date objects
    return parsed.map((item: SavingsHistory) => ({
      ...item,
      calculation: {
        ...item.calculation,
        completionDate: new Date(item.calculation.completionDate),
      },
    }));
  } catch (error) {
    console.error('Failed to load savings history:', error);
    return [];
  }
}

/**
 * Delete a specific savings plan from history
 */
export function deleteSavingsHistory(id: string): void {
  try {
    const existing = getSavingsHistory();
    const filtered = existing.filter(item => item.plan.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete savings history:', error);
  }
}

/**
 * Clear all savings history
 */
export function clearSavingsHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear savings history:', error);
  }
}

// ============================================
// NEW FUNCTIONS - Goals Management
// ============================================

/**
 * Simpan atau update goal
 */
export function saveGoal(goal: SavingsGoal): void {
  try {
    const goals = getGoals();
    const existingIndex = goals.findIndex(g => g.id === goal.id);
    
    if (existingIndex >= 0) {
      // Update existing goal
      goals[existingIndex] = { ...goal, updatedAt: new Date().toISOString() };
    } else {
      // Add new goal
      goals.push(goal);
    }
    
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  } catch (error) {
    console.error('Failed to save goal:', error);
  }
}

/**
 * Ambil semua goals
 */
export function getGoals(): SavingsGoal[] {
  try {
    const data = localStorage.getItem(GOALS_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to load goals:', error);
    return [];
  }
}

/**
 * Ambil goal by ID
 */
export function getGoalById(id: string): SavingsGoal | null {
  try {
    const goals = getGoals();
    return goals.find(g => g.id === id) || null;
  } catch (error) {
    console.error('Failed to load goal:', error);
    return null;
  }
}

/**
 * Delete goal
 */
export function deleteGoal(id: string): void {
  try {
    const goals = getGoals();
    const filtered = goals.filter(g => g.id !== id);
    localStorage.setItem(GOALS_KEY, JSON.stringify(filtered));
    
    // Delete semua transaksi yang terkait
    const transactions = getTransactions();
    const filteredTransactions = transactions.filter(t => t.goalId !== id);
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(filteredTransactions));
  } catch (error) {
    console.error('Failed to delete goal:', error);
  }
}

// ============================================
// NEW FUNCTIONS - Transactions Management
// ============================================

/**
 * Simpan transaksi baru
 */
export function saveTransaction(transaction: Transaction): void {
  try {
    const transactions = getTransactions();
    transactions.unshift(transaction); // Add to beginning
    
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
    
    // Update currentAmount di goal
    const goal = getGoalById(transaction.goalId);
    if (goal) {
      goal.currentAmount += transaction.amount;
      saveGoal(goal);
    }
  } catch (error) {
    console.error('Failed to save transaction:', error);
  }
}

/**
 * Ambil semua transaksi
 */
export function getTransactions(): Transaction[] {
  try {
    const data = localStorage.getItem(TRANSACTIONS_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to load transactions:', error);
    return [];
  }
}

/**
 * Ambil transaksi by goal ID
 */
export function getTransactionsByGoalId(goalId: string): Transaction[] {
  try {
    const transactions = getTransactions();
    return transactions
      .filter(t => t.goalId === goalId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error('Failed to load transactions:', error);
    return [];
  }
}

/**
 * Delete transaksi
 */
export function deleteTransaction(id: string): void {
  try {
    const transactions = getTransactions();
    const transaction = transactions.find(t => t.id === id);
    
    if (transaction) {
      // Update currentAmount di goal
      const goal = getGoalById(transaction.goalId);
      if (goal) {
        goal.currentAmount -= transaction.amount;
        saveGoal(goal);
      }
      
      // Delete transaksi
      const filtered = transactions.filter(t => t.id !== id);
      localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(filtered));
    }
  } catch (error) {
    console.error('Failed to delete transaction:', error);
  }
}

// ============================================
// DASHBOARD & SUMMARY FUNCTIONS
// ============================================

/**
 * Ambil summary untuk dashboard
 */
export function getDashboardSummary(): DashboardSummary {
  try {
    const goals = getGoals();
    const transactions = getTransactions();
    
    const totalGoals = goals.length;
    const completedGoals = goals.filter(g => g.currentAmount >= g.targetAmount).length;
    const activeGoals = totalGoals - completedGoals;
    
    const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
    const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
    const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;
    
    const recentTransactions = transactions
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 10);
    
    return {
      totalGoals,
      activeGoals,
      completedGoals,
      totalSaved,
      totalTarget,
      overallProgress,
      recentTransactions,
    };
  } catch (error) {
    console.error('Failed to load dashboard summary:', error);
    return {
      totalGoals: 0,
      activeGoals: 0,
      completedGoals: 0,
      totalSaved: 0,
      totalTarget: 0,
      overallProgress: 0,
      recentTransactions: [],
    };
  }
}

/**
 * Ambil goal dengan semua transaksinya
 */
export function getGoalWithTransactions(goalId: string): GoalWithTransactions | null {
  try {
    const goal = getGoalById(goalId);
    if (!goal) return null;
    
    const transactions = getTransactionsByGoalId(goalId);
    const totalTransactions = transactions.length;
    const progressPercentage = goal.targetAmount > 0 
      ? (goal.currentAmount / goal.targetAmount) * 100 
      : 0;
    const remainingAmount = Math.max(0, goal.targetAmount - goal.currentAmount);
    
    return {
      goal,
      transactions,
      totalTransactions,
      progressPercentage,
      remainingAmount,
    };
  } catch (error) {
    console.error('Failed to load goal with transactions:', error);
    return null;
  }
}
