import {
  Activity,
  Boxes,
  BrainCircuit,
  FileClock,
  LayoutDashboard,
  MessageSquare,
  Plug,
  Settings2,
  ShieldCheck
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card.tsx';
import { Badge } from '@/components/ui/badge.tsx';
import type { Page } from '@/components/nexus-ai-home.tsx';

export function SimplePage({page}: { page: Page }) {
  const descriptions: Record<Page, string> = {
    'Models & Providers': 'Configure model providers and manage available LLMs.',
    'Request History': 'Inspect prompts, responses, latency and token usage.',
    'MCP & Tools': 'Register MCP servers, discover tools and manage execution permissions.',
    'Identity & Access': 'Manage users, roles and platform permissions.',
    'Observability': 'Monitor traces, metrics, logs and service health.',
    'Settings': 'Manage workspace preferences and platform configuration.',
    'Overview': 'Your AI platform at a glance.',
    'AI Playground': 'Experiment with AI models.'
  };
  const iconMap: Record<Page, typeof Boxes> = {
    'Models & Providers': BrainCircuit,
    'Request History': FileClock,
    'MCP & Tools': Plug,
    'Identity & Access': ShieldCheck,
    'Observability': Activity,
    'Settings': Settings2,
    'Overview': LayoutDashboard,
    'AI Playground': MessageSquare
  };
  const Icon = iconMap[page];
  return <div>
    <div className="mb-2 text-xs text-slate-500">Workspace / { page }</div>
    <div className="flex items-center gap-3"><span
      className="rounded-2xl border border-cyan-300/15 bg-cyan-300/10 p-3 text-cyan-200"><Icon size={ 22 }/></span>
      <div><h1 className="text-3xl font-semibold text-white">{ page }</h1><p
        className="mt-1 text-sm text-slate-400">{ descriptions[page] }</p></div>
    </div>
    <Card className="mt-8 border-dashed"><CardContent
      className="flex min-h-64 flex-col items-center justify-center text-center">
      <div className="rounded-2xl bg-white/[0.05] p-4 text-slate-400"><Boxes size={ 25 }/></div>
      <h2 className="mt-4 text-base font-semibold text-slate-200">Your { page.toLowerCase() } workspace</h2><p
      className="mt-2 max-w-md text-sm leading-6 text-slate-500">This section is scaffolded and ready for the next
      implementation step. Connect it to your Spring Boot API when the backend module is available.</p><Badge
      className="mt-4">Coming in next phase</Badge></CardContent></Card></div>;
}