/*
  # Create usage_stats table

  1. New Tables
    - `usage_stats`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to users)
      - `date` (date, grouped by day)
      - `api_calls` (integer, count of OpenAI API requests)
      - `characters_translated` (integer, cumulative char count)
      - `voice_inputs` (integer, count of speech-to-text uses)
      - `features_used` (jsonb: { "suggestions": 5, "grammar_fix": 3, "rewrite": 2, ... })
      - `tokens_used` (integer, OpenAI token consumption)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `usage_stats` table
    - Add policy for users to read own stats
    - Add policy for users to insert own stats (or server-side trigger updates)

  3. Indexes
    - Index on user_id + date for monthly/daily aggregation queries

  4. Notes
    - Date is UTC date for consistent aggregation across timezones
    - Features_used tracks which AI features are most popular
    - Server-side trigger (or Edge Function) increments stats on translation_history insert
    - Used for dashboard analytics, rate limit enforcement, and billing
*/

CREATE TABLE IF NOT EXISTS usage_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date date NOT NULL,
  api_calls integer DEFAULT 0,
  characters_translated integer DEFAULT 0,
  voice_inputs integer DEFAULT 0,
  features_used jsonb DEFAULT '{"suggestions": 0, "grammar_fix": 0, "rewrite": 0, "tone_change": 0, "autocomplete": 0}',
  tokens_used integer DEFAULT 0,
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);

ALTER TABLE usage_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own stats"
  ON usage_stats FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own stats"
  ON usage_stats FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own stats"
  ON usage_stats FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_usage_stats_user_date ON usage_stats(user_id, date DESC);
