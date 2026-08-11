import { useState } from 'react';
import { PageHeader, Avatar } from '../ui/Bits';
import { customFields, salespeople, pipelineStages } from '../data/mockData';
import { Plus, Sparkles, Trash2, GripVertical } from 'lucide-react';
import clsx from 'clsx';

const tabs = ['فیلدهای سفارشی', 'مراحل پایپ‌لاین', 'اعضای تیم', 'وزن‌دهی امتیاز AI'];

export default function Settings() {
  const [tab, setTab] = useState(tabs[0]);
  const [weights, setWeights] = useState({ intent: 40, engagement: 25, spend: 20, risk: 15 });

  return (
    <div>
      <PageHeader title="تنظیمات" subtitle="پیکربندی فیلدهای سفارشی، پایپ‌لاین فروش، تیم و موتور امتیازدهی هوش مصنوعی" />

      <div className="mb-4 flex flex-wrap gap-1.5">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx('rounded-lg px-3.5 py-2 text-sm font-medium transition', tab === t ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300')}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'فیلدهای سفارشی' && (
        <div className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-bold">فیلدهای سفارشی مشتریان</p>
            <button className="btn-primary text-xs"><Plus size={14} /> افزودن فیلد</button>
          </div>
          <div className="flex flex-col divide-y divide-slate-50 dark:divide-slate-800">
            {customFields.map((f) => (
              <div key={f.id} className="flex items-center gap-3 py-3">
                <GripVertical size={16} className="text-slate-300" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{f.label}</p>
                  <p className="text-xs text-slate-400">{f.pipeline}</p>
                </div>
                <span className="chip border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">{f.type}</span>
                <button className="text-slate-300 hover:text-rose-500"><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'مراحل پایپ‌لاین' && (
        <div className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-bold">مراحل پایپ‌لاین فروش</p>
            <button className="btn-primary text-xs"><Plus size={14} /> افزودن مرحله</button>
          </div>
          <div className="flex flex-col divide-y divide-slate-50 dark:divide-slate-800">
            {pipelineStages.map((s) => (
              <div key={s.id} className="flex items-center gap-3 py-3">
                <GripVertical size={16} className="text-slate-300" />
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: s.color }} />
                <p className="flex-1 text-sm font-medium">{s.name}</p>
                <button className="text-slate-300 hover:text-rose-500"><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'اعضای تیم' && (
        <div className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-bold">اعضای تیم فروش و پشتیبانی</p>
            <button className="btn-primary text-xs"><Plus size={14} /> دعوت عضو جدید</button>
          </div>
          <div className="flex flex-col divide-y divide-slate-50 dark:divide-slate-800">
            {salespeople.map((s) => (
              <div key={s.id} className="flex items-center gap-3 py-3">
                <Avatar name={s.name} size={36} color="#0ea5e9" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{s.name}</p>
                  <p className="text-xs text-slate-400">{s.role}</p>
                </div>
                <span className="chip border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">فعال</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'وزن‌دهی امتیاز AI' && (
        <div className="card p-5">
          <p className="mb-1 flex items-center gap-1.5 font-bold"><Sparkles size={16} className="text-brand-600" /> پیکربندی موتور امتیازدهی هوش مصنوعی</p>
          <p className="mb-4 text-xs text-slate-400">وزن هر شاخص در محاسبه امتیاز نهایی مشتریان — این بخش در نسخه واقعی به مدل هوش مصنوعی متصل می‌شود.</p>
          <div className="space-y-5">
            {Object.entries({ intent: 'احتمال خرید (الگوی گفتگو)', engagement: 'میزان تعامل و سرعت پاسخ', spend: 'ارزش مالی و سابقه خرید', risk: 'ریسک ریزش (معکوس)' }).map(([key, label]) => (
              <div key={key}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span>{label}</span>
                  <span className="font-bold text-brand-600">{weights[key]}٪</span>
                </div>
                <input
                  type="range" min={0} max={100} value={weights[key]}
                  onChange={(e) => setWeights((w) => ({ ...w, [key]: Number(e.target.value) }))}
                  className="w-full accent-brand-600"
                />
              </div>
            ))}
          </div>
          <button className="btn-primary mt-6 text-sm">ذخیره تنظیمات وزن‌دهی</button>
        </div>
      )}
    </div>
  );
}
