import { useState } from 'react';
import { Button } from '@/components/ui/button.tsx';
import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  Cpu,
  ExternalLink,
  Gauge,
  MessageSquare,
  MoreHorizontal,
  Plug,
  Plus,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.tsx';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Badge } from '@/components/ui/badge.tsx';
import { MetricCard } from '@/components/ui/metric-card.tsx';
import { useAuth } from '@/contexts/AuthContext.tsx';

const chartData = [
  {day: 'Mon', requests: 820, tokens: 42}, {day: 'Tue', requests: 1120, tokens: 58},
  {day: 'Wed', requests: 960, tokens: 49}, {day: 'Thu', requests: 1480, tokens: 73},
  {day: 'Fri', requests: 1260, tokens: 64}, {day: 'Sat', requests: 1720, tokens: 88},
  {day: 'Sun', requests: 1540, tokens: 79},
];
const requests = [
  {
    id: 'req_8f2a91',
    prompt: 'Summarize Q4 customer feedback',
    model: 'gpt-4.1-mini',
    time: '2 min ago',
    tokens: '1,248',
    status: 'Success'
  },
  {
    id: 'req_7c1d04',
    prompt: 'Generate SQL for monthly revenue',
    model: 'gpt-4.1-mini',
    time: '18 min ago',
    tokens: '864',
    status: 'Success'
  },
  {
    id: 'req_6b9e32',
    prompt: 'Explain deployment failure logs',
    model: 'gpt-4.1-mini',
    time: '34 min ago',
    tokens: '2,104',
    status: 'Success'
  },
  {
    id: 'req_5a3f18',
    prompt: 'Classify incoming support tickets',
    model: 'gpt-4.1-mini',
    time: '1 hr ago',
    tokens: '—',
    status: 'Failed'
  },
];

