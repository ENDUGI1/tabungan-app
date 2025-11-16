'use client';

import { useState } from 'react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import type { SavingFrequency } from '@/lib/types';

interface SavingsFormProps {
  onCalculate: (targetAmount: number, savingsAmount: number, frequency: SavingFrequency) => void;
}

export function SavingsForm({ onCalculate }: SavingsFormProps) {
  const [targetAmount, setTargetAmount] = useState('');
  const [savingsAmount, setSavingsAmount] = useState('');
  const [frequency, setFrequency] = useState<SavingFrequency>('monthly');
  const [errors, setErrors] = useState<{ target?: string; savings?: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { target?: string; savings?: string } = {};
    
    const target = parseFloat(targetAmount);
    const savings = parseFloat(savingsAmount);
    
    if (!targetAmount || isNaN(target) || target <= 0) {
      newErrors.target = 'Target harus lebih dari 0';
    }
    
    if (!savingsAmount || isNaN(savings) || savings <= 0) {
      newErrors.savings = 'Jumlah tabungan harus lebih dari 0';
    }
    
    if (target && savings && savings > target) {
      newErrors.savings = 'Tabungan tidak boleh lebih besar dari target';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onCalculate(parseFloat(targetAmount), parseFloat(savingsAmount), frequency);
    }
  };

  const formatNumber = (value: string): string => {
    // Remove non-numeric characters except decimal point
    const cleaned = value.replace(/[^\d.]/g, '');
    // Prevent multiple decimal points
    const parts = cleaned.split('.');
    if (parts.length > 2) {
      return parts[0] + '.' + parts.slice(1).join('');
    }
    return cleaned;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Rencana Tabungan</CardTitle>
        <CardDescription>
          Masukkan target tabungan dan jumlah yang bisa kamu sisihkan
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Target Amount */}
          <div className="space-y-2">
            <Label htmlFor="target-amount">Target Tabungan (Rp)</Label>
            <Input
              id="target-amount"
              type="text"
              placeholder="1.000.000"
              value={targetAmount}
              onChange={(e) => {
                setTargetAmount(formatNumber(e.target.value));
                setErrors({ ...errors, target: undefined });
              }}
              className={errors.target ? 'border-red-500 dark:border-red-400' : ''}
            />
            {errors.target && (
              <p className="text-sm text-red-500 dark:text-red-400">{errors.target}</p>
            )}
          </div>

          {/* Savings Amount */}
          <div className="space-y-2">
            <Label htmlFor="savings-amount">Jumlah Tabungan per Periode (Rp)</Label>
            <Input
              id="savings-amount"
              type="text"
              placeholder="100.000"
              value={savingsAmount}
              onChange={(e) => {
                setSavingsAmount(formatNumber(e.target.value));
                setErrors({ ...errors, savings: undefined });
              }}
              className={errors.savings ? 'border-red-500 dark:border-red-400' : ''}
            />
            {errors.savings && (
              <p className="text-sm text-red-500 dark:text-red-400">{errors.savings}</p>
            )}
          </div>

          {/* Frequency */}
          <div className="space-y-2">
            <Label htmlFor="frequency">Frekuensi Menabung</Label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setFrequency('daily')}
                className={`rounded-lg border-2 py-3 px-4 text-sm font-medium transition-all ${
                  frequency === 'daily'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 text-gray-900 dark:text-gray-100'
                }`}
              >
                Harian
              </button>
              <button
                type="button"
                onClick={() => setFrequency('weekly')}
                className={`rounded-lg border-2 py-3 px-4 text-sm font-medium transition-all ${
                  frequency === 'weekly'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 text-gray-900 dark:text-gray-100'
                }`}
              >
                Mingguan
              </button>
              <button
                type="button"
                onClick={() => setFrequency('monthly')}
                className={`rounded-lg border-2 py-3 px-4 text-sm font-medium transition-all ${
                  frequency === 'monthly'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 text-gray-900 dark:text-gray-100'
                }`}
              >
                Bulanan
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg">
            Hitung Rencana Tabungan
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
