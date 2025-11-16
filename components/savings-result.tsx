'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import type { SavingsCalculation } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { getTimePeriodDescription } from '@/lib/calculator';

interface SavingsResultProps {
  calculation: SavingsCalculation;
}

export function SavingsResult({ calculation }: SavingsResultProps) {
  const frequencyLabel = {
    daily: 'Harian',
    weekly: 'Mingguan',
    monthly: 'Bulanan',
  }[calculation.frequency];

  const progressPercentage = Math.min(
    (calculation.savingsAmount / calculation.targetAmount) * 100,
    100
  );

  return (
    <div className="space-y-4">
      {/* Main Result Card */}
      <Card className="border-2 border-blue-600 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950 dark:to-gray-900">
        <CardHeader>
          <CardTitle className="text-blue-900 dark:text-blue-300">Hasil Perhitungan</CardTitle>
          <CardDescription>Rencana tabungan berdasarkan input Anda</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Completion Date - Primary Info */}
          <div className="rounded-lg bg-white dark:bg-gray-800 p-5 shadow-sm border border-blue-100 dark:border-blue-900">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              Target Tercapai Pada
            </p>
            <p className="text-3xl font-bold text-blue-700 dark:text-blue-400">
              {formatDate(calculation.completionDate)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Dalam waktu <span className="font-semibold text-gray-900 dark:text-white">{getTimePeriodDescription(calculation.daysNeeded)}</span>
            </p>
          </div>

          {/* Target and Progress */}
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Target:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {formatCurrency(calculation.targetAmount)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Tabungan per {frequencyLabel}:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {formatCurrency(calculation.savingsAmount)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Jumlah Periode:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {calculation.periodsNeeded} kali
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Breakdown Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-gray-600 dark:text-gray-400">Per Hari</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatCurrency(calculation.dailyRate)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">rata-rata harian</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-gray-600 dark:text-gray-400">Per Minggu</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatCurrency(calculation.weeklyRate)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">rata-rata mingguan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-gray-600 dark:text-gray-400">Per Bulan</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatCurrency(calculation.monthlyRate)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">rata-rata bulanan</p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Visualization */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Progress Setiap Periode</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600 dark:text-gray-400">Progress per periode</span>
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                {progressPercentage.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Setiap kali menabung, Anda akan lebih dekat {progressPercentage.toFixed(1)}% menuju target
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
