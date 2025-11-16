'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navigation } from '@/components/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getGoals, saveTransaction } from '@/lib/storage';
import type { SavingsGoal, Transaction } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

export default function AddTransactionPage() {
  const router = useRouter();
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [isClient, setIsClient] = useState(false);
  
  // Form state
  const [selectedGoalId, setSelectedGoalId] = useState('');
  const [amount, setAmount] = useState('');
  const [contributor, setContributor] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  
  // Suggestions for contributor
  const [contributorSuggestions] = useState(['Fauzan', 'Mumtaz']);

  useEffect(() => {
    setIsClient(true);
    const allGoals = getGoals();
    setGoals(allGoals.filter(g => g.currentAmount < g.targetAmount)); // Only active goals
    
    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedGoalId || !amount || !contributor || !date) {
      alert('Mohon lengkapi semua field yang wajib diisi');
      return;
    }
    
    const transaction: Transaction = {
      id: `trans-${Date.now()}`,
      goalId: selectedGoalId,
      amount: parseFloat(amount),
      contributor,
      date: new Date(date).toISOString(),
      note: note || undefined,
      createdAt: new Date().toISOString(),
    };
    
    saveTransaction(transaction);
    
    // Show success message
    alert('✅ Transaksi berhasil disimpan!');
    
    // Redirect to goal detail
    router.push(`/goals/${selectedGoalId}`);
  };

  const selectedGoal = goals.find(g => g.id === selectedGoalId);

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

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-950 dark:to-indigo-950">
        <main className="container mx-auto px-4 py-8 max-w-2xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Tambah Transaksi</h1>
            <p className="text-gray-600 dark:text-gray-300">Catat tabungan hari ini</p>
          </div>

          {goals.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <div className="mx-auto w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Belum Ada Goal Aktif
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
                  Buat goal tabungan terlebih dahulu sebelum menambah transaksi
                </p>
                <Button onClick={() => router.push('/goals?action=new')} size="lg">
                  Buat Goal
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Form Transaksi</CardTitle>
                <CardDescription>Isi detail transaksi tabunganmu</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Goal Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="goal">Pilih Goal *</Label>
                    <select
                      id="goal"
                      value={selectedGoalId}
                      onChange={(e) => setSelectedGoalId(e.target.value)}
                      required
                      className="flex h-11 w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2 text-sm text-gray-900 dark:text-white ring-offset-white dark:ring-offset-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    >
                      <option value="">-- Pilih Goal --</option>
                      {goals.map(goal => (
                        <option key={goal.id} value={goal.id}>
                          {goal.name} ({formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Goal Info */}
                  {selectedGoal && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Progress saat ini:</span>
                        <span className="text-lg font-bold text-blue-700 dark:text-blue-400">
                          {((selectedGoal.currentAmount / selectedGoal.targetAmount) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-blue-200 dark:bg-blue-800 rounded-full h-2">
                        <div
                          className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all"
                          style={{ width: `${Math.min((selectedGoal.currentAmount / selectedGoal.targetAmount) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Amount */}
                  <div className="space-y-2">
                    <Label htmlFor="amount">Jumlah Tabungan (Rp) *</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="100000"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      required
                      min="1"
                    />
                  </div>

                  {/* Contributor */}
                  <div className="space-y-2">
                    <Label htmlFor="contributor">Siapa yang Menabung? *</Label>
                    <Input
                      id="contributor"
                      placeholder="Nama..."
                      value={contributor}
                      onChange={(e) => setContributor(e.target.value)}
                      required
                      list="contributors"
                    />
                    <datalist id="contributors">
                      {contributorSuggestions.map(name => (
                        <option key={name} value={name} />
                      ))}
                    </datalist>
                    <div className="flex gap-2 mt-2">
                      {contributorSuggestions.map(name => (
                        <button
                          key={name}
                          type="button"
                          onClick={() => setContributor(name)}
                          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                            contributor === name
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date */}
                  <div className="space-y-2">
                    <Label htmlFor="date">Tanggal *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>

                  {/* Note */}
                  <div className="space-y-2">
                    <Label htmlFor="note">Keterangan (Opsional)</Label>
                    <textarea
                      id="note"
                      placeholder="Catatan tambahan..."
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="flex w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2 text-sm text-gray-900 dark:text-white ring-offset-white dark:ring-offset-gray-950 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 min-h-[80px]"
                    />
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button type="submit" className="flex-1" size="lg">
                      <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Simpan Transaksi
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.back()}
                      size="lg"
                    >
                      Batal
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Quick Tips */}
          <Card className="mt-6 bg-gradient-to-br from-indigo-50 to-white border-indigo-200">
            <CardHeader>
              <CardTitle className="text-indigo-900 text-base flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600">•</span>
                  <span>Catat setiap kali menabung agar progress tercatat dengan baik</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600">•</span>
                  <span>Gunakan keterangan untuk mencatat sumber uang (gaji, bonus, dll)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600">•</span>
                  <span>Konsisten menabung sesuai target untuk mencapai goal lebih cepat</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </main>
      </div>
    </>
  );
}
