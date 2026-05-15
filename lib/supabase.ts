import { createClient } from '@supabase/supabase-js';

// AsyncStorage will be configured in package.json polyfills
// For now, use platform-specific async storage
let AsyncStorage: any = null;
try {
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
} catch (e) {
  // Web fallback - use localStorage
  AsyncStorage = {
    getItem: (key: string) => Promise.resolve(localStorage.getItem(key)),
    setItem: (key: string, value: string) => { localStorage.setItem(key, value); return Promise.resolve(); },
    removeItem: (key: string) => { localStorage.removeItem(key); return Promise.resolve(); },
  };
}

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage as any,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          subscription_tier: 'free' | 'pro';
          api_key_openai: string | null;
          language_pairs: Array<{ source: string; target: string }>;
          created_at: string;
          updated_at: string;
        };
      };
      translation_history: {
        Row: {
          id: string;
          user_id: string;
          source_language: string;
          target_language: string;
          original_text: string;
          translated_text: string;
          translation_type: string;
          ai_model_used: string;
          tokens_used: number;
          is_favorite: boolean;
          created_at: string;
        };
      };
      favorite_phrases: {
        Row: {
          id: string;
          user_id: string;
          source_text: string;
          target_text: string;
          source_language: string;
          target_language: string;
          category: string;
          emoji: string | null;
          use_count: number;
          created_at: string;
          updated_at: string;
        };
      };
      user_settings: {
        Row: {
          id: string;
          user_id: string;
          keyboard_theme: string;
          default_source_language: string;
          default_target_language: string;
          enable_ai_suggestions: boolean;
          enable_grammar_check: boolean;
          enable_voice_input: boolean;
          enable_floating_overlay: boolean;
          enable_realtime_sync: boolean;
          notification_enabled: boolean;
          dark_mode: boolean;
          vibration_feedback: boolean;
          auto_capitalize: boolean;
          updated_at: string;
        };
      };
      usage_stats: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          api_calls: number;
          characters_translated: number;
          voice_inputs: number;
          features_used: Record<string, number>;
          tokens_used: number;
          updated_at: string;
        };
      };
      ai_cache: {
        Row: {
          id: string;
          user_id: string;
          prompt_hash: string;
          prompt_text: string;
          response_text: string;
          translation_type: string;
          source_language: string | null;
          target_language: string | null;
          ai_model: string;
          tokens_used: number;
          created_at: string;
          expires_at: string;
        };
      };
    };
  };
};
