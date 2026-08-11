import { useParams, Link } from 'react-router-dom';
import {
  Phone, MessageSquareText, Sparkles, TrendingUp, TrendingDown, ShoppingBag,
  ShieldAlert, Clock, Tag, ArrowRight, Wallet, Radar as RadarIcon, CheckCircle2,
} from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import { getCustomerById, getSalespersonById, channels } from '../data/mockData';
import { ScoreRing, TierBadge, ChannelBadge, Avatar, fmtToman } from '../ui/Bits';
import clsx from 'clsx';

export default function CustomerProfile() {
  const { id } = useParams();
  const customer = getCustomerById(id);

  if (!customer) {
    return (
      <div className="card p-8 text-center">
        <p className="font-bold">مشتری یافت نشد</p>
        <Link to="/customers" className="btn-primary mt-4 inline-flex">بازگشت به فهرست</Link>
      </div>
    );
  }

  const rep = getSalespersonById(customer.assignedTo);
  const radarData = [
    { subject: 'قصد خرید', value: customer.buyingIntent },
    { subject: 'تعامل', value: customer.responsiveness },
    { subject: 'وفاداری', value: 100 - customer.churnRisk },
    { subject: 'ارزش مالی', value: Math.min(100, Math.round(customer.totalSpent / 2200000)) },
    { subject: 'حساسیت قیمت (معکوس)', value: 100 - customer.priceSensitivity },
  ];

  return (
    <div>
      <Link to="/customers" className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-brand-600">
        <ArrowRight size={15} /> بازگشت به فهرست مشتریان
      </Link>

      {/* هدر پروفایل */}
      <div className="card mb-4 overflow-hidden">
        <div className="h-20 bg-gradient-to-l from-brand-600 to-brand-800" />
        <div className="px-5 pb-5 -mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <div className="rounded-2xl border-4 border-white dark:border-panel-dark">
              <Avatar name={customer.name} color={customer.avatarColor} size={76} />
            </div>
            <div className="pb-1">
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold">{customer.name}</h1>
                <TierBadge tier={customer.tier} />
              </div>
              <p className="text-sm text-slate-400">{customer.company} · {customer.phone}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {customer.channels.map((ch) => <ChannelBadge key={ch} channel={ch} />)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 pb-1">
            <button className="btn-outline text-sm"><Phone size={15} /> تماس</button>
            <Link to="/inbox" className="btn-primary text-sm"><MessageSquareText size={15} /> ارسال پیام</Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {/* ستون امتیاز AI */}
        <div className="space-y-4">
          <div className="card p-5 text-center">
            <p className="mb-3 flex items-center justify-center gap-1.5 text-sm font-bold text-slate-500 dark:text-slate-400">
              <Sparkles size={15} className="text-brand-600" /> امتیاز اولویت هوش مصنوعی
            </p>
            <div className="flex justify-center">
              <ScoreRing score={customer.aiScore} size={110} stroke={9} />
            </div>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs">
              {customer.trend === 'up' ? <TrendingUp size={14} className="text-emerald-500" /> : customer.trend === 'down' ? <TrendingDown size={14} className="text-rose-500" /> : null}
              <span className="text-slate-500">روند {customer.engagementTrend} در ۳۰ روز اخیر</span>
            </div>
          </div>

          <div className="card p-5">
            <p className="mb-3 flex items-center gap-1.5 text-sm font-bold"><RadarIcon size={15} className="text-brand-600" /> نمودار رفتاری چندبعدی</p>
            <ResponsiveContainer width="100%" height={230}>
              <RadarChart data={radarData} outerRadius="75%">
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: 'currentColor' }} />
                <Radar dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, direction: 'rtl', fontFamily: 'Vazirmatn' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="card p-5">
            <p className="mb-3 text-sm font-bold">شاخص‌های کلیدی</p>
            <div className="space-y-3">
              <Metric label="احتمال خرید" value={customer.buyingIntent} color="#22c55e" />
              <Metric label="حساسیت به قیمت" value={customer.priceSensitivity} color="#f59e0b" />
              <Metric label="سرعت پاسخ‌گویی" value={customer.responsiveness} color="#0ea5e9" />
              <Metric label="ریسک ریزش مشتری" value={customer.churnRisk} color="#ef4444" />
            </div>
          </div>

          <div className="card p-5">
            <p className="mb-3 text-sm font-bold">اطلاعات کلی</p>
            <Row label="مسئول فروش" value={rep?.name} />
            <Row label="مجموع خرید" value={fmtToman(customer.totalSpent)} />
            <Row label="ارزش معاملات باز" value={fmtToman(customer.openDealValue)} />
            <Row label="تعداد سفارش" value={customer.ordersCount} />
            <Row label="احساس غالب گفتگوها" value={customer.sentiment} />
            <Row label="آخرین تماس" value={customer.lastContact} />
          </div>
        </div>

        {/* ستون تحلیل و تاریخچه */}
        <div className="space-y-4 xl:col-span-2">
          <div className="card p-5">
            <p className="mb-3 flex items-center gap-1.5 font-bold"><Sparkles size={16} className="text-brand-600" /> تحلیل الگوی رفتاری (تولید‌شده توسط AI)</p>
            <div className="space-y-2.5">
              {customer.behaviorPatterns.map((p, i) => (
                <div key={i} className="flex items-start gap-2.5 rounded-xl border border-brand-100 bg-brand-50/60 p-3 text-sm leading-6 dark:border-brand-500/20 dark:bg-brand-500/10">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-600" />
                  <p className="text-slate-600 dark:text-slate-300">{p}</p>
                </div>
              ))}
            </div>
          </div>

          {customer.riskFlags.length > 0 && (
            <div className="card p-5">
              <p className="mb-3 flex items-center gap-1.5 font-bold text-rose-600 dark:text-rose-400"><ShieldAlert size={16} /> هشدارهای ریسک</p>
              <div className="flex flex-wrap gap-2">
                {customer.riskFlags.map((r) => (
                  <span key={r} className="chip border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400">{r}</span>
                ))}
              </div>
            </div>
          )}

          <div className="card p-5">
            <p className="mb-3 flex items-center gap-1.5 font-bold"><Tag size={16} className="text-brand-600" /> علایق و محصولات موردعلاقه</p>
            <div className="flex flex-wrap gap-2">
              {customer.interestTags.length ? customer.interestTags.map((t) => (
                <span key={t} className="chip border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">{t}</span>
              )) : <p className="text-sm text-slate-400">علاقه‌ای هنوز شناسایی نشده است.</p>}
            </div>
          </div>

          <div className="card p-5">
            <p className="mb-4 flex items-center gap-1.5 font-bold"><Clock size={16} className="text-brand-600" /> جدول زمانی تعاملات و خرید‌ها</p>
            <div className="relative space-y-5 border-r-2 border-slate-100 pr-5 dark:border-slate-800">
              {customer.timeline.map((t, i) => (
                <div key={i} className="relative">
                  <span
                    className={clsx(
                      'absolute -right-[27px] top-1 grid h-5 w-5 place-items-center rounded-full ring-4 ring-white dark:ring-panel-dark',
                      t.type === 'purchase' ? 'bg-emerald-500' : t.type === 'call' ? 'bg-sky-500' : 'bg-brand-500'
                    )}
                  >
                    {t.type === 'purchase' ? <ShoppingBag size={11} className="text-white" /> : t.type === 'call' ? <Phone size={11} className="text-white" /> : <MessageSquareText size={11} className="text-white" />}
                  </span>
                  <p className="text-xs text-slate-400">{t.date}</p>
                  <p className="text-sm font-medium">{t.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <p className="mb-3 flex items-center gap-1.5 font-bold"><Wallet size={16} className="text-brand-600" /> پیشنهاد بعدی هوش مصنوعی</p>
            <div className="rounded-xl bg-gradient-to-l from-brand-600 to-brand-800 p-4 text-sm text-white leading-7">
              {customer.aiScore >= 85
                ? `پیشنهاد می‌شود ظرف ۲۴ ساعت آینده با ${customer.name} تماس گرفته شود؛ احتمال خرید بالا و ریسک از دست دادن فرصت در صورت تأخیر وجود دارد.`
                : customer.churnRisk >= 50
                ? `ریسک ریزش این مشتری بالاست. پیشنهاد می‌شود یک پیام شخصی‌سازی‌شده همراه با پیشنهاد ویژه ارسال شود.`
                : `تعامل با این مشتری در سطح متوسط است. پیگیری منظم هفتگی و ارسال محتوای معرفی محصول توصیه می‌شود.`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, color }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="text-slate-500 dark:text-slate-400">{label}</span>
        <span className="font-bold">{value}٪</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-50 py-2 text-xs last:border-0 dark:border-slate-800/60">
      <span className="text-slate-400">{label}</span>
      <span className="font-semibold text-slate-600 dark:text-slate-300">{value}</span>
    </div>
  );
}
