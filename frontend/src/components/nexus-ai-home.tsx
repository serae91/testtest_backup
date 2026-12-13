import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Bell,
  BrainCircuit,
  ChevronDown,
  Command,
  FileClock,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Menu,
  MessageSquare,
  MoreHorizontal,
  Plug,
  Search,
  Settings,
  ShieldCheck,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Overview } from '@/components/workspace/overview.tsx';
import { Playground } from '@/components/workspace/playground.tsx';
import { SimplePage } from '@/components/simple-page.tsx';
import { useAuth } from '@/contexts/AuthContext.tsx';
import { UserRole } from '@/types/auth.ts';

export type Page =
  'Overview'
  | 'AI Playground'
  | 'Models & Providers'
  | 'Request History'
  | 'MCP & Tools'
  | 'Identity & Access'
  | 'Observability'
  | 'Settings';

const navGroups: { label: string; items: { name: Page; icon: typeof LayoutDashboard; tag?: string }[] }[] = [
  {
    label: 'WORKSPACE', items: [
      {name: 'Overview' as Page, icon: LayoutDashboard},
      {name: 'AI Playground' as Page, icon: MessageSquare},
      {name: 'Models & Providers' as Page, icon: BrainCircuit},
      {name: 'Request History' as Page, icon: FileClock},
    ]
  },
  {
    label: 'PLATFORM', items: [
      {name: 'MCP & Tools' as Page, icon: Plug, tag: 'SOON'},
      {name: 'Identity & Access' as Page, icon: ShieldCheck, tag: 'SOON'},
      {name: 'Observability' as Page, icon: Activity, tag: 'SOON'},
    ]
  },
];

