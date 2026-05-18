import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  AtSign,
  Bell,
  Bot,
  CheckCheck,
  ChevronDown,
  Command,
  Compass,
  FileText,
  Hash,
  ImagePlus,
  Languages,
  LockKeyhole,
  Menu,
  MessageCircle,
  Mic,
  MoreHorizontal,
  PanelRight,
  Plus,
  Search,
  Send,
  Settings,
  ShieldCheck,
  SmilePlus,
  Sparkles,
  UserPlus,
  WandSparkles,
  X,
  Zap,
} from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { isSupabaseConfigured } from './lib/supabase';
import { messages as seedMessages, people, rooms, suggestions, tasks, type Message, type Room } from './data';

const spring = { type: 'spring', stiffness: 260, damping: 28 } as const;

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

function Avatar({ label, ai = false }: { label: string; ai?: boolean }) {
  return (
    <div
      className={cn(
        'grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-sm font-bold shadow-soft ring-1 ring-white/10',
        ai ? 'bg-gradient-to-br from-cyan-300 via-violet-400 to-fuchsia-400 text-night' : 'bg-white/10 text-white',
      )}
    >
      {label}
    </div>
  );
}

function StatusDot({ status }: { status: string }) {
  return (
    <span
      className={cn(
        'h-2.5 w-2.5 rounded-full ring-2 ring-night',
        status === 'online' && 'bg-emerald-400',
        status === 'focus' && 'bg-violet-400',
        status === 'away' && 'bg-amber-300',
      )}
    />
  );
}

