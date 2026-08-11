import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Circle, CheckCircle2, TriangleAlert, Clock } from 'lucide-react';
import { tasks as initialTasks, getCustomerById, getSalespersonById } from '../data/mockData';
import { PageHeader, Avatar } from '../ui/Bits';
import clsx from 'clsx';

const priorityMap = {
  high: { label: 'فوری', cls: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400' },
  medium: { label: 'متوسط', cls: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400' },
  low: { label: 'عادی', cls: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400' },
};

export default function Tasks() {
  const [tasks, setTasks] = useState(initialTasks);
  const toggle = (id) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const pending = tasks.filter((t) => !t.done);
  const done = tasks.filter((t) => t.done);

  return (
    <div>
      <PageHeader
        title="وظایف و یادآورها"
        subtitle={`${pending.length} وظیفه باز · ${tasks.filter((t) => t.overdue).length} وظیفه عقب‌افتاده`}
        actions={<button className="btn-primary text-sm"><Plus size={15} /> وظیفه جدید</button>}
      />

      <div className="card p-4">
        <p className="mb-2 px-1 text-sm font-bold text-slate-500 dark:text-slate-400">در انتظار انجام</p>
        <div className="flex flex-col divide-y divide-slate-50 dark:divide-slate-800">
          {pending.map((t) => {
            const c = getCustomerById(t.customerId);
            const owner = getSalespersonById(t.owner);
            const p = priorityMap[t.priority];
            return (
              <div key={t.id} className="flex items-center gap-3 py-3">
                <button onClick={() => toggle(t.id)} className="text-slate-300 hover:text-brand-600">
                  <Circle size={20} />
                </button>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{t.title}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                    <span className={clsx('flex items-center gap-1', t.overdue && 'text-rose-500 font-semibold')}>
                      {t.overdue ? <TriangleAlert size={12} /> : <Clock size={12} />} {t.due}
                    </span>
                    {c && <Link to={`/customers/${c.id}`} className="hover:text-brand-600">مشتری: {c.name}</Link>}
                  </div>
                </div>
                <span className={clsx('chip', p.cls)}>{p.label}</span>
                <Avatar name={owner?.name} size={28} color="#0ea5e9" />
              </div>
            );
          })}
        </div>

        {done.length > 0 && (
          <>
            <p className="mb-2 mt-6 px-1 text-sm font-bold text-slate-500 dark:text-slate-400">انجام‌شده</p>
            <div className="flex flex-col divide-y divide-slate-50 dark:divide-slate-800">
              {done.map((t) => (
                <div key={t.id} className="flex items-center gap-3 py-3 opacity-60">
                  <button onClick={() => toggle(t.id)} className="text-emerald-500"><CheckCircle2 size={20} /></button>
                  <p className="flex-1 truncate text-sm line-through">{t.title}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
