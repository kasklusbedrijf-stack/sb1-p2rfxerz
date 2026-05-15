import { View, Text, StyleSheet, Switch, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';
import { useAuth, useUserSettings } from '@/hooks/useSupabase';
import { NEON_COLORS, SPACING, FONT_SIZES } from '@/constants/theme';
import { Save, LogOut } from 'lucide-react-native';
import { supabase } from '@/lib/supabase';

export default function SettingsScreen() {
  const { user } = useAuth();
  const { settings, updateSettings } = useUserSettings(user?.id);
  const [formData, setFormData] = useState(settings || {});

  const handleUpdate = async () => {
    try {
      await updateSettings(formData);
    } catch (error) {
      console.error('Failed to update settings:', error);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Keyboard Theme</Text>
        <View style={styles.themeOptions}>
          {['neon_blue', 'cyber_green', 'plasma_orange', 'ghost_white'].map((theme) => (
            <TouchableOpacity
              key={theme}
              style={[
                styles.themeButton,
                formData.keyboard_theme === theme && styles.themeButtonActive,
              ]}
              onPress={() => setFormData({ ...formData, keyboard_theme: theme })}
            >
              <Text style={styles.themeText}>{theme.replace('_', ' ')}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Default Languages</Text>
        <View style={styles.languageRow}>
          <View style={styles.languageInput}>
            <Text style={styles.label}>Source Language</Text>
            <TextInput
              style={styles.input}
              value={formData.default_source_language}
              onChangeText={(text) => setFormData({ ...formData, default_source_language: text })}
              placeholder="en"
              placeholderTextColor={NEON_COLORS.gray}
            />
          </View>
          <View style={styles.languageInput}>
            <Text style={styles.label}>Target Language</Text>
            <TextInput
              style={styles.input}
              value={formData.default_target_language}
              onChangeText={(text) => setFormData({ ...formData, default_target_language: text })}
              placeholder="es"
              placeholderTextColor={NEON_COLORS.gray}
            />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>AI Features</Text>
        <ToggleSetting
          label="AI Suggestions"
          value={formData.enable_ai_suggestions}
          onToggle={(value) => setFormData({ ...formData, enable_ai_suggestions: value })}
        />
        <ToggleSetting
          label="Grammar Checker"
          value={formData.enable_grammar_check}
          onToggle={(value) => setFormData({ ...formData, enable_grammar_check: value })}
        />
        <ToggleSetting
          label="Voice Input"
          value={formData.enable_voice_input}
          onToggle={(value) => setFormData({ ...formData, enable_voice_input: value })}
        />
        <ToggleSetting
          label="Floating Overlay"
          value={formData.enable_floating_overlay}
          onToggle={(value) => setFormData({ ...formData, enable_floating_overlay: value })}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <ToggleSetting
          label="Realtime Sync"
          value={formData.enable_realtime_sync}
          onToggle={(value) => setFormData({ ...formData, enable_realtime_sync: value })}
        />
        <ToggleSetting
          label="Dark Mode"
          value={formData.dark_mode}
          onToggle={(value) => setFormData({ ...formData, dark_mode: value })}
        />
        <ToggleSetting
          label="Vibration Feedback"
          value={formData.vibration_feedback}
          onToggle={(value) => setFormData({ ...formData, vibration_feedback: value })}
        />
        <ToggleSetting
          label="Auto Capitalize"
          value={formData.auto_capitalize}
          onToggle={(value) => setFormData({ ...formData, auto_capitalize: value })}
        />
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleUpdate}>
        <Save color={NEON_COLORS.darkBg} size={20} />
        <Text style={styles.saveButtonText}>Save Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <LogOut color={NEON_COLORS.white} size={20} />
        <Text style={styles.logoutButtonText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function ToggleSetting({ label, value, onToggle }: { label: string; value: boolean; onToggle: (value: boolean) => void }) {
  return (
    <View style={styles.toggleSetting}>
      <Text style={styles.toggleLabel}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: NEON_COLORS.gray, true: NEON_COLORS.primary }}
        thumbColor={value ? NEON_COLORS.secondary : NEON_COLORS.white}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NEON_COLORS.darkBg,
    paddingBottom: SPACING.xl,
  },
  header: {
    backgroundColor: NEON_COLORS.surface,
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
    marginBottom: SPACING.lg,
  },
  headerTitle: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: '700',
    color: NEON_COLORS.primary,
  },
  userEmail: {
    fontSize: FONT_SIZES.sm,
    color: NEON_COLORS.gray,
    marginTop: SPACING.sm,
  },
  section: {
    backgroundColor: NEON_COLORS.surface,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: 8,
    borderLeftColor: NEON_COLORS.secondary,
    borderLeftWidth: 3,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: NEON_COLORS.primary,
    marginBottom: SPACING.lg,
  },
  themeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  themeButton: {
    width: '48%',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: 8,
    backgroundColor: NEON_COLORS.darkBg,
    borderColor: NEON_COLORS.gray,
    borderWidth: 1,
    marginBottom: SPACING.md,
    alignItems: 'center',
  },
  themeButtonActive: {
    borderColor: NEON_COLORS.primary,
    backgroundColor: NEON_COLORS.surface,
    borderWidth: 2,
  },
  themeText: {
    fontSize: FONT_SIZES.sm,
    color: NEON_COLORS.white,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  languageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  languageInput: {
    flex: 1,
    marginRight: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZES.sm,
    color: NEON_COLORS.gray,
    marginBottom: SPACING.sm,
  },
  input: {
    backgroundColor: NEON_COLORS.darkBg,
    borderColor: NEON_COLORS.primary,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    color: NEON_COLORS.white,
    fontSize: FONT_SIZES.base,
  },
  toggleSetting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomColor: NEON_COLORS.darkBg,
    borderBottomWidth: 1,
  },
  toggleLabel: {
    fontSize: FONT_SIZES.base,
    color: NEON_COLORS.white,
  },
  saveButton: {
    backgroundColor: NEON_COLORS.secondary,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {
    color: NEON_COLORS.darkBg,
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
    marginLeft: SPACING.md,
  },
  logoutButton: {
    backgroundColor: NEON_COLORS.error,
    marginHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutButtonText: {
    color: NEON_COLORS.white,
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
    marginLeft: SPACING.md,
  },
});
