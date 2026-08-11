import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { tickets, getCustomerById } from '../data/mockData';
import { PageHeader, Avatar, ChannelBadge } from '../ui/Bits';
import clsx from 'clsx';

const statusMap = {
  'باز': 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400',
  'در حال بررسی': 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
  'پاسخ داده شده': 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400',
  'بسته شده': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
};

export default function Tickets() {
  const [q, setQ] = useState('');
  const filtered = tickets.filter((t) => t.subject.includes(q));

  return (
    <div>
      <PageHeader
        title="خدمات پس از فروش و تیکتینگ"
        subtitle="رسیدگی به درخواست‌های پشتیبانی مشتریان با پیگیری SLA"
        actions={<button className="btn-primary text-sm"><Plus size={15} /> تیکت جدید</button>}
      />

      <div className="card mb-4 p-3">
        <div className="relative max-w-sm">
          <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجوی تیکت..." className="input !pr-9" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {filtered.map((t) => {
          const c = getCustomerById(t.customerId);
          return (
            <div key={t.id} className="card p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold leading-5">{t.subject}</p>
                <span className={clsx('chip shrink-0', statusMap[t.status])}>{t.status}</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Avatar name={c.name} color={c.avatarColor} size={30} />
                <div>
                  <p className="text-xs font-medium">{c.name}</p>
                  <p className="text-[11px] text-slate-400">{t.created}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <ChannelBadge channel={t.channel} />
                <span className="text-xs text-slate-400">اولویت: {t.priority}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
