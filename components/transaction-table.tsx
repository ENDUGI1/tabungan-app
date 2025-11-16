'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import type { Transaction, SavingsGoal } from '@/lib/types';
import { formatCurrency, formatDateTime } from '@/lib/utils';

interface TransactionTableProps {
  transactions: Transaction[];
  goal?: SavingsGoal;
  onDelete?: (id: string) => void;
}

export function TransactionTable({ transactions, goal, onDelete }: TransactionTableProps) {
  if (transactions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Riwayat Transaksi</CardTitle>
          <CardDescription>Belum ada transaksi untuk goal ini</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <svg
              className="mx-auto h-12 w-12 text-gray-400 mb-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <p className="text-sm">Mulai menabung untuk melihat riwayat transaksi</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Hitung running total (kumulatif)
  let runningTotal = 0;
  const transactionsWithTotal = transactions.map(t => {
    runningTotal += t.amount;
    return { ...t, cumulativeAmount: runningTotal };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Riwayat Transaksi</CardTitle>
        <CardDescription>
          Total {transactions.length} transaksi
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 text-left">
                <th className="py-3 px-4 text-sm font-semibold text-gray-700">No</th>
                <th className="py-3 px-4 text-sm font-semibold text-gray-700">Tanggal</th>
                <th className="py-3 px-4 text-sm font-semibold text-gray-700">Who</th>
                <th className="py-3 px-4 text-sm font-semibold text-gray-700">Nominal</th>
                <th className="py-3 px-4 text-sm font-semibold text-gray-700">Jumlah</th>
                <th className="py-3 px-4 text-sm font-semibold text-gray-700">Keterangan</th>
                {onDelete && <th className="py-3 px-4 text-sm font-semibold text-gray-700">Aksi</th>}
              </tr>
            </thead>
            <tbody>
              {transactionsWithTotal.map((transaction, index) => (
                <tr key={transaction.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{index + 1}</td>
                  <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                    {new Intl.DateTimeFormat('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    }).format(new Date(transaction.date))}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300">
                      {transaction.contributor}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm font-semibold text-green-600 dark:text-green-400">
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className="py-3 px-4 text-sm font-bold text-gray-900 dark:text-white">
                    {formatCurrency(transaction.cumulativeAmount)}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                    {transaction.note || '-'}
                  </td>
                  {onDelete && (
                    <td className="py-3 px-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(transaction.id)}
                        className="text-gray-400 hover:text-red-600"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {transactionsWithTotal.map((transaction, index) => (
            <div key={transaction.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-sm font-bold text-blue-700 dark:text-blue-300">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{transaction.contributor}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Intl.DateTimeFormat('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      }).format(new Date(transaction.date))}
                    </p>
                  </div>
                </div>
                {onDelete && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(transaction.id)}
                    className="text-gray-400 hover:text-red-600 -mr-2"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </Button>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-3 mb-2">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Nominal</p>
                  <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                    {formatCurrency(transaction.amount)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Total</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {formatCurrency(transaction.cumulativeAmount)}
                  </p>
                </div>
              </div>
              
              {transaction.note && (
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                  {transaction.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
