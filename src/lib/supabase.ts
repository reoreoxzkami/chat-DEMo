import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
      realtime: {
        params: {
          eventsPerSecond: 12,
        },
      },
    })
  : null;

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          display_name: string;
          avatar_url: string | null;
          headline: string | null;
          onboarding_complete: boolean;
          created_at: string;
        };
      };
      chats: {
        Row: {
          id: string;
          name: string;
          slug: string;
          type: 'dm' | 'group' | 'public';
          description: string | null;
          is_discoverable: boolean;
          created_by: string | null;
          created_at: string;
        };
      };
      chat_members: {
        Row: {
          chat_id: string;
          user_id: string;
          role: 'owner' | 'admin' | 'member';
          last_read_message_id: string | null;
          joined_at: string;
        };
      };
      messages: {
        Row: {
          id: string;
          chat_id: string;
          author_id: string | null;
          body: string;
          parent_message_id: string | null;
          reactions: Json;
          metadata: Json;
          created_at: string;
        };
      };
      ai_summaries: {
        Row: {
          id: string;
          chat_id: string;
          summary: string;
          highlights: Json;
          created_at: string;
        };
      };
      tasks: {
        Row: {
          id: string;
          chat_id: string;
          title: string;
          status: 'open' | 'in_progress' | 'done';
          assignee_id: string | null;
          source_message_id: string | null;
          due_at: string | null;
          created_at: string;
        };
      };
    };
  };
}
