/*
  # Create favorite_phrases table

  1. New Tables
    - `favorite_phrases`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to users)
      - `source_text` (text)
      - `target_text` (text)
      - `source_language` (text)
      - `target_language` (text)
      - `category` (text, e.g., 'greeting', 'business', 'casual')
      - `emoji` (text, single emoji)
      - `use_count` (integer, for sorting by frequency)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `favorite_phrases` table
    - Add policies for full CRUD on own phrases

  3. Indexes
    - Index on user_id for quick lookups
    - Index on use_count for ranking

  4. Notes
    - Realtime enabled for sync across devices
    - Use count tracks which phrases are most frequently accessed
*/

CREATE TABLE IF NOT EXISTS favorite_phrases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  source_text text NOT NULL,
  target_text text NOT NULL,
  source_language text NOT NULL,
  target_language text NOT NULL,
  category text DEFAULT 'general',
  emoji text,
  use_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE favorite_phrases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own favorites"
  ON favorite_phrases FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own favorites"
  ON favorite_phrases FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own favorites"
  ON favorite_phrases FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorites"
  ON favorite_phrases FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_favorite_phrases_user ON favorite_phrases(user_id);
CREATE INDEX idx_favorite_phrases_use_count ON favorite_phrases(user_id, use_count DESC);