export function Overview() {
  const {getShortName} = useAuth();
  const [range, setRange] = useState('Last 7 days');
  return <>
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-slate-500"><span>Workspace</span><span>/</span><span
          className="text-slate-300">Overview</span></div>
        <h1
          className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"> { `Good evening, ${ getShortName() }` }
          <span>✦</span></h1><p className="mt-1 text-sm text-slate-400">Here&apos;s what&apos;s happening across your AI
        platform.</p></div>
      <div className="flex items-center gap-2"><select value={ range } onChange={ e => setRange(e.target.value) }
                                                       className="h-10 rounded-xl border border-white/10 bg-[#111827] px-3 text-sm text-slate-300 outline-none focus:border-cyan-300/50">
        <option>Last 7 days</option>
        <option>Last 30 days</option>
        <option>Today</option>
      </select><Button size="sm"><Plus size={ 15 }/> New playground</Button></div>
    </div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard title="Total requests" value="12,486" change="+12.8%" icon={ Zap } note="vs. previous period"/>
      <MetricCard title="Token usage" value="2.4M" change="+8.2%" icon={ Cpu } note="1.8M input · 0.6M output"/>
      <MetricCard title="Estimated cost" value="$48.32" change="-4.3%" icon={ Gauge } positive={ false }
                  note="Across all providers"/>
      <MetricCard title="Success rate" value="99.2%" change="+0.6%" icon={ Activity } note="124 requests failed"/>
    </div>
    <div className="mt-4 grid gap-4 xl:grid-cols-[1.65fr_1fr]">
      <Card>
        <CardHeader>
          <div><CardTitle>API usage</CardTitle><p className="mt-1 text-xs text-slate-500">Request volume over time</p>
          </div>
          <Button variant="ghost" size="icon"><MoreHorizontal size={ 18 }/></Button></CardHeader>
        <CardContent className="h-[270px] px-2 pb-4">
          <ResponsiveContainer width="100%" height="100%"><AreaChart data={ chartData } margin={ {
            top: 10,
            right: 14,
            left: -18,
            bottom: 0
          } }>
            <defs>
              <linearGradient id="usageGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#67e8f9" stopOpacity={ 0.28 }/>
                <stop offset="95%" stopColor="#67e8f9" stopOpacity={ 0 }/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#ffffff" strokeOpacity={ 0.06 } vertical={ false }/>
            <XAxis dataKey="day" tick={ {fill: '#64748b', fontSize: 11} } axisLine={ false } tickLine={ false }
                   dy={ 10 }/>
            <YAxis tick={ {fill: '#64748b', fontSize: 11} } axisLine={ false } tickLine={ false }/>
            <Tooltip contentStyle={ {
              background: '#0f172a',
              border: '1px solid #263449',
              borderRadius: 12,
              color: '#e2e8f0'
            } }/>
            <Area type="monotone" dataKey="requests" stroke="#67e8f9" strokeWidth={ 2.5 } fill="url(#usageGradient)"/>
          </AreaChart></ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div><CardTitle>System health</CardTitle><p className="mt-1 text-xs text-slate-500">Live service status</p>
          </div>
          <Badge><span className="h-1.5 w-1.5 rounded-full bg-emerald-300"/> All systems
            operational</Badge></CardHeader>
        <CardContent className="space-y-4 pt-3">
          { [['AI Gateway', 'Operational', '99.98%'], ['PostgreSQL', 'Operational', '12 ms'], ['OpenAI API', 'Operational', '842 ms'], ['MCP Runtime', 'Not configured', '—']].map(([name, status, detail]) =>
            <div key={ name }
                 className="flex items-center justify-between border-b border-white/[0.06] pb-3 last:border-0 last:pb-0">
              <div className="flex items-center gap-3"><span
                className={ `h-2 w-2 rounded-full ${ status === 'Operational' ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]' : 'bg-slate-600' }` }/><span
                className="text-sm text-slate-300">{ name }</span></div>
              <div className="text-right">
                <div
                  className={ `text-xs ${ status === 'Operational' ? 'text-emerald-300' : 'text-slate-500' }` }>{ status }</div>
                <div className="mt-0.5 text-[11px] text-slate-500">{ detail }</div>
              </div>
            </div>) }
        </CardContent>
      </Card>
    </div>
    <div className="mt-4 grid gap-4 xl:grid-cols-[1.5fr_1fr]">
      <Card>
        <CardHeader>
          <div><CardTitle>Recent AI requests</CardTitle><p className="mt-1 text-xs text-slate-500">Latest activity
            across your workspace</p></div>
          <Button variant="ghost" size="sm">View all <ExternalLink size={ 13 }/></Button></CardHeader>
        <CardContent className="pt-1">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead className="text-[10px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="pb-3 font-medium">Request</th>
                <th className="pb-3 font-medium">Model</th>
                <th className="pb-3 font-medium">Tokens</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
              </thead>
              <tbody>{ requests.map(r => <tr key={ r.id } className="border-t border-white/[0.06]">
                <td className="py-3 pr-3">
                  <div className="font-medium text-slate-200">{ r.prompt }</div>
                  <div className="mt-1 font-mono text-[10px] text-slate-500">{ r.id } · { r.time }</div>
                </td>
                <td className="py-3 text-slate-400">{ r.model }</td>
                <td className="py-3 text-slate-300">{ r.tokens }</td>
                <td className="py-3"><span
                  className={ `rounded-full px-2 py-1 text-[10px] ${ r.status === 'Success' ? 'bg-emerald-400/10 text-emerald-300' : 'bg-rose-400/10 text-rose-300' }` }>{ r.status }</span>
                </td>
              </tr>) }</tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div><CardTitle>Quick actions</CardTitle><p className="mt-1 text-xs text-slate-500">Jump back into your
            workflow</p></div>
        </CardHeader>
        <CardContent className="space-y-2">
          { ([{
            title: 'Open AI Playground',
            desc: 'Test prompts and models',
            icon: MessageSquare
          }, {
            title: 'Configure provider',
            desc: 'Manage your LLM connection',
            icon: BrainCircuit
          }, {title: 'Explore MCP tools', desc: 'Connect external capabilities', icon: Plug}] as const).map(({
                                                                                                               title,
                                                                                                               desc,
                                                                                                               icon: Icon
                                                                                                             }) =>
            <button key={ title }
                    className="group flex w-full items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-left transition hover:border-cyan-300/20 hover:bg-cyan-300/[0.04]">
              <span className="rounded-lg bg-white/[0.06] p-2 text-cyan-200"><Icon size={ 16 }/></span><span
              className="min-w-0 flex-1"><span
              className="block text-xs font-medium text-slate-200">{ title }</span><span
              className="mt-1 block text-[11px] text-slate-500">{ desc }</span></span><ArrowUpRight size={ 14 }
                                                                                                    className="text-slate-600 group-hover:text-cyan-200"/>
            </button>) }
        </CardContent>
      </Card>
    </div>
  </>;
}