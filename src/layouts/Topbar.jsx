import { useState } from 'react';
import { Menu, Search, Bell, Sun, Moon, ChevronDown, TriangleAlert } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Avatar } from '../ui/Bits';
import { lostRevenueAlerts, getCustomerById } from '../data/mockData';

export default function Topbar({ onMenu }) {
  const { theme, toggleTheme } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur dark:border-slate-800 dark:bg-surface-dark/80 sm:px-6">
      <button onClick={onMenu} className="btn-ghost !px-2 lg:hidden"><Menu size={20} /></button>

      <div className="relative hidden max-w-sm flex-1 sm:block">
        <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input className="input !pr-9" placeholder="جستجوی مشتری، مکالمه، معامله..." />
      </div>

      <div className="mr-auto flex items-center gap-2">
        <button onClick={toggleTheme} className="btn-ghost !px-2.5" title="تغییر پوسته">
          {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <div className="relative">
          <button onClick={() => setNotifOpen((v) => !v)} className="btn-ghost relative !px-2.5">
            <Bell size={19} />
            <span className="absolute -top-0.5 left-1 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
              {lostRevenueAlerts.length}
            </span>
          </button>
          {notifOpen && (
            <div className="absolute left-0 mt-2 w-80 card p-3 animate-fadein">
              <p className="mb-2 px-1 text-sm font-bold">هشدارهای درآمد از دست‌رفته</p>
              <div className="flex flex-col gap-2 max-h-72 overflow-y-auto scrollbar-thin">
                {lostRevenueAlerts.map((a) => {
                  const c = getCustomerById(a.customerId);
                  return (
                    <div key={a.id} className="flex items-start gap-2 rounded-xl bg-rose-50 p-2.5 dark:bg-rose-500/10">
                      <TriangleAlert size={16} className="mt-0.5 shrink-0 text-rose-500" />
                      <div className="text-xs">
                        <p className="font-semibold text-slate-700 dark:text-slate-200">{c?.name}</p>
                        <p className="mt-0.5 text-slate-500 dark:text-slate-400">{a.reason}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button onClick={() => setUserOpen((v) => !v)} className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800">
            <Avatar name="مدیر سیستم" size={34} color="#4f46e5" />
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold">مدیر سیستم</p>
              <p className="text-[11px] text-slate-400">دسترسی کامل</p>
            </div>
            <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
          </button>
          {userOpen && (
            <div className="absolute left-0 mt-2 w-48 card p-1.5 animate-fadein">
              <button className="w-full rounded-lg px-3 py-2 text-right text-sm hover:bg-slate-100 dark:hover:bg-slate-800">پروفایل من</button>
              <button className="w-full rounded-lg px-3 py-2 text-right text-sm hover:bg-slate-100 dark:hover:bg-slate-800">مدیریت تیم</button>
              <button className="w-full rounded-lg px-3 py-2 text-right text-sm text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10">خروج از حساب</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
