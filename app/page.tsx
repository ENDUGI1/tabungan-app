'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { SavingsForm } from '@/components/savings-form';
import { SavingsResult } from '@/components/savings-result';
import { SavingsHistory } from '@/components/savings-history';
import { Navigation } from '@/components/navigation';
import { calculateSavingsPlan } from '@/lib/calculator';
import { saveSavingsHistory } from '@/lib/storage';
import type { SavingFrequency, SavingsCalculation, SavingsHistory as SavingsHistoryType } from '@/lib/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  const router = useRouter();
  const [calculation, setCalculation] = useState<SavingsCalculation | null>(null);
  const [historyKey, setHistoryKey] = useState(0);
  const [showRedirect, setShowRedirect] = useState(false);

  useEffect(() => {
    // Show redirect prompt after 2 seconds
    const timer = setTimeout(() => {
      setShowRedirect(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleCalculate = (targetAmount: number, savingsAmount: number, frequency: SavingFrequency) => {
    const result = calculateSavingsPlan(targetAmount, savingsAmount, frequency);
    setCalculation(result);

    // Save to history
    const historyItem: SavingsHistoryType = {
      plan: {
        id: `plan-${Date.now()}`,
        targetAmount,
        savingsAmount,
        frequency,
        createdAt: new Date().toISOString(),
      },
      calculation: result,
    };
    saveSavingsHistory(historyItem);
    
    // Force history component to reload
    setHistoryKey(prev => prev + 1);

    // Scroll to results
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-950 dark:to-indigo-950">
      {/* Navigation */}
      <Navigation />

      {/* Redirect Prompt */}
      {showRedirect && (
        <div className="container mx-auto px-4 py-3 sm:px-6 lg:px-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-blue-900 dark:text-blue-100">
                Ingin melacak tabungan dengan fitur yang lebih lengkap?
              </p>
            </div>
            <Link href="/dashboard">
              <Button size="sm">
                Ke Dashboard
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 dark:text-gray-100">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-3 py-4">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
              Kalkulator Rencana Tabungan
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Hitung berapa lama waktu yang dibutuhkan untuk mencapai target tabunganmu
            </p>
          </div>

          {/* Form Section */}
          <SavingsForm onCalculate={handleCalculate} />

          {/* Results Section */}
          {calculation && (
            <div id="results" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <SavingsResult calculation={calculation} />
            </div>
          )}

          {/* History Section */}
          <div className="pt-4">
            <SavingsHistory key={historyKey} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 mt-16">
        <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} Tabungan Tracker. Dibuat untuk membantu merencanakan keuangan Anda.
          </p>
        </div>
      </footer>
    </div>
  );
}
