'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navigation } from '@/components/navigation';
import { TransactionTable } from '@/components/transaction-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { getGoalWithTransactions, deleteTransaction } from '@/lib/storage';
import { formatCurrency, formatDate } from '@/lib/utils';
import type { GoalWithTransactions } from '@/lib/types';

export default function GoalDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [data, setData] = useState<GoalWithTransactions | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    loadData();
  }, [params.id]);

  const loadData = () => {
    const result = getGoalWithTransactions(params.id as string);
    setData(result);
  };

  const handleDeleteTransaction = (transactionId: string) => {
    if (window.confirm('Yakin ingin menghapus transaksi ini?')) {
      deleteTransaction(transactionId);
      loadData();
    }
  };

  if (!isClient) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
          <main className="container mx-auto px-4 py-8">
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            </div>
          </main>
        </div>
      </>
    );
  }

  if (!data) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-950 dark:to-indigo-950">
          <main className="container mx-auto px-4 py-8">
            <Card className="text-center py-12">
              <CardContent>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Goal Tidak Ditemukan</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">Goal yang kamu cari tidak ada</p>
                <Button onClick={() => router.push('/goals')}>Kembali ke Goals</Button>
              </CardContent>
            </Card>
          </main>
        </div>
      </>
    );
  }

  const { goal, transactions, progressPercentage, remainingAmount } = data;
  const isCompleted = progressPercentage >= 100;

  const categoryEmojis: Record<string, string> = {
    kuliah: '🎓',
    nikah: '💍',
    rumah: '🏠',
    kendaraan: '🚗',
    liburan: '✈️',
    darurat: '🚨',
    lainnya: '💰',
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-950 dark:to-indigo-950">
        <main className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Back Button */}
          <div className="mb-6">
            <Button variant="ghost" onClick={() => router.back()}>
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Kembali
            </Button>
          </div>

          {/* Goal Header */}
          <Card className="mb-8 border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950 dark:to-gray-900">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-3xl">
                    {categoryEmojis[goal.category] || '💰'}
                  </div>
                  <div>
                    <CardTitle className="text-2xl mb-1">{goal.name}</CardTitle>
                    <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{goal.category}</p>
                    {goal.description && (
                      <p className="text-sm text-gray-600 mt-1">{goal.description}</p>
                    )}
                  </div>
                </div>
                <Link href="/add-transaction">
                  <Button size="lg">
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Tambah Transaksi
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Progress */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Progress</span>
                  <span className={`text-3xl font-bold ${isCompleted ? 'text-green-600 dark:text-green-400' : 'text-blue-600 dark:text-blue-400'}`}>
                    {progressPercentage.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div
                    className={`h-4 rounded-full transition-all duration-500 ${
                      isCompleted 
                        ? 'bg-gradient-to-r from-green-500 to-green-600' 
                        : 'bg-gradient-to-r from-blue-500 to-blue-600'
                    }`}
                    style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                  />
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Terkumpul</p>
                  <p className="text-lg font-bold text-blue-900 dark:text-blue-400">
                    {formatCurrency(goal.currentAmount)}
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Target</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatCurrency(goal.targetAmount)}
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Kurang</p>
                  <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                    {formatCurrency(remainingAmount)}
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Transaksi</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {transactions.length}
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              {isCompleted ? (
                <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-lg p-4 flex items-center gap-3">
                  <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-green-700">Target Tercapai! 🎉</p>
                    <p className="text-sm text-green-600">Selamat! Kamu berhasil mencapai target tabungan</p>
                  </div>
                </div>
              ) : goal.deadline && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm text-gray-700">
                      Target deadline: <span className="font-semibold">{formatDate(new Date(goal.deadline))}</span>
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Transaction Table */}
          <TransactionTable
            transactions={transactions}
            goal={goal}
            onDelete={handleDeleteTransaction}
          />
        </main>
      </div>
    </>
  );
}
