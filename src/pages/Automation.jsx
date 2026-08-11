import { useState } from 'react';
import { Plus, Zap, ArrowLeft, ShieldAlert } from 'lucide-react';
import { automations as initialAuto } from '../data/mockData';
import { PageHeader } from '../ui/Bits';
import clsx from 'clsx';

export default function Automation() {
  const [autos, setAutos] = useState(initialAuto);
  const toggle = (id) => setAutos((prev) => prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a)));

  return (
    <div>
      <PageHeader
        title="اتوماسیون فروش"
        subtitle="قوانین خودکار برای پیگیری، تخصیص سرنخ و هشدار نشت اطلاعات"
        actions={<button className="btn-primary text-sm"><Plus size={15} /> قانون جدید</button>}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {autos.map((a) => (
          <div key={a.id} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className={clsx('grid h-10 w-10 shrink-0 place-items-center rounded-xl', a.name.includes('نشت') ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400' : 'bg-brand-100 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400')}>
                  {a.name.includes('نشت') ? <ShieldAlert size={18} /> : <Zap size={18} />}
                </div>
                <p className="font-bold leading-5">{a.name}</p>
              </div>
              <button
                onClick={() => toggle(a.id)}
                className={clsx('relative h-6 w-11 shrink-0 rounded-full transition', a.active ? 'bg-brand-600' : 'bg-slate-200 dark:bg-slate-700')}
              >
                <span className={clsx('absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all', a.active ? 'right-0.5' : 'right-[22px]')} />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs">
              <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">{a.trigger}</span>
              <ArrowLeft size={14} className="shrink-0 text-slate-400" />
              <span className="rounded-lg bg-emerald-50 px-2.5 py-1.5 font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">{a.action}</span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-50 pt-3 text-xs text-slate-400 dark:border-slate-800">
              <span>{a.runs} بار اجرا شده</span>
              <span className={clsx('font-semibold', a.active ? 'text-emerald-500' : 'text-slate-400')}>{a.active ? 'فعال' : 'غیرفعال'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
