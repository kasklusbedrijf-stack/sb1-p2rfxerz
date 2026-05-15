import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAuth, useUsageStats } from '@/hooks/useSupabase';
import { NEON_COLORS, SPACING, FONT_SIZES } from '@/constants/theme';

export default function DashboardScreen() {
  const { user, loading } = useAuth();
  const { stats } = useUsageStats(user?.id);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  const totalApiCalls = stats.reduce((sum, stat) => sum + stat.api_calls, 0);
  const totalCharsTranslated = stats.reduce((sum, stat) => sum + stat.characters_translated, 0);
  const totalVoiceInputs = stats.reduce((sum, stat) => sum + stat.voice_inputs, 0);
  const totalTokens = stats.reduce((sum, stat) => sum + stat.tokens_used, 0);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Neon Type Assist</Text>
        <Text style={styles.headerSubtitle}>AI Keyboard Dashboard</Text>
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          label="API Calls"
          value={totalApiCalls.toString()}
          icon="📡"
          color={NEON_COLORS.primary}
        />
        <StatCard
          label="Characters"
          value={totalCharsTranslated.toString()}
          icon="✍️"
          color={NEON_COLORS.secondary}
        />
        <StatCard
          label="Voice Inputs"
          value={totalVoiceInputs.toString()}
          icon="🎤"
          color={NEON_COLORS.accent}
        />
        <StatCard
          label="Tokens Used"
          value={totalTokens.toString()}
          icon="🪙"
          color={NEON_COLORS.info}
        />
      </View>

      <View style={styles.quickActionSection}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <QuickActionButton title="Enable Keyboard" icon="⌨️" />
        <QuickActionButton title="View Settings" icon="⚙️" />
        <QuickActionButton title="Export Data" icon="📊" />
      </View>
    </ScrollView>
  );
}

function StatCard({ label, value, icon, color }: any) {
  return (
    <View style={[styles.statCard, { borderColor: color }]}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={[styles.statLabel, { color }]}>{label}</Text>
    </View>
  );
}

function QuickActionButton({ title, icon }: any) {
  return (
    <View style={styles.actionButton}>
      <Text style={styles.actionIcon}>{icon}</Text>
      <Text style={styles.actionText}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NEON_COLORS.darkBg,
    paddingHorizontal: SPACING.lg,
  },
  header: {
    marginTop: SPACING.xl,
    marginBottom: SPACING.xl,
  },
  headerTitle: {
    fontSize: FONT_SIZES['3xl'],
    fontWeight: '700',
    color: NEON_COLORS.primary,
    textShadowColor: NEON_COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: NEON_COLORS.gray,
    marginTop: SPACING.sm,
  },
  loadingText: {
    fontSize: FONT_SIZES.base,
    color: NEON_COLORS.primary,
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  statCard: {
    width: '48%',
    backgroundColor: NEON_COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 2,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 32,
    marginBottom: SPACING.sm,
  },
  statValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: NEON_COLORS.white,
    marginBottom: SPACING.xs,
  },
  statLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  quickActionSection: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: NEON_COLORS.primary,
    marginBottom: SPACING.md,
  },
  actionButton: {
    backgroundColor: NEON_COLORS.surface,
    borderLeftColor: NEON_COLORS.secondary,
    borderLeftWidth: 3,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 24,
    marginRight: SPACING.lg,
  },
  actionText: {
    fontSize: FONT_SIZES.base,
    color: NEON_COLORS.white,
    fontWeight: '500',
  },
});