export default function NexusAiHome() {
  const [page, setPage] = useState<Page>('Overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const {isLoading, getFullName, getInitials, logout, user} = useAuth();

  useEffect(() => {
    if (!userMenuOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (!userMenuRef.current?.contains(event.target as Node)) setUserMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [userMenuOpen]);

  const handleMenuAction = (action: () => void | Promise<void>) => {
    setUserMenuOpen(false);
    void action();
  };

  const pageContent = useMemo(() => page === 'Overview' ? <Overview/> : page === 'AI Playground' ? <Playground/> :
    <SimplePage page={ page }/>, [page]);
  const sidebar = <div className="flex h-full flex-col">
    <div className="flex h-[76px] items-center gap-3 border-b border-white/[0.07] px-5">
      <div
        className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-200 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/10">
        <Command size={ 19 }/></div>
      <div>
        <div className="text-sm font-semibold tracking-wide text-white">NEXUS<span className="text-cyan-300">.</span>
        </div>
        <div className="text-[10px] tracking-[0.18em] text-slate-500">AI PLATFORM</div>
      </div>
      <button onClick={ () => setMobileOpen(false) } className="ml-auto text-slate-500 lg:hidden"><X size={ 18 }/>
      </button>
    </div>
    <div className="px-3 pt-5">
      <button
        className="flex w-full items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5 text-left text-xs text-slate-400">
        <span
          className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-400/15 text-[10px] font-bold text-violet-200">AC</span><span
        className="min-w-0 flex-1"><span
        className="block truncate font-medium text-slate-200">Acme Corporation</span><span
        className="text-[10px] text-slate-500">Free workspace</span></span><ChevronDown size={ 14 }/></button>
    </div>
    <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6">{ navGroups.map(group => <div key={ group.label }>
      <div className="mb-2 px-3 text-[9px] font-semibold tracking-[0.18em] text-slate-600">{ group.label }</div>
      <div className="space-y-1">{ group.items.map(item => <button key={ item.name } onClick={ () => {
        setPage(item.name);
        setMobileOpen(false);
      } }
                                                                   className={ `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] transition ${ page === item.name ? 'bg-cyan-300/[0.11] font-medium text-cyan-200' : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200' }` }>
        <item.icon size={ 17 }/>
        <span className="flex-1">{ item.name }</span>{ item.tag && <span
          className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[8px] tracking-wider text-slate-500">{ item.tag }</span> }
      </button>) }</div>
    </div>) }</nav>
    <div className="border-t border-white/[0.07] p-3">
      <button onClick={ () => setPage('Settings') }
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs text-slate-400 hover:bg-white/[0.04]">
        <LifeBuoy size={ 16 }/> Help & support
      </button>
      <div className="mt-2 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-300 to-cyan-300 text-xs font-semibold text-slate-950">{ getInitials() }
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-xs font-medium text-slate-200">{ getFullName() }</div>
          <div className="text-[10px] text-slate-500">Administrator</div>
        </div>
        <MoreHorizontal size={ 16 } className="text-slate-500"/></div>
    </div>
  </div>;

  if (isLoading) {
    return <div style={ {padding: '2rem'} }>Initializing session...</div>;
  }

  return <div className="min-h-screen bg-[#090d18] text-slate-200">
    <aside
      className="fixed inset-y-0 left-0 z-30 hidden w-[252px] border-r border-white/[0.07] bg-[#0c1220] lg:block">{ sidebar }</aside>
    { mobileOpen && <div className="fixed inset-0 z-40 bg-black/70 lg:hidden" onClick={ () => setMobileOpen(false) }>
        <aside className="h-full w-[280px] bg-[#0c1220]" onClick={ e => e.stopPropagation() }>{ sidebar }</aside>
    </div> }
    <div className="lg:pl-[252px]">
      <header
        className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#090d18]/90 px-4 backdrop-blur-xl sm:px-7">
        <div className="flex items-center gap-3"><Button variant="ghost" size="icon" className="lg:hidden"
                                                         onClick={ () => setMobileOpen(true) }><Menu
          size={ 19 }/></Button>
          <div className="hidden items-center gap-2 text-xs text-slate-500 sm:flex"><span>Workspace</span><span>/</span><span
            className="text-slate-300">{ page }</span></div>
          <div className="relative sm:hidden"><span className="text-sm font-semibold text-white">NEXUS<span
            className="text-cyan-300">.</span></span></div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative hidden md:block"><Search size={ 14 }
                                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"/><input
            value={ search } onChange={ e => setSearch(e.target.value) } placeholder="Search anything..."
            className="h-9 w-52 rounded-xl border border-white/[0.08] bg-white/[0.03] pl-9 pr-12 text-xs text-slate-200 outline-none placeholder:text-slate-600 focus:border-cyan-300/30"/><kbd
            className="absolute right-2.5 top-2 rounded border border-white/10 px-1 text-[9px] text-slate-600">⌘ K</kbd>
          </div>
          <Button variant="ghost" size="icon" className="relative"><Bell size={ 17 }/><span
            className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan-300"/></Button>
          <div className="hidden h-7 w-px bg-white/10 sm:block"/>
          <div className="relative" ref={ userMenuRef }>
            <button className="flex items-center gap-2" aria-haspopup="menu" aria-expanded={ userMenuOpen }
                    onClick={ () => setUserMenuOpen(open => !open) }><span
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-300 to-cyan-300 text-[10px] font-bold text-slate-950">{ getInitials() }</span><ChevronDown
              size={ 13 } className="hidden text-slate-500 sm:block"/></button>
            { userMenuOpen && <div role="menu"
                                   className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-white/[0.08] bg-[#0c1220] p-1 shadow-xl shadow-black/40">
              <button role="menuitem" onClick={ () => handleMenuAction(logout) }
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-slate-300 hover:bg-white/[0.06]">
                <LogOut size={ 14 }/> Logout
              </button>
              <button role="menuitem" onClick={ () => handleMenuAction(() => navigate('/settings')) }
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-slate-300 hover:bg-white/[0.06]">
                <Settings size={ 14 }/> Settings
              </button>
              { user?.role === UserRole.ADMIN && <button role="menuitem"
                                                         onClick={ () => handleMenuAction(() => navigate('/admin-settings')) }
                                                         className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-slate-300 hover:bg-white/[0.06]">
                <ShieldCheck size={ 14 }/> Admin settings
              </button> }
            </div> }
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 sm:py-8">{ pageContent }
        <footer
          className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-5 text-[10px] text-slate-600 sm:flex-row">
          <span>© 2026 Nexus AI Platform · Portfolio Edition</span><span className="flex items-center gap-2"><span
          className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> All services operational <span>·</span> v0.1.0</span>
        </footer>
      </main>
    </div>
  </div>;
}