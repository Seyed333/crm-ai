import { Link } from 'react-router-dom';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { Wallet, TrendingUp, Users, TriangleAlert, ArrowLeft, Flame } from 'lucide-react';
import { PageHeader, StatCard, ScoreRing, TierBadge, Avatar, fmtToman, ChannelBadge } from '../ui/Bits';
import { customers, revenueSeries, channelDistribution, lostRevenueAlerts, getCustomerById, deals, salespeople } from '../data/mockData';

const PIE_COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#0ea5e9'];

export default function Dashboard() {
  const topCustomers = [...customers].sort((a, b) => b.aiScore - a.aiScore).slice(0, 5);
  const totalIncome = revenueSeries.reduce((s, r) => s + r.income, 0);
  const totalLost = revenueSeries.reduce((s, r) => s + r.lost, 0);
  const openPipelineValue = deals.filter((d) => !['won', 'lost'].includes(d.stage)).reduce((s, d) => s + d.value, 0);

  return (
    <div>
      <PageHeader
        title="داشبورد فروش"
        subtitle="خلاصه‌ای از عملکرد تیم، درآمد و مشتریان اولویت‌دار امروز"
        actions={<Link to="/reports" className="btn-outline text-sm">گزارش کامل <ArrowLeft size={15} /></Link>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Wallet} label="درآمد ۶ ماه اخیر" value={`${totalIncome.toLocaleString('fa-IR')}M تومان`} sub="نسبت به هدف ۹۲٪ محقق شده" tone="brand" />
        <StatCard icon={TrendingUp} label="ارزش پایپ‌لاین باز" value={fmtToman(openPipelineValue)} sub={`${deals.filter(d=>!['won','lost'].includes(d.stage)).length} معامله در جریان`} tone="green" />
        <StatCard icon={TriangleAlert} label="درآمد در معرض ریزش" value={`${totalLost.toLocaleString('fa-IR')}M تومان`} sub="بر اساس تشخیص هوش مصنوعی" tone="red" />
        <StatCard icon={Users} label="مشتریان طلایی فعال" value={customers.filter((c) => c.tier === 'طلایی').length} sub="بالاترین اولویت پیگیری" tone="amber" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="card p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-bold">روند درآمد در برابر هدف و درآمد ازدست‌رفته</h3>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueSeries}>
              <defs>
                <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="lost" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#8884" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, direction: 'rtl', fontFamily: 'Vazirmatn' }} />
              <Area type="monotone" dataKey="income" stroke="#6366f1" fill="url(#income)" strokeWidth={2.5} name="درآمد" />
              <Area type="monotone" dataKey="lost" stroke="#ef4444" fill="url(#lost)" strokeWidth={2.5} name="درآمد ازدست‌رفته" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="mb-2 font-bold">توزیع مکالمات بر اساس کانال</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={channelDistribution} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {channelDistribution.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, direction: 'rtl', fontFamily: 'Vazirmatn' }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="card p-5 xl:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-1.5 font-bold"><Flame size={17} className="text-amber-500" /> اولویت‌دارترین مشتریان (امتیاز هوش مصنوعی)</h3>
            <Link to="/customers" className="text-xs font-medium text-brand-600 hover:underline">مشاهده همه</Link>
          </div>
          <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
            {topCustomers.map((c) => (
              <Link to={`/customers/${c.id}`} key={c.id} className="flex items-center gap-3 py-3 transition hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-lg px-2 -mx-2">
                <ScoreRing score={c.aiScore} size={44} stroke={5} />
                <Avatar name={c.name} color={c.avatarColor} size={38} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{c.name}</p>
                  <p className="truncate text-xs text-slate-400">{c.company}</p>
                </div>
                <TierBadge tier={c.tier} />
              </Link>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="mb-3 flex items-center gap-1.5 font-bold"><TriangleAlert size={17} className="text-rose-500" /> هشدارهای درآمد در معرض ریزش</h3>
          <div className="flex flex-col gap-3">
            {lostRevenueAlerts.map((a) => {
              const c = getCustomerById(a.customerId);
              return (
                <Link to={`/customers/${c.id}`} key={a.id} className="block rounded-xl border border-rose-100 bg-rose-50/60 p-3 dark:border-rose-500/20 dark:bg-rose-500/10">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{c.name}</p>
                    <span className="text-xs font-bold text-rose-600 dark:text-rose-400">{fmtToman(a.amount)}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{a.reason}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 card p-5">
        <h3 className="mb-3 font-bold">عملکرد اعضای تیم فروش</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {salespeople.map((s) => {
            const myDeals = deals.filter((d) => d.owner === s.id);
            const won = myDeals.filter((d) => d.stage === 'won').reduce((sum, d) => sum + d.value, 0);
            return (
              <div key={s.id} className="rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Avatar name={s.name} size={34} color="#0ea5e9" />
                  <div>
                    <p className="text-sm font-semibold">{s.name}</p>
                    <p className="text-[11px] text-slate-400">{s.role}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-400">فروش موفق</span>
                  <span className="font-bold text-emerald-500">{fmtToman(won)}</span>
                </div>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <span className="text-slate-400">معاملات باز</span>
                  <span className="font-semibold">{myDeals.filter((d) => !['won', 'lost'].includes(d.stage)).length}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
