import { useState } from 'react';
import { ArrowLeft, Command, ShieldCheck, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import UserTable from '@/components/admin-settings/user-table/user-table.tsx';

type AdminTab = 'Users';

const tabs: { name: AdminTab; icon: typeof Users }[] = [
  {name: 'Users', icon: Users},
];

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState<AdminTab>('Users');
  const navigate = useNavigate();

  return <div className="min-h-screen bg-[#090d18] text-slate-200">
    <header
      className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#090d18]/90 px-4 backdrop-blur-xl sm:px-7">
      <div className="flex items-center gap-3">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-200 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/10">
          <Command size={ 19 }/></div>
        <div className="text-sm font-semibold tracking-wide text-white">NEXUS<span className="text-cyan-300">.</span>
        </div>
        <div className="hidden items-center gap-2 text-xs text-slate-500 sm:flex"><span>Admin</span><span>/</span><span
          className="text-slate-300">Settings</span></div>
      </div>
      <Button variant="outline" size="sm" onClick={ () => navigate('/home') }><ArrowLeft size={ 14 }/> Back to
        workspace</Button>
    </header>
    <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 sm:py-8">
      <div className="mb-8 flex items-center gap-3"><span
        className="rounded-2xl border border-cyan-300/15 bg-cyan-300/10 p-3 text-cyan-200"><ShieldCheck
        size={ 22 }/></span>
        <div><h1 className="text-3xl font-semibold text-white">Admin settings</h1><p
          className="mt-1 text-sm text-slate-400">Manage users and platform administration.</p></div>
      </div>
      <div className="mb-6 flex gap-1 border-b border-white/[0.07]">{ tabs.map(tab => <button key={ tab.name }
                                                                                            onClick={ () => setActiveTab(tab.name) }
                                                                                            className={ `-mb-px flex items-center gap-2 border-b-2 px-4 py-2.5 text-[13px] transition ${ activeTab === tab.name ? 'border-cyan-300 font-medium text-cyan-200' : 'border-transparent text-slate-400 hover:text-slate-200' }` }>
        <tab.icon size={ 16 }/>{ tab.name }
      </button>) }</div>
      { activeTab === 'Users' && <UserTable/> }
    </main>
  </div>;
}