import { useState } from 'react';
import { PageHeader } from '../ui/Bits';
import { integrations as initialInt } from '../data/mockData';
import clsx from 'clsx';

const categories = ['همه', 'درگاه پرداخت', 'حسابداری', 'ارتباطات', 'مالی'];

export default function Integrations() {
  const [items, setItems] = useState(initialInt);
  const [cat, setCat] = useState('همه');

  const toggle = (id) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, connected: !i.connected } : i)));
  const filtered = items.filter((i) => cat === 'همه' || i.category === cat);

  return (
    <div>
      <PageHeader title="یکپارچه‌سازی‌ها" subtitle="اتصال به درگاه‌های پرداخت، نرم‌افزارهای حسابداری و پلتفرم‌های پیام‌رسان" />

      <div className="mb-4 flex flex-wrap gap-1.5">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={clsx('rounded-lg px-3 py-1.5 text-xs font-medium transition', cat === c ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300')}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((i) => (
          <div key={i.id} className="card p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-2xl dark:bg-slate-800">{i.logo}</div>
                <div>
                  <p className="font-bold">{i.name}</p>
                  <p className="text-xs text-slate-400">{i.category}</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => toggle(i.id)}
              className={clsx('mt-4 w-full rounded-xl py-2 text-sm font-semibold transition',
                i.connected
                  ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400'
                  : 'bg-brand-600 text-white hover:bg-brand-700')}
            >
              {i.connected ? '✓ متصل است — قطع اتصال' : 'اتصال'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
