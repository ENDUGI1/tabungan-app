'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import type { SavingsGoal } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

interface GoalCardProps {
  goal: SavingsGoal;
  onDelete?: (id: string) => void;
}

const categoryEmojis: Record<string, string> = {
  kuliah: '🎓',
  nikah: '💍',
  rumah: '🏠',
  kendaraan: '🚗',
  liburan: '✈️',
  darurat: '🚨',
  lainnya: '💰',
};

const categoryColors: Record<string, string> = {
  kuliah: 'from-blue-500 to-blue-600',
  nikah: 'from-pink-500 to-pink-600',
  rumah: 'from-green-500 to-green-600',
  kendaraan: 'from-purple-500 to-purple-600',
  liburan: 'from-orange-500 to-orange-600',
  darurat: 'from-red-500 to-red-600',
  lainnya: 'from-gray-500 to-gray-600',
};

export function GoalCard({ goal, onDelete }: GoalCardProps) {
  const progressPercentage = goal.targetAmount > 0 
    ? Math.min((goal.currentAmount / goal.targetAmount) * 100, 100)
    : 0;
  
  const isCompleted = goal.currentAmount >= goal.targetAmount;
  const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);
  
  const emoji = categoryEmojis[goal.category] || '💰';
  const gradientColor = categoryColors[goal.category] || categoryColors.lainnya;

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${gradientColor} flex items-center justify-center text-2xl`}>
              {emoji}
            </div>
            <div>
              <CardTitle className="text-lg">{goal.name}</CardTitle>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{goal.category}</p>
            </div>
          </div>
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(goal.id)}
              className="text-gray-400 hover:text-red-600 -mr-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </Button>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Progress</span>
            <span className={`font-semibold ${isCompleted ? 'text-green-600 dark:text-green-400' : 'text-blue-600 dark:text-blue-400'}`}>
              {progressPercentage.toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              className={`h-3 rounded-full transition-all duration-500 ${
                isCompleted 
                  ? 'bg-gradient-to-r from-green-500 to-green-600' 
                  : `bg-gradient-to-r ${gradientColor}`
              }`}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Amounts */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Terkumpul</p>
            <p className="text-sm font-bold text-blue-900 dark:text-blue-300">
              {formatCurrency(goal.currentAmount)}
            </p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Target</p>
            <p className="text-sm font-bold text-gray-900 dark:text-white">
              {formatCurrency(goal.targetAmount)}
            </p>
          </div>
        </div>

        {/* Status */}
        {isCompleted ? (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium text-green-700 dark:text-green-300">Target Tercapai! 🎉</span>
          </div>
        ) : (
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <span>Kurang </span>
            <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(remaining)}</span>
            <span> lagi</span>
          </div>
        )}

        {/* Action Button */}
        <Link href={`/goals/${goal.id}`}>
          <Button className="w-full" variant="outline">
            Lihat Detail & Transaksi
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
