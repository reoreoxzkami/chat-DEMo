import { Bot, BriefcaseBusiness, Megaphone, Sparkles, UsersRound } from 'lucide-react';
import type { ComponentType } from 'react';

export type RoomType = 'dm' | 'group' | 'public';

export interface Person {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  status: 'online' | 'focus' | 'away';
}

export interface Room {
  id: string;
  name: string;
  slug: string;
  type: RoomType;
  description: string;
  unread: number;
  members: number;
  trend: string;
  icon: ComponentType<{ className?: string }>;
  accent: string;
}

export interface Message {
  id: string;
  author: Person;
  body: string;
  time: string;
  reactions: { emoji: string; count: number }[];
  threadCount?: number;
  readBy: string[];
  isAI?: boolean;
}

export const people: Person[] = [
  { id: 'u1', name: 'Mina Chen', handle: '@mina', avatar: 'MC', status: 'online' },
  { id: 'u2', name: 'Theo Park', handle: '@theo', avatar: 'TP', status: 'focus' },
  { id: 'u3', name: 'Ari Singh', handle: '@ari', avatar: 'AS', status: 'online' },
  { id: 'u4', name: 'Nova AI', handle: '@nova', avatar: 'AI', status: 'online' },
];

export const rooms: Room[] = [
  {
    id: 'r1',
    name: 'Launch Studio',
    slug: 'launch-studio',
    type: 'group',
    description: 'Shipping the public beta, launch assets, and growth loops.',
    unread: 7,
    members: 18,
    trend: '+24%',
    icon: Sparkles,
    accent: 'from-violet-500 to-fuchsia-400',
  },
  {
    id: 'r2',
    name: 'AI Builders',
    slug: 'ai-builders',
    type: 'public',
    description: 'A discoverable community for AI product makers and prompt engineers.',
    unread: 21,
    members: 8420,
    trend: '#2 trending',
    icon: Bot,
    accent: 'from-cyan-400 to-blue-500',
  },
  {
    id: 'r3',
    name: 'Design Crit',
    slug: 'design-crit',
    type: 'public',
    description: 'Premium UI teardown, motion studies, and landing page feedback.',
    unread: 3,
    members: 3200,
    trend: '+11%',
    icon: Megaphone,
    accent: 'from-rose-400 to-orange-400',
  },
  {
    id: 'r4',
    name: 'Ops Desk',
    slug: 'ops-desk',
    type: 'group',
    description: 'Incidents, reliability, and customer escalations with AI summaries.',
    unread: 0,
    members: 9,
    trend: 'healthy',
    icon: BriefcaseBusiness,
    accent: 'from-lime-300 to-emerald-400',
  },
  {
    id: 'r5',
    name: 'Mina + Theo',
    slug: 'mina-theo',
    type: 'dm',
    description: 'Direct message with Mina and Theo.',
    unread: 2,
    members: 2,
    trend: 'typing',
    icon: UsersRound,
    accent: 'from-slate-300 to-white',
  },
];

export const messages: Message[] = [
  {
    id: 'm1',
    author: people[0],
    body: 'Morning! I dropped the launch checklist into the room. Nova, can you watch for blockers and convert owner asks into tasks?',
    time: '09:34',
    reactions: [{ emoji: '🚀', count: 6 }],
    threadCount: 3,
    readBy: ['TP', 'AS'],
  },
  {
    id: 'm2',
    author: people[3],
    body: 'I am monitoring this conversation. Current launch risks: App Store screenshots, pricing FAQ, and the community room SEO copy.',
    time: '09:35',
    reactions: [{ emoji: '✨', count: 4 }],
    readBy: ['MC', 'TP', 'AS'],
    isAI: true,
  },
  {
    id: 'm3',
    author: people[1],
    body: 'I can own the pricing FAQ by 16:00. Also we need a crisp public room page title for AI Builders.',
    time: '09:41',
    reactions: [
      { emoji: '✅', count: 2 },
      { emoji: '🧠', count: 1 },
    ],
    threadCount: 5,
    readBy: ['MC'],
  },
  {
    id: 'm4',
    author: people[2],
    body: '/summarize last 50 messages and highlight launch TODOs for design, growth, and engineering.',
    time: '09:47',
    reactions: [],
    readBy: ['MC', 'TP'],
  },
];

export const tasks = [
  { id: 't1', title: 'Finalize pricing FAQ', owner: 'Theo', status: 'In progress', due: 'Today 16:00' },
  { id: 't2', title: 'Export App Store screenshots', owner: 'Mina', status: 'Open', due: 'Tomorrow' },
  { id: 't3', title: 'Write SEO title for AI Builders', owner: 'Ari', status: 'Open', due: 'Friday' },
];

export const suggestions = [
  'I can take the SEO title and share 3 variants in 20 minutes.',
  'Nova, translate the launch recap for the JP community.',
  'Let’s move pricing FAQ review into a thread and assign Theo as owner.',
];
