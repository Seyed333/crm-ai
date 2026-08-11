import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowDownUp, Sparkles } from 'lucide-react';
import { customers, getSalespersonById } from '../data/mockData';
import { PageHeader, ScoreRing, TierBadge, TrendIcon, ChannelBadge, Avatar, fmtToman } from '../ui/Bits';
import clsx from 'clsx';

const TIERS = ['همه', 'طلایی', 'نقره‌ای', 'برنزی', 'سرد'];

export default function Customers() {
  const [q, setQ] = useState('');
  const [tier, setTier] = useState('همه');
  const [sortBy, setSortBy] = useState('aiScore');

  const list = useMemo(() => {
    let arr = customers.filter((c) => c.name.includes(q) || c.company.includes(q));
    if (tier !== 'همه') arr = arr.filter((c) => c.tier === tier);
    arr = [...arr].sort((a, b) => b[sortBy] - a[sortBy]);
    return arr;
  }, [q, tier, sortBy]);

  return (
    <div>
      <PageHeader
        title="مشتریان و صف اولویت هوش مصنوعی"
        subtitle="مشتریان به‌صورت خودکار بر اساس امتیاز هوش مصنوعی رتبه‌بندی و در بالای فهرست نمایش داده می‌شوند"
        actions={
          <div className="flex items-center gap-1.5 rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
            <Sparkles size={14} /> مرتب‌سازی هوشمند فعال است
          </div>
        }
      />

      <div className="card mb-4 flex flex-wrap items-center gap-3 p-3">
        <div className="relative min-w-[220px] flex-1">
          <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجوی نام یا شرکت..." className="input !pr-9" />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-thin">
          {TIERS.map((t) => (
            <button
              key={t}
              onClick={() => setTier(t)}
              className={clsx(
                'shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition',
                tier === t ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ArrowDownUp size={14} className="text-slate-400" />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input !w-auto !py-1.5 text-xs">
            <option value="aiScore">امتیاز هوش مصنوعی</option>
            <option value="buyingIntent">احتمال خرید</option>
            <option value="totalSpent">مجموع خرید</option>
            <option value="churnRisk">ریسک ریزش</option>
          </select>
        </div>
        <button className="btn-outline text-xs"><SlidersHorizontal size={14} /> فیلتر پیشرفته</button>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[900px] text-right text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs text-slate-400 dark:border-slate-800">
              <th className="px-4 py-3 font-medium">رتبه</th>
              <th className="px-4 py-3 font-medium">مشتری</th>
              <th className="px-4 py-3 font-medium">امتیاز AI</th>
              <th className="px-4 py-3 font-medium">سطح</th>
              <th className="px-4 py-3 font-medium">احتمال خرید</th>
              <th className="px-4 py-3 font-medium">کانال اصلی</th>
              <th className="px-4 py-3 font-medium">مسئول فروش</th>
              <th className="px-4 py-3 font-medium">مجموع خرید</th>
              <th className="px-4 py-3 font-medium">آخرین تماس</th>
            </tr>
          </thead>
          <tbody>
            {list.map((c, idx) => {
              const rep = getSalespersonById(c.assignedTo);
              return (
                <tr key={c.id} className="border-b border-slate-50 transition hover:bg-slate-50 dark:border-slate-800/60 dark:hover:bg-slate-800/30">
                  <td className="px-4 py-3">
                    <span className={clsx('grid h-7 w-7 place-items-center rounded-lg text-xs font-bold',
                      idx === 0 ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800')}>
                      {idx + 1}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link to={`/customers/${c.id}`} className="flex items-center gap-2.5">
                      <Avatar name={c.name} color={c.avatarColor} size={36} />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-700 dark:text-slate-200">{c.name}</p>
                        <p className="truncate text-xs text-slate-400">{c.company}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <ScoreRing score={c.aiScore} size={36} stroke={4} />
                      <TrendIcon trend={c.trend} />
                    </div>
                  </td>
                  <td className="px-4 py-3"><TierBadge tier={c.tier} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div className="h-full rounded-full bg-emerald-500" style={{ width: `${c.buyingIntent}%` }} />
                      </div>
                      <span className="text-xs text-slate-500">{c.buyingIntent}٪</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><ChannelBadge channel={c.lastChannel} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Avatar name={rep?.name} size={26} color="#0ea5e9" />
                      <span className="text-xs">{rep?.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold">{fmtToman(c.totalSpent)}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{c.lastContact}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
