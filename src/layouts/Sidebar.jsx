import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import {
  LayoutDashboard, Inbox, Users, KanbanSquare, CheckSquare, Zap,
  BarChart3, LifeBuoy, Plug, Settings, Sparkles, TimerReset, X,
} from 'lucide-react';

const nav = [
  { to: '/', label: 'داشبورد', icon: LayoutDashboard, end: true },
  { to: '/inbox', label: 'صندوق پیام یکپارچه', icon: Inbox },
  { to: '/customers', label: 'مشتریان و امتیاز AI', icon: Sparkles },
  { to: '/pipeline', label: 'پایپ‌لاین فروش', icon: KanbanSquare },
  { to: '/tasks', label: 'وظایف و یادآورها', icon: CheckSquare },
  { to: '/automation', label: 'اتوماسیون', icon: Zap },
  { to: '/sla', label: 'مدیریت SLA', icon: TimerReset },
  { to: '/reports', label: 'گزارش‌ها و درآمد', icon: BarChart3 },
  { to: '/tickets', label: 'خدمات پس از فروش', icon: LifeBuoy },
  { to: '/integrations', label: 'یکپارچه‌سازی‌ها', icon: Plug },
  { to: '/settings', label: 'تنظیمات', icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={onClose} />}
      <aside
        className={clsx(
          'fixed z-50 h-full w-72 shrink-0 border-l border-slate-200 bg-white/95 backdrop-blur transition-transform dark:border-slate-800 dark:bg-panel-dark/95 lg:sticky lg:top-0 lg:translate-x-0',
          open ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        )}
        style={{ right: 0 }}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white font-bold">ن</div>
            <div>
              <p className="font-bold leading-4">نوا CRM</p>
              <p className="text-[11px] text-slate-400">سیستم عامل فروش هوشمند</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400"><X size={20} /></button>
        </div>

        <nav className="flex flex-col gap-1 p-3 overflow-y-auto scrollbar-thin" style={{ height: 'calc(100% - 4rem)' }}>
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/25'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                )
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}

          <div className="mt-4 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-4 text-white">
            <p className="flex items-center gap-1.5 text-sm font-bold"><Sparkles size={16} /> موتور امتیازدهی AI</p>
            <p className="mt-1.5 text-xs leading-5 text-brand-100">
              نسخه آزمایشی.
            </p>
          </div>
        </nav>
      </aside>
    </>
  );
}
