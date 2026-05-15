/*
  # Create ai_cache table

  1. New Tables
    - `ai_cache`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to users)
      - `prompt_hash` (text, SHA-256 hash of prompt)
      - `prompt_text` (text, original prompt, for debugging)
      - `response_text` (text, cached response from OpenAI)
      - `translation_type` (text: 'translation', 'grammar', 'rewrite', etc.)
      - `source_language` (text)
      - `target_language` (text)
      - `ai_model` (text: 'gpt-4', 'gpt-3.5-turbo')
      - `tokens_used` (integer)
      - `created_at` (timestamp)
      - `expires_at` (timestamp, cache expires after 30 days)

  2. Security
    - Enable RLS on `ai_cache` table
    - Add policy for users to read own cache entries
    - Add policy for users to insert own cache entries

  3. Indexes
    - Index on user_id + prompt_hash for fast lookups
    - Index on expires_at for cleanup queries

  4. Notes
    - Prompt hash allows case-insensitive, whitespace-normalized matching
    - 30-day TTL reduces storage and ensures responses stay fresh
    - Read-only after insert (no update/delete policies) to prevent tampering
*/

CREATE TABLE IF NOT EXISTS ai_cache (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  prompt_hash text NOT NULL,
  prompt_text text NOT NULL,
  response_text text NOT NULL,
  translation_type text NOT NULL,
  source_language text,
  target_language text,
  ai_model text DEFAULT 'gpt-4',
  tokens_used integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  expires_at timestamptz DEFAULT now() + interval '30 days'
);

ALTER TABLE ai_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own cache"
  ON ai_cache FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own cache"
  ON ai_cache FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_ai_cache_user_prompt ON ai_cache(user_id, prompt_hash);
CREATE INDEX idx_ai_cache_expires_at ON ai_cache(expires_at);