function AuthOnboarding() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={spring}
      className="glass relative mx-auto hidden w-full max-w-sm overflow-hidden rounded-[2rem] p-5 lg:block"
    >
      <div className="absolute -right-20 -top-20 h-44 w-44 rounded-full bg-violet-500/30 blur-3xl" />
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">Onboarding</p>
          <h2 className="mt-1 text-xl font-bold text-white">Join Nova</h2>
        </div>
        <div className="rounded-2xl bg-emerald-400/10 p-2 text-emerald-300">
          <ShieldCheck size={20} />
        </div>
      </div>
      <div className="space-y-3">
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-night transition hover:scale-[1.01]">
          <AtSign size={17} /> Continue with email
        </button>
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/10 transition hover:bg-white/15">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-xs font-black text-night">G</span>
          Continue with Google
        </button>
      </div>
      <div className="mt-5 rounded-3xl bg-black/20 p-4 ring-1 ring-white/10">
        <div className="flex items-center gap-3">
          <button className="grid h-12 w-12 place-items-center rounded-2xl border border-dashed border-white/25 text-white/60">
            <ImagePlus size={20} />
          </button>
          <div>
            <p className="font-semibold text-white">Create your profile</p>
            <p className="text-sm text-white/50">Upload avatar, choose handle, pick communities.</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function LeftSidebar({ selected, onSelect, mobileOpen, onClose }: { selected: Room; onSelect: (room: Room) => void; mobileOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.aside
        initial={false}
        animate={{ x: mobileOpen ? 0 : 0 }}
        className={cn(
          'glass fixed inset-y-3 left-3 z-40 flex w-[calc(100%-1.5rem)] max-w-sm flex-col rounded-[2rem] p-4 md:static md:z-auto md:w-80 md:max-w-none',
          !mobileOpen && 'hidden md:flex',
        )}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 via-violet-400 to-fuchsia-400 text-night shadow-glow">
              <Sparkles size={22} />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-white">NOVA</h1>
              <p className="text-xs text-white/45">AI-native messaging</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-xl p-2 text-white/50 hover:bg-white/10 md:hidden">
            <X size={18} />
          </button>
        </div>

        <button className="mb-4 flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-left text-sm text-white/70 ring-1 ring-white/10 transition hover:bg-white/15">
          <Search size={17} />
          <span className="flex-1">Search or jump to...</span>
          <kbd className="command-kbd rounded-lg px-1.5 py-0.5 text-[10px] text-white/50">⌘K</kbd>
        </button>

        <div className="mb-4 grid grid-cols-2 gap-2">
          <button className="rounded-2xl bg-cyan-400/10 px-3 py-3 text-left text-sm font-semibold text-cyan-200 ring-1 ring-cyan-300/20 transition hover:bg-cyan-400/15">
            <Compass className="mb-2" size={18} /> Discover
          </button>
          <button className="rounded-2xl bg-violet-400/10 px-3 py-3 text-left text-sm font-semibold text-violet-200 ring-1 ring-violet-300/20 transition hover:bg-violet-400/15">
            <Plus className="mb-2" size={18} /> New room
          </button>
        </div>

        <div className="mb-2 flex items-center justify-between px-1 text-xs uppercase tracking-[0.24em] text-white/35">
          <span>Rooms & DMs</span>
          <ChevronDown size={14} />
        </div>
        <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
          {rooms.map((room) => {
            const Icon = room.icon;
            const active = selected.id === room.id;
            return (
              <motion.button
                key={room.id}
                layout
                onClick={() => {
                  onSelect(room);
                  onClose();
                }}
                className={cn(
                  'group relative flex w-full items-center gap-3 rounded-3xl p-3 text-left transition',
                  active ? 'bg-white/[0.14] ring-1 ring-white/[0.14]' : 'hover:bg-white/[0.08]',
                )}
              >
                {active && <motion.span layoutId="active-room" className="absolute inset-0 rounded-3xl bg-white/[0.08]" transition={spring} />}
                <span className={cn('relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br text-night shadow-lg', room.accent)}>
                  <Icon size={19} />
                </span>
                <span className="relative min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate font-semibold text-white">{room.name}</span>
                    {room.type === 'public' && <Hash className="text-white/35" size={13} />}
                    {room.type === 'dm' && <LockKeyhole className="text-white/35" size={13} />}
                  </span>
                  <span className="block truncate text-xs text-white/45">{room.description}</span>
                </span>
                {room.unread > 0 && <span className="relative rounded-full bg-fuchsia-400 px-2 py-0.5 text-xs font-bold text-night">{room.unread}</span>}
              </motion.button>
            );
          })}
        </div>

        <div className="mt-4 rounded-3xl bg-black/20 p-3 ring-1 ring-white/10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar label="MC" />
              <span className="absolute -bottom-0.5 -right-0.5"><StatusDot status="online" /></span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-white">Mina Chen</p>
              <p className="text-xs text-emerald-300">Online · synced</p>
            </div>
            <Settings className="text-white/40" size={18} />
          </div>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}

function MessageBubble({ message }: { message: Message }) {
  return (
    <motion.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={spring} className="group flex gap-3 px-2 py-3 sm:px-4">
      <Avatar label={message.author.avatar} ai={message.isAI} />
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <span className="font-semibold text-white">{message.author.name}</span>
          <span className="text-xs text-white/35">{message.author.handle}</span>
          <span className="text-xs text-white/30">{message.time}</span>
          {message.isAI && <span className="rounded-full bg-cyan-300/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-200 ring-1 ring-cyan-300/20">AI assistant</span>}
        </div>
        <div className={cn('rounded-[1.6rem] px-4 py-3 leading-7 text-white/[0.78] ring-1', message.isAI ? 'bg-cyan-300/[0.08] ring-cyan-200/15' : 'bg-white/[0.07] ring-white/10')}>
          {message.body}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-white/45">
          {message.reactions.map((reaction) => (
            <button key={reaction.emoji} className="rounded-full bg-white/[0.08] px-2.5 py-1 ring-1 ring-white/10 transition hover:bg-white/12">
              {reaction.emoji} {reaction.count}
            </button>
          ))}
          <button className="rounded-full bg-white/5 px-2.5 py-1 ring-1 ring-white/[0.08] transition hover:bg-white/10"><SmilePlus size={13} /></button>
          {message.threadCount && <button className="font-medium text-cyan-200 hover:text-cyan-100">{message.threadCount} replies</button>}
          <span className="ml-auto flex items-center gap-1 opacity-0 transition group-hover:opacity-100"><CheckCheck size={14} /> Read by {message.readBy.join(', ')}</span>
        </div>
      </div>
    </motion.article>
  );
}

function Composer({ onSend }: { onSend: (body: string) => void }) {
  const [value, setValue] = useState('');
  const slashCommand = value.startsWith('/');

  function submit(event: FormEvent) {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue('');
  }

  return (
    <div className="border-t border-white/10 bg-night/35 p-3 backdrop-blur-xl sm:p-4">
      {slashCommand && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-3 grid gap-2 rounded-3xl bg-black/30 p-3 ring-1 ring-white/10 sm:grid-cols-3">
          {['/summarize', '/translate', '/todo'].map((command) => (
            <button key={command} className="rounded-2xl bg-white/[0.08] px-3 py-2 text-left text-sm font-semibold text-white transition hover:bg-white/12">
              {command}<span className="block text-xs font-normal text-white/45">Run Nova AI action</span>
            </button>
          ))}
        </motion.div>
      )}
      <form onSubmit={submit} className="glass flex items-end gap-2 rounded-[1.7rem] p-2">
        <button type="button" className="rounded-2xl p-3 text-white/55 transition hover:bg-white/10 hover:text-white"><Plus size={19} /></button>
        <textarea
          value={value}
          onChange={(event) => setValue(event.target.value)}
          rows={1}
          placeholder="Message Launch Studio, ask Nova, or type /summarize..."
          className="max-h-36 min-h-11 flex-1 resize-none bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/35"
        />
        <button type="button" className="hidden rounded-2xl p-3 text-white/55 transition hover:bg-white/10 hover:text-white sm:block"><Mic size={19} /></button>
        <button type="submit" className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-night shadow-lg transition hover:scale-105">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}

function ChatPane({ room, onOpenSidebar }: { room: Room; onOpenSidebar: () => void }) {
  const RoomIcon = room.icon;
  const [chatMessages, setChatMessages] = useState(seedMessages);
  const [toast, setToast] = useState('');

  const typing = useMemo(() => people.filter((person) => person.status !== 'away').slice(0, 2), []);

  function handleSend(body: string) {
    const optimistic: Message = {
      id: crypto.randomUUID(),
      author: people[0],
      body,
      time: 'Now',
      reactions: [],
      readBy: ['You'],
    };
    setChatMessages((current) => [...current, optimistic]);
    if (body.startsWith('/')) {
      setToast(`Nova queued ${body.split(' ')[0]} command`);
      window.setTimeout(() => setToast(''), 2600);
    }
  }

  return (
    <main className="glass flex min-w-0 flex-1 flex-col overflow-hidden rounded-none md:rounded-[2rem]">
      <header className="flex items-center gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
        <button onClick={onOpenSidebar} className="rounded-2xl p-2 text-white/60 hover:bg-white/10 md:hidden"><Menu size={21} /></button>
        <div className={cn('grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-night', room.accent)}>
          <RoomIcon size={20} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-lg font-bold text-white">{room.name}</h2>
            <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-300/20">Live</span>
          </div>
          <p className="truncate text-sm text-white/45">{room.description}</p>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <button className="rounded-2xl bg-white/[0.08] p-3 text-white/60 ring-1 ring-white/10 transition hover:bg-white/12"><UserPlus size={18} /></button>
          <button className="rounded-2xl bg-white/[0.08] p-3 text-white/60 ring-1 ring-white/10 transition hover:bg-white/12"><Bell size={18} /></button>
        </div>
        <button className="rounded-2xl bg-white/[0.08] p-3 text-white/60 ring-1 ring-white/10 transition hover:bg-white/12 lg:hidden"><PanelRight size={18} /></button>
      </header>

      <div className="border-b border-white/10 px-4 py-3 sm:px-5">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {suggestions.map((suggestion) => (
            <button key={suggestion} onClick={() => handleSend(suggestion)} className="shrink-0 rounded-full bg-violet-300/10 px-3 py-2 text-xs font-medium text-violet-100 ring-1 ring-violet-200/15 transition hover:bg-violet-300/15">
              <WandSparkles className="mr-1 inline" size={13} /> {suggestion}
            </button>
          ))}
        </div>
      </div>

      <section className="min-h-0 flex-1 overflow-y-auto px-2 py-2">
        <div className="mx-auto mb-4 mt-2 max-w-xl rounded-3xl bg-white/[0.07] p-4 text-center ring-1 ring-white/10">
          <p className="text-sm font-semibold text-white">Welcome to #{room.slug}</p>
          <p className="mt-1 text-xs text-white/45">Infinite history, reply threads, reactions, read receipts, and AI slash commands are ready for production wiring.</p>
        </div>
        <div className="mx-auto max-w-4xl">
          <div className="mb-2 flex items-center justify-center gap-2 text-xs text-white/35">
            <span className="h-px flex-1 bg-white/10" /> Today <span className="h-px flex-1 bg-white/10" />
          </div>
          {chatMessages.map((message) => <MessageBubble key={message.id} message={message} />)}
          <div className="flex items-center gap-2 px-4 pb-4 pt-2 text-sm text-white/45">
            <span className="flex -space-x-2">{typing.map((person) => <span key={person.id} className="grid h-6 w-6 place-items-center rounded-full bg-white/10 text-[10px] ring-2 ring-night">{person.avatar}</span>)}</span>
            <span>Mina and Theo are typing</span>
            <span className="flex gap-1"><i className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/45" /><i className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/45 [animation-delay:120ms]" /><i className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/45 [animation-delay:240ms]" /></span>
          </div>
        </div>
      </section>
      <Composer onSend={handleSend} />

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 20, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 20, x: '-50%' }} className="fixed bottom-24 left-1/2 z-50 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-night shadow-soft">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function RightPanel() {
  return (
    <aside className="glass hidden w-96 flex-col overflow-hidden rounded-[2rem] p-4 xl:flex">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/35">Workspace</p>
          <h2 className="text-xl font-bold text-white">AI command center</h2>
        </div>
        <button className="rounded-2xl bg-white/[0.08] p-3 text-white/60 ring-1 ring-white/10"><MoreHorizontal size={18} /></button>
      </div>

      <div className="rounded-[1.75rem] bg-gradient-to-br from-cyan-300/15 to-violet-400/15 p-4 ring-1 ring-white/10">
        <div className="mb-3 flex items-center gap-2 text-cyan-100">
          <Bot size={18} /> <span className="font-semibold">Nova summary</span>
        </div>
        <p className="text-sm leading-6 text-white/70">Launch is on track. Main blockers are pricing FAQ copy, App Store screenshots, and SEO metadata for public community pages.</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10"><b className="block text-lg text-white">3</b><span className="text-white/40">Tasks</span></div>
          <div className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10"><b className="block text-lg text-white">12</b><span className="text-white/40">Files</span></div>
          <div className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10"><b className="block text-lg text-white">94%</b><span className="text-white/40">Read</span></div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button className="rounded-2xl bg-white/[0.08] px-3 py-3 text-left text-sm font-semibold text-white ring-1 ring-white/10 transition hover:bg-white/12"><Languages className="mb-2 text-cyan-200" size={18} />Translate</button>
        <button className="rounded-2xl bg-white/[0.08] px-3 py-3 text-left text-sm font-semibold text-white ring-1 ring-white/10 transition hover:bg-white/12"><FileText className="mb-2 text-violet-200" size={18} />Summarize</button>
      </div>

      <div className="mt-5 min-h-0 flex-1 overflow-y-auto pr-1">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-white">Extracted tasks</h3>
          <button className="text-xs font-semibold text-cyan-200">Sync to Linear</button>
        </div>
        <div className="space-y-3">
          {tasks.map((task) => (
            <motion.div whileHover={{ y: -2 }} key={task.id} className="rounded-3xl bg-white/[0.07] p-4 ring-1 ring-white/10">
              <div className="mb-3 flex items-start justify-between gap-3">
                <p className="font-semibold text-white">{task.title}</p>
                <span className="rounded-full bg-white/[0.08] px-2 py-1 text-[11px] text-white/55">{task.status}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-white/45">
                <span>{task.owner}</span>
                <span>{task.due}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-5">
          <h3 className="mb-3 font-semibold text-white">Shared files</h3>
          {['Launch checklist.pdf', 'app-store-screens.zip', 'seo-keywords.csv'].map((file) => (
            <div key={file} className="mb-2 flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3 text-sm text-white/65 ring-1 ring-white/[0.08]">
              <FileText size={16} /> {file}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function MobileTabBar() {
  return (
    <nav className="glass fixed inset-x-3 bottom-3 z-30 flex items-center justify-around rounded-[1.6rem] p-2 md:hidden">
      {[MessageCircle, Compass, Command, Bell].map((Icon, index) => (
        <button key={index} className={cn('rounded-2xl p-3', index === 0 ? 'bg-white text-night' : 'text-white/55')}><Icon size={19} /></button>
      ))}
    </nav>
  );
}

export default function App() {
  const [selectedRoom, setSelectedRoom] = useState(rooms[0]);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative h-screen overflow-hidden bg-night bg-radial-violet text-white">
      <div className="absolute inset-0 bg-radial-cyan" />
      <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-[120px]" />
      <div className="relative flex h-full gap-3 p-0 md:p-3">
        <LeftSidebar selected={selectedRoom} onSelect={setSelectedRoom} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="hidden items-center justify-between rounded-[1.6rem] border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-xl md:flex">
            <div className="flex items-center gap-2 text-sm text-white/50">
              <Zap size={16} className="text-emerald-300" />
              {isSupabaseConfigured ? 'Supabase realtime connected' : 'Demo mode · add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY'}
            </div>
            <div className="flex items-center gap-2 text-xs text-white/45">
              <kbd className="command-kbd rounded-lg px-2 py-1">⌘</kbd><kbd className="command-kbd rounded-lg px-2 py-1">K</kbd>
              <span>Command palette</span>
              <button className="ml-3 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white transition hover:bg-white/15">Share room <ArrowUp className="inline" size={13} /></button>
            </div>
          </div>
          <div className="flex min-h-0 flex-1 gap-3 pb-20 md:pb-0">
            <ChatPane room={selectedRoom} onOpenSidebar={() => setMobileOpen(true)} />
            <RightPanel />
          </div>
        </div>
        <AuthOnboarding />
      </div>
      <MobileTabBar />
    </div>
  );
}
