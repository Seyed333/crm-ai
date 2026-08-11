import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Paperclip, Smile, Sparkles, User, ExternalLink, Filter } from 'lucide-react';
import { conversations, getCustomerById } from '../data/mockData';
import { Avatar, ChannelBadge, ScoreRing, TierBadge, PageHeader } from '../ui/Bits';
import clsx from 'clsx';

const CHANNEL_FILTERS = [
  { id: 'all', label: 'همه' },
  { id: 'telegram', label: 'تلگرام' },
  { id: 'whatsapp', label: 'واتس‌اپ' },
  { id: 'instagram', label: 'اینستاگرام' },
  { id: 'direct', label: 'وب‌سایت' },
];

export default function Inbox() {
  const [activeConv, setActiveConv] = useState(conversations[0].id);
  const [filter, setFilter] = useState('all');
  const [draft, setDraft] = useState('');

  const filtered = conversations.filter((c) => filter === 'all' || c.channel === filter);
  const conv = conversations.find((c) => c.id === activeConv) || filtered[0];
  const customer = conv ? getCustomerById(conv.customerId) : null;

  return (
    <div>
      <PageHeader title="صندوق پیام یکپارچه" subtitle="تمام گفتگوهای تلگرام، واتس‌اپ، اینستاگرام و وب‌سایت در یک صفحه" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[300px_1fr_300px]">
        {/* لیست گفتگوها */}
        <div className="card flex flex-col overflow-hidden" style={{ height: '75vh' }}>
          <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-100 p-2 dark:border-slate-800 scrollbar-thin">
            <Filter size={14} className="ml-1 shrink-0 text-slate-400" />
            {CHANNEL_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={clsx(
                  'shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition',
                  filter === f.id ? 'bg-brand-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {filtered.map((c) => {
              const cust = getCustomerById(c.customerId);
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveConv(c.id)}
                  className={clsx(
                    'flex w-full items-start gap-2.5 border-b border-slate-50 p-3 text-right transition dark:border-slate-800/60',
                    activeConv === c.id ? 'bg-brand-50 dark:bg-brand-500/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  )}
                >
                  <Avatar name={cust.name} color={cust.avatarColor} size={38} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="truncate text-sm font-semibold">{cust.name}</p>
                      <span className="shrink-0 text-[10px] text-slate-400">{c.lastTime}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">{c.messages.at(-1).text}</p>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <ChannelBadge channel={c.channel} size={11} />
                      {c.unread > 0 && <span className="grid h-4 w-4 place-items-center rounded-full bg-brand-600 text-[10px] font-bold text-white">{c.unread}</span>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* پنجره گفتگو */}
        {conv && customer && (
          <div className="card flex flex-col overflow-hidden" style={{ height: '75vh' }}>
            <div className="flex items-center gap-3 border-b border-slate-100 p-3.5 dark:border-slate-800">
              <Avatar name={customer.name} color={customer.avatarColor} size={40} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{customer.name}</p>
                <p className="truncate text-xs text-slate-400">{customer.company}</p>
              </div>
              <ChannelBadge channel={conv.channel} />
              <Link to={`/customers/${customer.id}`} className="btn-outline !px-2.5 !py-1.5 text-xs">
                پروفایل کامل <ExternalLink size={13} />
              </Link>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4 scrollbar-thin">
              {conv.messages.map((m, i) => (
                <div key={i} className={clsx('flex', m.from === 'agent' ? 'justify-start' : 'justify-end')}>
                  <div
                    className={clsx(
                      'max-w-[75%] rounded-2xl px-3.5 py-2 text-sm leading-6',
                      m.from === 'agent'
                        ? 'rounded-bl-sm bg-brand-600 text-white'
                        : 'rounded-br-sm bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    )}
                  >
                    {m.text}
                    <div className={clsx('mt-1 text-[10px]', m.from === 'agent' ? 'text-brand-100' : 'text-slate-400')}>{m.time}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 p-3 dark:border-slate-800">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-700 dark:bg-slate-900">
                <button className="btn-ghost !px-2"><Paperclip size={17} /></button>
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="پیام خود را بنویسید..."
                  className="flex-1 bg-transparent text-sm outline-none"
                />
                <button className="btn-ghost !px-2"><Smile size={17} /></button>
                <button className="btn-primary !px-3 !py-2"><Send size={16} /></button>
              </div>
            </div>
          </div>
        )}

        {/* پنل تحلیل هوش مصنوعی */}
        {customer && (
          <div className="card flex flex-col overflow-hidden" style={{ height: '75vh' }}>
            <div className="flex items-center gap-2 border-b border-slate-100 p-3.5 dark:border-slate-800">
              <Sparkles size={17} className="text-brand-600" />
              <p className="font-bold">تحلیل زنده هوش مصنوعی</p>
            </div>
            <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
              <div className="flex flex-col items-center gap-2 rounded-2xl bg-gradient-to-br from-brand-50 to-transparent p-4 dark:from-brand-500/10">
                <ScoreRing score={customer.aiScore} size={72} />
                <TierBadge tier={customer.tier} />
                <p className="text-center text-xs text-slate-500 dark:text-slate-400">امتیاز اولویت مشتری</p>
              </div>

              <div className="mt-4 space-y-3 text-xs">
                <Metric label="احتمال خرید" value={customer.buyingIntent} color="#22c55e" />
                <Metric label="حساسیت به قیمت" value={customer.priceSensitivity} color="#f59e0b" />
                <Metric label="سرعت پاسخ‌گویی" value={customer.responsiveness} color="#0ea5e9" />
                <Metric label="ریسک ریزش" value={customer.churnRisk} color="#ef4444" />
              </div>

              <div className="mt-4">
                <p className="mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">تحلیل رفتاری AI</p>
                <div className="space-y-2">
                  {customer.behaviorPatterns.slice(0, 2).map((p, i) => (
                    <div key={i} className="rounded-xl border border-brand-100 bg-brand-50/60 p-2.5 text-[11px] leading-5 text-slate-600 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-slate-300">
                      {p}
                    </div>
                  ))}
                </div>
              </div>

              {customer.interestTags.length > 0 && (
                <div className="mt-4">
                  <p className="mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">علایق شناسایی‌شده</p>
                  <div className="flex flex-wrap gap-1.5">
                    {customer.interestTags.map((t) => (
                      <span key={t} className="chip border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">{t}</span>
                    ))}
                  </div>
                </div>
              )}

              <Link to={`/customers/${customer.id}`} className="btn-primary mt-5 w-full justify-center text-sm">
                <User size={15} /> مشاهده پروفایل ۳۶۰ درجه
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Metric({ label, value, color }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-slate-500 dark:text-slate-400">{label}</span>
        <span className="font-bold">{value}٪</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}
