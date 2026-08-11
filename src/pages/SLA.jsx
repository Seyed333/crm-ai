import { PageHeader, StatCard, Avatar, ChannelBadge } from '../ui/Bits';
import { tickets, getCustomerById } from '../data/mockData';
import { Timer, ShieldCheck, TriangleAlert, Gauge } from 'lucide-react';
import clsx from 'clsx';

export default function SLA() {
  const breached = tickets.filter((t) => t.sla === 'نقض شده');
  const atRisk = tickets.filter((t) => t.sla.includes('مانده'));
  const onTime = tickets.filter((t) => t.sla === 'در زمان');

  return (
    <div>
      <PageHeader title="مدیریت SLA" subtitle="پایش زمان پاسخ‌گویی و تعهدات سرویس به مشتریان" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon={ShieldCheck} label="در محدوده زمانی" value={onTime.length} tone="green" />
        <StatCard icon={Timer} label="در آستانه نقض" value={atRisk.length} tone="amber" />
        <StatCard icon={TriangleAlert} label="نقض‌شده" value={breached.length} tone="red" />
      </div>

      <div className="card mt-4 overflow-x-auto">
        <table className="w-full min-w-[800px] text-right text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs text-slate-400 dark:border-slate-800">
              <th className="px-4 py-3 font-medium">موضوع تیکت</th>
              <th className="px-4 py-3 font-medium">مشتری</th>
              <th className="px-4 py-3 font-medium">کانال</th>
              <th className="px-4 py-3 font-medium">اولویت</th>
              <th className="px-4 py-3 font-medium">وضعیت</th>
              <th className="px-4 py-3 font-medium">وضعیت SLA</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => {
              const c = getCustomerById(t.customerId);
              return (
                <tr key={t.id} className="border-b border-slate-50 dark:border-slate-800/60">
                  <td className="px-4 py-3 font-medium">{t.subject}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Avatar name={c.name} color={c.avatarColor} size={26} />
                      <span className="text-xs">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><ChannelBadge channel={t.channel} /></td>
                  <td className="px-4 py-3 text-xs">{t.priority}</td>
                  <td className="px-4 py-3 text-xs">{t.status}</td>
                  <td className="px-4 py-3">
                    <span className={clsx('chip border', t.sla === 'نقض شده' ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400'
                      : t.sla.includes('مانده') ? 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400')}>
                      <Gauge size={12} /> {t.sla}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
