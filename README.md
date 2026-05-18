# NOVA — AI-native messaging MVP

A production-quality React, Tailwind, and Supabase MVP inspired by LINE, Discord, Slack, and Linear. The app ships a dark, glassmorphic, mobile-first messaging interface with optimistic chat composition, AI slash commands, public communities, and a productivity workspace panel.

## Features

- Email and Google authentication-ready Supabase client.
- Premium onboarding card with avatar upload affordance.
- Direct messages, group rooms, and public discoverable communities.
- Real-time messaging architecture hooks for Supabase Realtime.
- Typing indicators, read receipts, emoji reactions, reply threads, optimistic sends, loading skeleton styles, and toast notifications.
- AI assistant presence in every room with `/summarize`, `/translate`, and `/todo` slash commands.
- Right-side productivity panel for AI summaries, tasks, search affordances, and shared files.
- Responsive LINE-like mobile layout and Discord/Slack-like desktop layout.
- Supabase PostgreSQL schema for `users`, `chats`, `chat_members`, `messages`, `ai_summaries`, and `tasks`.

## Local development

```bash
npm install
npm run dev
```

Create `.env.local` to connect a real Supabase project:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Run `supabase/schema.sql` in your Supabase SQL editor, enable Google OAuth in Supabase Auth, create an `avatars` storage bucket, and enable Realtime for chat tables.
