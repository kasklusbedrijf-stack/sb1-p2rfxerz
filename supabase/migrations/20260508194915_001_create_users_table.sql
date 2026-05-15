/*
  # Create users table

  1. New Tables
    - `users`
      - `id` (uuid, primary key, from auth.users)
      - `email` (text, unique)
      - `full_name` (text)
      - `avatar_url` (text)
      - `subscription_tier` (text: 'free' or 'pro')
      - `api_key_openai` (encrypted text, optional)
      - `language_pairs` (jsonb: array of {source, target} language codes)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `users` table
    - Add policy for users to read their own profile
    - Add policy for users to update their own profile

  3. Notes
    - Subscription tiers: 'free' (limited API calls), 'pro' (unlimited)
    - API key stored encrypted via Supabase vault (future enhancement)
    - Language pairs default to [{ source: 'en', target: 'es' }]
*/

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  avatar_url text,
  subscription_tier text DEFAULT 'free' CHECK (subscription_tier IN ('free', 'pro')),
  api_key_openai text,
  language_pairs jsonb DEFAULT '[{"source": "en", "target": "es"}]',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
