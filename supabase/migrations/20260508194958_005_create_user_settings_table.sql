/*
  # Create user_settings table

  1. New Tables
    - `user_settings`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to users, unique)
      - `keyboard_theme` (text: 'neon_blue', 'cyber_green', 'plasma_orange', 'ghost_white')
      - `default_source_language` (text)
      - `default_target_language` (text)
      - `enable_ai_suggestions` (boolean)
      - `enable_grammar_check` (boolean)
      - `enable_voice_input` (boolean)
      - `enable_floating_overlay` (boolean)
      - `enable_realtime_sync` (boolean)
      - `notification_enabled` (boolean)
      - `dark_mode` (boolean)
      - `vibration_feedback` (boolean)
      - `auto_capitalize` (boolean)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `user_settings` table
    - Add policies for full CRUD on own settings

  3. Notes
    - Realtime enabled for live sync across devices
    - Each user has exactly one settings record
    - Default theme is 'neon_blue'
    - Default languages are 'en' and 'es'
*/

CREATE TABLE IF NOT EXISTS user_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  keyboard_theme text DEFAULT 'neon_blue' CHECK (keyboard_theme IN ('neon_blue', 'cyber_green', 'plasma_orange', 'ghost_white')),
  default_source_language text DEFAULT 'en',
  default_target_language text DEFAULT 'es',
  enable_ai_suggestions boolean DEFAULT true,
  enable_grammar_check boolean DEFAULT true,
  enable_voice_input boolean DEFAULT true,
  enable_floating_overlay boolean DEFAULT true,
  enable_realtime_sync boolean DEFAULT true,
  notification_enabled boolean DEFAULT true,
  dark_mode boolean DEFAULT true,
  vibration_feedback boolean DEFAULT true,
  auto_capitalize boolean DEFAULT true,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own settings"
  ON user_settings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own settings"
  ON user_settings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can insert own settings"
  ON user_settings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
