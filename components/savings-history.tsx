'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { getSavingsHistory, deleteSavingsHistory, clearSavingsHistory } from '@/lib/storage';
import { formatCurrency, formatDateTime } from '@/lib/utils';
import type { SavingsHistory } from '@/lib/types';

export function SavingsHistory() {
  const [history, setHistory] = useState<SavingsHistory[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    loadHistory();
  }, []);

  const loadHistory = () => {
    const savedHistory = getSavingsHistory();
    setHistory(savedHistory);
  };

  const handleDelete = (id: string) => {
    deleteSavingsHistory(id);
    loadHistory();
  };

  const handleClearAll = () => {
    if (window.confirm('Yakin ingin menghapus semua riwayat?')) {
      clearSavingsHistory();
      loadHistory();
    }
  };

  // Prevent hydration mismatch by not rendering until client-side
  if (!isClient) {
    return null;
  }

  if (history.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Riwayat Perhitungan</CardTitle>
          <CardDescription>Riwayat rencana tabungan Anda</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <svg
              className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500 mb-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <p className="text-sm">Belum ada riwayat perhitungan</p>
            <p className="text-xs text-gray-400 mt-1">
              Mulai buat rencana tabungan untuk melihat riwayat
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Riwayat Perhitungan</CardTitle>
            <CardDescription>
              {history.length} rencana tabungan tersimpan
            </CardDescription>
          </div>
          {history.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              Hapus Semua
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {history.map((item) => {
            const frequencyLabel = {
              daily: 'Harian',
              weekly: 'Mingguan',
              monthly: 'Bulanan',
            }[item.plan.frequency];

            return (
              <div
                key={item.plan.id}
                className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:border-gray-300 dark:hover:border-gray-600 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Target {formatCurrency(item.plan.targetAmount)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {formatCurrency(item.plan.savingsAmount)} per {frequencyLabel}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(item.plan.id)}
                    className="text-gray-400 hover:text-red-600 -mr-2"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-xs">Waktu Dibutuhkan</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {item.calculation.periodsNeeded} {frequencyLabel.toLowerCase()}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-xs">Target Tercapai</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {new Intl.DateTimeFormat('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      }).format(item.calculation.completionDate)}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    Dibuat: {formatDateTime(new Date(item.plan.createdAt))}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
