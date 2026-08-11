import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, MoreHorizontal, ArrowLeftRight } from 'lucide-react';
import { pipelineStages, deals as initialDeals, getCustomerById } from '../data/mockData';
import { PageHeader, Avatar, TierBadge, fmtToman, ScoreRing } from '../ui/Bits';

export default function Pipeline() {
  const [deals, setDeals] = useState(initialDeals);

  const moveDeal = (dealId, dir) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== dealId) return d;
        const idx = pipelineStages.findIndex((s) => s.id === d.stage);
        const newIdx = Math.min(pipelineStages.length - 1, Math.max(0, idx + dir));
        return { ...d, stage: pipelineStages[newIdx].id };
      })
    );
  };

  const totalOpen = deals.filter((d) => !['won', 'lost'].includes(d.stage)).reduce((s, d) => s + d.value, 0);

  return (
    <div>
      <PageHeader
        title="پایپ‌لاین فروش"
        subtitle={`ارزش کل معاملات باز: ${fmtToman(totalOpen)}`}
        actions={<button className="btn-primary text-sm"><Plus size={15} /> معامله جدید</button>}
      />

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
        {pipelineStages.map((stage) => {
          const stageDeals = deals.filter((d) => d.stage === stage.id);
          const stageValue = stageDeals.reduce((s, d) => s + d.value, 0);
          return (
            <div key={stage.id} className="w-72 shrink-0">
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: stage.color }} />
                  <p className="text-sm font-bold">{stage.name}</p>
                  <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800">{stageDeals.length}</span>
                </div>
              </div>
              <p className="mb-2 px-1 text-[11px] text-slate-400">{fmtToman(stageValue)}</p>

              <div className="flex flex-col gap-2.5 rounded-2xl bg-slate-100/60 p-2.5 dark:bg-slate-900/40" style={{ minHeight: 200 }}>
                {stageDeals.map((d) => {
                  const c = getCustomerById(d.customerId);
                  return (
                    <div key={d.id} className="card p-3">
                      <div className="mb-2 flex items-start justify-between gap-1">
                        <p className="text-sm font-semibold leading-5">{d.title}</p>
                        <button className="shrink-0 text-slate-400 hover:text-slate-600"><MoreHorizontal size={16} /></button>
                      </div>
                      <p className="mb-2 text-xs font-bold text-brand-600">{fmtToman(d.value)}</p>
                      <Link to={`/customers/${c.id}`} className="mb-2 flex items-center gap-2">
                        <Avatar name={c.name} color={c.avatarColor} size={26} />
                        <span className="text-xs">{c.name}</span>
                        <ScoreRing score={c.aiScore} size={24} stroke={3} />
                      </Link>
                      <div className="flex items-center justify-between">
                        <TierBadge tier={c.tier} />
                        <span className="text-[10px] text-slate-400">{d.updated}</span>
                      </div>
                      <div className="mt-2.5 flex items-center gap-1.5 border-t border-slate-50 pt-2 dark:border-slate-800">
                        <button onClick={() => moveDeal(d.id, -1)} className="btn-ghost flex-1 justify-center !py-1 text-[11px]">قبل <ArrowLeftRight size={11} /></button>
                        <button onClick={() => moveDeal(d.id, 1)} className="btn-ghost flex-1 justify-center !py-1 text-[11px]">بعد <ArrowLeftRight size={11} /></button>
                      </div>
                    </div>
                  );
                })}
                {stageDeals.length === 0 && <p className="p-4 text-center text-xs text-slate-400">معامله‌ای در این مرحله نیست</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
