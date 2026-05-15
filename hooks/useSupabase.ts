import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        setUser(data?.session?.user ?? null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch user');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      listener?.subscription?.unsubscribe();
    };
  }, []);

  return { user, loading, error };
}

export function useTranslationHistory(userId?: string) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const { data, error: err } = await supabase
          .from('translation_history')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(50);

        if (err) throw err;
        setData(data ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch history');
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    const subscription = supabase
      .channel(`translations:${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'translation_history',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setData((prev) => [payload.new, ...prev]);
          } else if (payload.eventType === 'DELETE') {
            setData((prev) => prev.filter((item) => item.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [userId]);

  return { data, loading, error };
}

export function useUserSettings(userId?: string) {
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchSettings = async () => {
      try {
        const { data, error: err } = await supabase
          .from('user_settings')
          .select('*')
          .eq('user_id', userId)
          .single();

        if (err) throw err;
        setSettings(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch settings');
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, [userId]);

  const updateSettings = async (updates: Partial<any>) => {
    try {
      const { data, error: err } = await supabase
        .from('user_settings')
        .update(updates)
        .eq('user_id', userId)
        .select()
        .single();

      if (err) throw err;
      setSettings(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update settings');
      throw err;
    }
  };

  return { settings, loading, error, updateSettings };
}

export function useUsageStats(userId?: string, days: number = 30) {
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchStats = async () => {
      try {
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);

        const { data, error: err } = await supabase
          .from('usage_stats')
          .select('*')
          .eq('user_id', userId)
          .gte('date', startDate.toISOString().split('T')[0])
          .order('date', { ascending: true });

        if (err) throw err;
        setStats(data ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [userId, days]);

  return { stats, loading, error };
}

export function useFavoritePhrases(userId?: string) {
  const [phrases, setPhrases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchPhrases = async () => {
      try {
        const { data, error: err } = await supabase
          .from('favorite_phrases')
          .select('*')
          .eq('user_id', userId)
          .order('use_count', { ascending: false });

        if (err) throw err;
        setPhrases(data ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch phrases');
      } finally {
        setLoading(false);
      }
    };

    fetchPhrases();
  }, [userId]);

  const addPhrase = async (phrase: Omit<any, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error: err } = await supabase
        .from('favorite_phrases')
        .insert([{ ...phrase, user_id: userId }])
        .select()
        .single();

      if (err) throw err;
      setPhrases((prev) => [data, ...prev]);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add phrase');
      throw err;
    }
  };

  const deletePhrase = async (phraseId: string) => {
    try {
      const { error: err } = await supabase
        .from('favorite_phrases')
        .delete()
        .eq('id', phraseId);

      if (err) throw err;
      setPhrases((prev) => prev.filter((p) => p.id !== phraseId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete phrase');
      throw err;
    }
  };

  return { phrases, loading, error, addPhrase, deletePhrase };
}
