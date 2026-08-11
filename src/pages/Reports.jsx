import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { PageHeader, StatCard, fmtToman, Avatar } from '../ui/Bits';
import { revenueSeries, lostRevenueAlerts, getCustomerById, deals, salespeople } from '../data/mockData';
import { Wallet, TrendingDown, Target, Users2 } from 'lucide-react';

export default function Reports() {
  const totalIncome = revenueSeries.reduce((s, r) => s + r.income, 0);
  const totalTarget = revenueSeries.reduce((s, r) => s + r.target, 0);
  const totalLost = revenueSeries.reduce((s, r) => s + r.lost, 0);
  const achievement = Math.round((totalIncome / totalTarget) * 100);

  const repPerf = salespeople.map((s) => {
    const won = deals.filter((d) => d.owner === s.id && d.stage === 'won').reduce((sum, d) => sum + d.value, 0) / 1000000;
    return { name: s.name.split(' ')[0], فروش: Math.round(won) };
  });

  return (
    <div>
      <PageHeader title="گزارش‌ها و درآمد" subtitle="تحلیل عملکرد مالی، تحقق اهداف و درآمد در معرض ریزش" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Wallet} label="کل درآمد" value={`${totalIncome.toLocaleString('fa-IR')}M تومان`} tone="brand" />
        <StatCard icon={Target} label="درصد تحقق هدف" value={`${achievement}٪`} tone="green" />
        <StatCard icon={TrendingDown} label="درآمد در معرض ریزش" value={`${totalLost.toLocaleString('fa-IR')}M تومان`} tone="red" />
        <StatCard icon={Users2} label="میانگین ارزش هر مشتری طلایی" value="۹۸M تومان" tone="amber" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="card p-5">
          <h3 className="mb-4 font-bold">درآمد ماهانه در برابر هدف</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={revenueSeries}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#8884" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, direction: 'rtl', fontFamily: 'Vazirmatn' }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="income" name="درآمد محقق‌شده" fill="#6366f1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="target" name="هدف" fill="#c7d2fe" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="mb-4 font-bold">عملکرد فروش هر کارشناس (میلیون تومان)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={repPerf} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#8884" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={60} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, direction: 'rtl', fontFamily: 'Vazirmatn' }} />
              <Bar dataKey="فروش" fill="#22c55e" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 card p-5">
        <h3 className="mb-4 font-bold">جزئیات تشخیص درآمد در معرض ریزش (Lost Revenue Detection)</h3>
        <div className="flex flex-col divide-y divide-slate-50 dark:divide-slate-800">
          {lostRevenueAlerts.map((a) => {
            const c = getCustomerById(a.customerId);
            return (
              <div key={a.id} className="flex flex-wrap items-center gap-3 py-3">
                <Avatar name={c.name} color={c.avatarColor} size={36} />
                <div className="min-w-[160px] flex-1">
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="text-xs text-slate-400">{a.reason}</p>
                </div>
                <span className="text-sm font-bold text-rose-500">{fmtToman(a.amount)}</span>
                <span className={`chip border ${a.severity === 'high' ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400' : 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400'}`}>
                  ریسک {a.severity === 'high' ? 'بالا' : 'متوسط'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
