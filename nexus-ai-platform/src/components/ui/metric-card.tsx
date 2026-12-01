import { ArrowDownRight, ArrowUpRight, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card.tsx';

export function MetricCard({ title, value, change, icon: Icon, positive = true, note }: {
  title: string; value: string; change: string; icon: typeof Zap; positive?: boolean; note: string;
}) {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute -right-5 -top-7 h-24 w-24 rounded-full bg-cyan-300/[0.05] blur-2xl" />
      <CardContent className="relative p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-400">{title}</span>
          <span className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2 text-cyan-200"><Icon size={16} /></span>
        </div>
        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <div className="text-2xl font-semibold tracking-tight text-white">{value}</div>
            <div className="mt-1 text-xs text-slate-500">{note}</div>
          </div>
          <span className={`mb-1 inline-flex items-center gap-1 text-xs ${positive ? "text-emerald-300" : "text-rose-300"}`}>
            {positive ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>} {change}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}