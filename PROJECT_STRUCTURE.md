# 🏦 Tabungan Tracker

Personal finance "Tabungan Tracker" webapp untuk menghitung dan merencanakan tabungan Anda.

## 🎯 Fitur Utama

- ✅ Input target tabungan dan frekuensi menabung (harian/mingguan/bulanan)
- ✅ Kalkulasi otomatis waktu yang dibutuhkan
- ✅ Tanggal perkiraan target tercapai
- ✅ Progress tracking per periode
- ✅ Riwayat perhitungan (disimpan di localStorage)
- ✅ Responsive mobile-first design
- ✅ UI Card-based, clean & minimal

## 📁 Struktur Proyek

```
tabungan-app/
├── app/
│   ├── globals.css          # Global styles & custom animations
│   ├── layout.tsx            # Root layout dengan metadata
│   └── page.tsx              # Main home page (client component)
├── components/
│   ├── ui/                   # Reusable UI components (ShadCN-style)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── label.tsx
│   ├── savings-form.tsx      # Form input rencana tabungan
│   ├── savings-result.tsx    # Display hasil kalkulasi
│   └── savings-history.tsx   # Riwayat dari localStorage
└── lib/
    ├── types.ts              # TypeScript interfaces & types
    ├── utils.ts              # Utility functions (format, cn helper)
    ├── calculator.ts         # Business logic untuk kalkulasi
    └── storage.ts            # localStorage wrapper (CRUD operations)
```

## 🛠️ Tech Stack

- **Next.js 16** - App Router dengan TypeScript
- **React 19** - UI library
- **Tailwind CSS 4** - Styling
- **Custom ShadCN-style components** - Reusable UI components
- **localStorage** - Data persistence (dapat diupgrade ke Supabase)

## 🚀 Cara Menjalankan

### 1. Install dependencies

```bash
npm install
```

### 2. Jalankan development server

```bash
npm run dev
```

### 3. Buka browser

Akses `http://localhost:3000`

## 💡 Cara Menggunakan

1. **Input Target**: Masukkan jumlah target tabungan (contoh: 10.000.000)
2. **Input Jumlah Tabungan**: Masukkan berapa banyak yang bisa disisihkan per periode
3. **Pilih Frekuensi**: Pilih harian, mingguan, atau bulanan
4. **Klik Hitung**: Aplikasi akan menghitung:
   - Berapa lama waktu yang dibutuhkan
   - Kapan target akan tercapai
   - Breakdown per hari/minggu/bulan
   - Progress per periode dalam persentase

## 📝 Arsitektur & Design Decisions

### Why this structure?

1. **Separation of Concerns**
   - UI components terpisah dari business logic
   - Pure functions di `/lib/` mudah di-test
   - Storage logic terisolasi

2. **Type Safety**
   - Semua types centralized di `lib/types.ts`
   - Tidak ada `any` type
   - Full TypeScript support

3. **Scalability**
   - Mudah menambah fitur baru
   - Mudah migrasi dari localStorage ke Supabase
   - Component reusability tinggi

4. **Clean Code**
   - Proper naming conventions
   - Comments hanya di tempat yang perlu
   - No inline logic di components

### Key Files Explanation

- **`lib/calculator.ts`**: Pure functions untuk kalkulasi. Tidak ada side effects.
- **`lib/storage.ts`**: Wrapper untuk localStorage dengan error handling.
- **`lib/utils.ts`**: Helper functions untuk formatting dan class merging.
- **`components/savings-form.tsx`**: Form dengan validation built-in.
- **`components/savings-result.tsx`**: Display hasil dalam card-based UI.
- **`components/savings-history.tsx`**: CRUD operations untuk history.

## 🎨 UI/UX Features

- **Mobile-first responsive design**
- **Gradient backgrounds** untuk visual appeal
- **Smooth animations** saat hasil muncul
- **Visual progress bars** untuk tracking
- **Card-based layout** untuk readability
- **Color-coded sections** untuk hierarchy
- **Empty states** dengan helpful messages
- **Delete confirmations** untuk data safety

## 🔄 Next Steps / Possible Enhancements

1. **Database Integration**
   - Migrasi dari localStorage ke Supabase
   - Multi-device sync
   - User authentication

2. **Advanced Features**
   - Export data ke PDF/Excel
   - Grafik/chart untuk visualisasi
   - Multiple savings goals
   - Reminder notifications

3. **Analytics**
   - Track actual vs planned savings
   - Achievement badges
   - Monthly reports

4. **Optimization**
   - Server-side rendering untuk SEO
   - PWA support untuk offline access
   - Performance optimizations

## 📦 Dependencies

```json
{
  "dependencies": {
    "next": "16.0.3",
    "react": "19.2.0",
    "react-dom": "19.2.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.0.3",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```

## 📄 License

Personal project for educational purposes.

---

**Dibuat dengan ❤️ untuk membantu merencanakan keuangan Anda**
