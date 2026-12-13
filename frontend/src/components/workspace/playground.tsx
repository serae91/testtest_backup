import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.tsx';
import { Bot, Send, Settings2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button.tsx';
import { useAuth } from '@/contexts/AuthContext.tsx';
import { askLlm } from '@/api/llm-api.ts';

export function Playground() {
  const {getShortName} = useAuth();
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([{
    role: 'assistant',
    text: `Hi ${ getShortName() }! I'm your Nexus AI assistant. Ask me anything, or try a prompt to explore the platform.`
  }]);
  const [model, setModel] = useState('gpt-4.1-mini');
  const [sent, setSent] = useState(false);
  const send = async () => {
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt) return;
    const answer = await askLlm(trimmedPrompt);
    setMessages(m => [...m, {role: 'user', text: trimmedPrompt}, {role: 'assistant', text: 'answer'}]);
    setPrompt('');
    setSent(true);
  };
  return <div className="space-y-5">
    <div>
      <div className="mb-2 text-xs text-slate-500">Workspace / AI Playground</div>
      <h1 className="text-3xl font-semibold text-white">AI Playground</h1><p
      className="mt-1 text-sm text-slate-400">Experiment with models, prompts and parameters.</p></div>
    <div className="grid gap-4 xl:grid-cols-[1fr_280px]"><Card className="flex min-h-[590px] flex-col">
      <div className="flex items-center justify-between border-b border-white/[0.07] p-4">
        <div className="flex items-center gap-2"><span className="rounded-lg bg-cyan-300/10 p-2 text-cyan-200"><Sparkles
          size={ 16 }/></span>
          <div>
            <div className="text-sm font-medium text-white">New conversation</div>
            <div className="text-[11px] text-slate-500">Responses are not connected to a provider yet</div>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={ () => setMessages([{
          role: 'assistant',
          text: 'New conversation started. What would you like to explore?'
        }]) }>New chat</Button></div>
      <div className="flex-1 space-y-4 overflow-y-auto p-5">{ messages.map((m, i) => <div key={ i }
                                                                                          className={ `flex gap-3 ${ m.role === 'user' ? 'justify-end' : '' }` }>{ m.role === 'assistant' &&
          <span className="h-8 w-8 shrink-0 rounded-xl bg-cyan-300/10 p-2 text-cyan-200"><Bot size={ 16 }/></span> }
        <div
          className={ `max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-6 ${ m.role === 'user' ? 'bg-cyan-300 text-slate-950' : 'border border-white/[0.07] bg-white/[0.04] text-slate-300' }` }>{ m.text }</div>
      </div>) }</div>
      <div className="border-t border-white/[0.07] p-4">
        <div
          className="flex items-end gap-2 rounded-2xl border border-white/10 bg-[#0b1220] p-2 focus-within:border-cyan-300/40">
          <textarea value={ prompt } onChange={ e => setPrompt(e.target.value) } onKeyDown={ e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          } } placeholder="Message Nexus AI..." rows={ 2 }
                    className="max-h-32 min-h-[52px] flex-1 resize-none bg-transparent px-2 py-2 text-sm text-slate-200 outline-none placeholder:text-slate-600"/><Button
          size="icon" onClick={ send } aria-label="Send message"><Send size={ 16 }/></Button></div>
        <div className="mt-2 flex justify-between text-[10px] text-slate-600"><span>Enter to send · Shift + Enter for newline</span><span>{ sent ? 'Preview mode' : 'AI can make mistakes' }</span>
        </div>
      </div>
    </Card><Card className="h-fit"><CardHeader><CardTitle>Configuration</CardTitle><Settings2 size={ 16 }
                                                                                              className="text-slate-500"/></CardHeader><CardContent
      className="space-y-4"><label className="block text-xs text-slate-400">Model<select value={ model }
                                                                                         onChange={ e => setModel(e.target.value) }
                                                                                         className="mt-2 h-10 w-full rounded-xl border border-white/10 bg-[#0b1220] px-3 text-sm text-slate-200 outline-none">
      <option>gpt-4.1-mini</option>
      <option>gpt-4.1</option>
      <option>o4-mini</option>
    </select></label>
      <div>
        <div className="mb-2 flex justify-between text-xs text-slate-400"><span>Temperature</span><span>0.7</span></div>
        <input type="range" min="0" max="2" step=".1" defaultValue=".7" className="w-full accent-cyan-300"/></div>
      <div>
        <div className="mb-2 flex justify-between text-xs text-slate-400">
          <span>Max output tokens</span><span>2,048</span></div>
        <input type="range" min="256" max="4096" step="256" defaultValue="2048" className="w-full accent-cyan-300"/>
      </div>
      <div className="rounded-xl border border-cyan-300/10 bg-cyan-300/[0.05] p-3">
        <div className="flex items-center gap-2 text-xs font-medium text-cyan-200"><Sparkles size={ 13 }/> System prompt
        </div>
        <p className="mt-2 text-xs leading-5 text-slate-400">You are a helpful AI assistant for the Nexus platform.</p>
      </div>
    </CardContent></Card></div>
  </div>;
}