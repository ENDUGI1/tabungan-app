import type { SavingFrequency, SavingsCalculation } from './types';

/**
 * Calculate savings plan details based on target amount, savings per period, and frequency
 * 
 * @param targetAmount - The target amount to save
 * @param savingsAmount - Amount saved per period
 * @param frequency - How often the savings occur (daily/weekly/monthly)
 * @returns Complete calculation including time needed and completion date
 */
export function calculateSavingsPlan(
  targetAmount: number,
  savingsAmount: number,
  frequency: SavingFrequency
): SavingsCalculation {
  // Calculate periods needed (rounded up)
  const periodsNeeded = Math.ceil(targetAmount / savingsAmount);
  
  // Convert frequency to days
  const daysPerPeriod = {
    daily: 1,
    weekly: 7,
    monthly: 30, // Using 30 days as average month
  }[frequency];
  
  const daysNeeded = periodsNeeded * daysPerPeriod;
  
  // Calculate completion date
  const completionDate = new Date();
  completionDate.setDate(completionDate.getDate() + daysNeeded);
  
  // Calculate equivalent rates for different frequencies
  const dailyRate = frequency === 'daily' 
    ? savingsAmount 
    : frequency === 'weekly' 
    ? savingsAmount / 7 
    : savingsAmount / 30;
  
  const weeklyRate = frequency === 'weekly' 
    ? savingsAmount 
    : frequency === 'daily' 
    ? savingsAmount * 7 
    : savingsAmount / 4.3; // Average weeks in a month
  
  const monthlyRate = frequency === 'monthly' 
    ? savingsAmount 
    : frequency === 'daily' 
    ? savingsAmount * 30 
    : savingsAmount * 4.3;
  
  return {
    targetAmount,
    savingsAmount,
    frequency,
    periodsNeeded,
    daysNeeded,
    completionDate,
    dailyRate,
    weeklyRate,
    monthlyRate,
  };
}

/**
 * Get a human-readable description of the time period
 */
export function getTimePeriodDescription(days: number): string {
  if (days < 7) {
    return `${days} hari`;
  } else if (days < 30) {
    const weeks = Math.floor(days / 7);
    const remainingDays = days % 7;
    return remainingDays > 0 
      ? `${weeks} minggu ${remainingDays} hari` 
      : `${weeks} minggu`;
  } else if (days < 365) {
    const months = Math.floor(days / 30);
    const remainingDays = days % 30;
    return remainingDays > 0 
      ? `${months} bulan ${remainingDays} hari` 
      : `${months} bulan`;
  } else {
    const years = Math.floor(days / 365);
    const remainingMonths = Math.floor((days % 365) / 30);
    return remainingMonths > 0 
      ? `${years} tahun ${remainingMonths} bulan` 
      : `${years} tahun`;
  }
}
