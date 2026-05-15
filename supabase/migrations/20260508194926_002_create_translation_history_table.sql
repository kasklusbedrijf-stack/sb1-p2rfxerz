/*
  # Create translation_history table

  1. New Tables
    - `translation_history`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to users)
      - `source_language` (text, e.g., 'en', 'es')
      - `target_language` (text)
      - `original_text` (text)
      - `translated_text` (text)
      - `translation_type` (text: 'translation', 'grammar', 'rewrite', 'tone_change')
      - `ai_model_used` (text: 'gpt-4', 'gpt-3.5-turbo')
      - `tokens_used` (integer)
      - `is_favorite` (boolean)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `translation_history` table
    - Add policy for users to read own translations
    - Add policy for users to insert own translations
    - Add policy for users to update own translations (for marking favorites)
    - Add policy for users to delete own translations

  3. Indexes
    - Index on user_id + created_at for fast queries
    - Index on is_favorite for quick favorite filtering

  4. Notes
    - Realtime enabled for live dashboard updates
    - Tokens tracked for usage analytics and rate limiting
*/

CREATE TABLE IF NOT EXISTS translation_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  source_language text NOT NULL,
  target_language text NOT NULL,
  original_text text NOT NULL,
  translated_text text NOT NULL,
  translation_type text NOT NULL DEFAULT 'translation' CHECK (translation_type IN ('translation', 'grammar', 'rewrite', 'tone_change', 'autocomplete')),
  ai_model_used text DEFAULT 'gpt-4',
  tokens_used integer DEFAULT 0,
  is_favorite boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE translation_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own translations"
  ON translation_history FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own translations"
  ON translation_history FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own translations"
  ON translation_history FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own translations"
  ON translation_history FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_translation_history_user_created ON translation_history(user_id, created_at DESC);
CREATE INDEX idx_translation_history_is_favorite ON translation_history(user_id, is_favorite);
