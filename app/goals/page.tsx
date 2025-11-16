'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Navigation } from '@/components/navigation';
import { GoalCard } from '@/components/goal-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getGoals, saveGoal, deleteGoal } from '@/lib/storage';
import type { SavingsGoal, GoalCategory } from '@/lib/types';

export default function GoalsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [showForm, setShowForm] = useState(false);
  
  // Form state
  const [name, setName] = useState('');
  const [category, setCategory] = useState<GoalCategory>('lainnya');
  const [targetAmount, setTargetAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    setIsClient(true);
    loadGoals();
    
    // Check if need to show form
    if (searchParams.get('action') === 'new') {
      setShowForm(true);
    }
  }, [searchParams]);

  const loadGoals = () => {
    const allGoals = getGoals();
    setGoals(allGoals);
  };

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newGoal: SavingsGoal = {
      id: `goal-${Date.now()}`,
      name,
      category,
      targetAmount: parseFloat(targetAmount),
      currentAmount: 0,
      deadline: deadline || undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      description: description || undefined,
    };
    
    saveGoal(newGoal);
    loadGoals();
    
    // Reset form
    setName('');
    setCategory('lainnya');
    setTargetAmount('');
    setDeadline('');
    setDescription('');
    setShowForm(false);
    
    // Clear URL param
    router.push('/goals');
  };

  const handleDeleteGoal = (id: string) => {
    if (window.confirm('Yakin ingin menghapus goal ini? Semua transaksi yang terkait juga akan terhapus.')) {
      deleteGoal(id);
      loadGoals();
    }
  };

  const categories: { value: GoalCategory; label: string; emoji: string }[] = [
    { value: 'kuliah', label: 'Kuliah', emoji: '🎓' },
    { value: 'nikah', label: 'Nikah', emoji: '💍' },
    { value: 'rumah', label: 'Rumah', emoji: '🏠' },
    { value: 'kendaraan', label: 'Kendaraan', emoji: '🚗' },
    { value: 'liburan', label: 'Liburan', emoji: '✈️' },
    { value: 'darurat', label: 'Darurat', emoji: '🚨' },
    { value: 'lainnya', label: 'Lainnya', emoji: '💰' },
  ];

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
        <main className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Goals Tabungan</h1>
              <p className="text-gray-600 dark:text-gray-300">Kelola semua target tabunganmu</p>
            </div>
            <Button onClick={() => setShowForm(!showForm)} size="lg">
              {showForm ? (
                <>
                  <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Batal
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Buat Goal Baru
                </>
              )}
            </Button>
          </div>

          {/* Create Goal Form */}
          {showForm && (
            <Card className="mb-8 border-2 border-blue-200">
              <CardHeader>
                <CardTitle>Buat Goal Baru</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateGoal} className="space-y-5">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Goal *</Label>
                    <Input
                      id="name"
                      placeholder="Contoh: Tabungan Nikah"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-2">
                    <Label>Kategori *</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {categories.map(cat => (
                        <button
                          key={cat.value}
                          type="button"
                          onClick={() => setCategory(cat.value)}
                          className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                            category === cat.value
                              ? 'border-blue-600 bg-blue-50 text-blue-700'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-xl">{cat.emoji}</span>
                          <span className="text-sm font-medium">{cat.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Target Amount */}
                  <div className="space-y-2">
                    <Label htmlFor="target">Target Tabungan (Rp) *</Label>
                    <Input
                      id="target"
                      type="number"
                      placeholder="10000000"
                      value={targetAmount}
                      onChange={(e) => setTargetAmount(e.target.value)}
                      required
                      min="1"
                    />
                  </div>

                  {/* Deadline */}
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Target Tanggal (Opsional)</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Deskripsi (Opsional)</Label>
                    <textarea
                      id="description"
                      placeholder="Catatan tentang goal ini..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="flex w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2 text-sm text-gray-900 dark:text-white ring-offset-white dark:ring-offset-gray-950 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 min-h-[100px]"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="flex-1" size="lg">
                      Buat Goal
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowForm(false)}
                      size="lg"
                    >
                      Batal
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Goals Grid */}
          {goals.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {goals.map(goal => (
                <GoalCard key={goal.id} goal={goal} onDelete={handleDeleteGoal} />
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <div className="mx-auto w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Belum Ada Goal
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
                  Buat goal tabungan pertamamu seperti Tabungan Kuliah, Nikah, atau Rumah
                </p>
                <Button onClick={() => setShowForm(true)} size="lg">
                  <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Buat Goal Pertama
                </Button>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </>
  );
}
