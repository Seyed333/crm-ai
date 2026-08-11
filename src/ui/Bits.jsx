import clsx from 'clsx';
import { ArrowDownRight, ArrowUpRight, Minus, Send, Instagram, MessageCircle, Globe2 } from 'lucide-react';
import { channels } from '../data/mockData';

export function ScoreRing({ score, size = 56, stroke = 6 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;
  const color = score >= 85 ? '#22c55e' : score >= 60 ? '#f59e0b' : score >= 40 ? '#f97316' : '#ef4444';
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeWidth={stroke} fill="none" className="text-slate-100 dark:text-slate-800" />
        <circle
          cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center font-bold" style={{ fontSize: size * 0.3 }}>
        {score}
      </div>
    </div>
  );
}

export function TierBadge({ tier }) {
  const map = {
    'طلایی': 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400 border-amber-200 dark:border-amber-500/30',
    'نقره‌ای': 'bg-slate-100 text-slate-600 dark:bg-slate-500/15 dark:text-slate-300 border-slate-200 dark:border-slate-500/30',
    'برنزی': 'bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400 border-orange-200 dark:border-orange-500/30',
    'سرد': 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400 border-sky-200 dark:border-sky-500/30',
  };
  return <span className={clsx('chip border', map[tier])}>{tier}</span>;
}

export function TrendIcon({ trend }) {
  if (trend === 'up') return <ArrowUpRight size={15} className="text-emerald-500" />;
  if (trend === 'down') return <ArrowDownRight size={15} className="text-rose-500" />;
  return <Minus size={15} className="text-slate-400" />;
}

const channelIcons = { telegram: Send, whatsapp: MessageCircle, instagram: Instagram, direct: Globe2 };

export function ChannelBadge({ channel, size = 13 }) {
  const Icon = channelIcons[channel] || Globe2;
  const meta = channels[channel];
  return (
    <span className="chip border-transparent" style={{ backgroundColor: `${meta.color}1a`, color: meta.color }}>
      <Icon size={size} />
      {meta.label}
    </span>
  );
}

export function StatCard({ icon: Icon, label, value, sub, tone = 'brand' }) {
  const toneMap = {
    brand: 'from-brand-500/15 text-brand-600 dark:text-brand-400',
    green: 'from-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    red: 'from-rose-500/15 text-rose-600 dark:text-rose-400',
    amber: 'from-amber-500/15 text-amber-600 dark:text-amber-400',
  };
  return (
    <div className="card p-5 animate-fadein">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-bold">{value}</p>
          {sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}
        </div>
        <div className={clsx('grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br to-transparent', toneMap[tone])}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function fmtToman(n) {
  if (n >= 10000000) return (n / 10000000).toFixed(1).replace(/\.0$/, '') + ' میلیون تومان';
  return n.toLocaleString('fa-IR') + ' تومان';
}

export function Avatar({ name, color, size = 40 }) {
  const initials = name?.split(' ').slice(0, 2).map((w) => w[0]).join('');
  return (
    <div
      className="grid shrink-0 place-items-center rounded-full font-bold text-white"
      style={{ width: size, height: size, backgroundColor: color || '#6366f1', fontSize: size * 0.38 }}
    >
      {initials}
    </div>
  );
}
