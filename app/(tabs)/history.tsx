import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useState } from 'react';
import { useAuth, useTranslationHistory } from '@/hooks/useSupabase';
import { NEON_COLORS, SPACING, FONT_SIZES } from '@/constants/theme';
import { Trash2, Copy, Heart } from 'lucide-react-native';

export default function HistoryScreen() {
  const { user } = useAuth();
  const { data: history } = useTranslationHistory(user?.id);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHistory = history.filter(
    (item) =>
      item.original_text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.translated_text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Translation History</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search translations..."
          placeholderTextColor={NEON_COLORS.gray}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredHistory}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HistoryItem
            item={item}
            onDelete={() => {}}
            onCopy={() => {}}
            onFavorite={() => {}}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No translations yet</Text>
          </View>
        }
      />
    </View>
  );
}

function HistoryItem({ item, onDelete, onCopy, onFavorite }: any) {
  return (
    <View style={styles.historyItem}>
      <View style={styles.translationContent}>
        <View style={styles.languageBadges}>
          <Text style={[styles.badge, { backgroundColor: NEON_COLORS.primary }]}>
            {item.source_language.toUpperCase()}
          </Text>
          <Text style={styles.arrow}>→</Text>
          <Text style={[styles.badge, { backgroundColor: NEON_COLORS.secondary }]}>
            {item.target_language.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.originalText}>{item.original_text}</Text>
        <Text style={styles.translatedText}>{item.translated_text}</Text>
        <Text style={styles.timestamp}>
          {new Date(item.created_at).toLocaleDateString()} {new Date(item.created_at).toLocaleTimeString()}
        </Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onCopy}>
          <Copy color={NEON_COLORS.secondary} size={20} />
        </TouchableOpacity>
        <TouchableOpacity onPress={onFavorite}>
          <Heart
            color={item.is_favorite ? NEON_COLORS.accent : NEON_COLORS.gray}
            size={20}
            fill={item.is_favorite ? NEON_COLORS.accent : 'none'}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete}>
          <Trash2 color={NEON_COLORS.error} size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NEON_COLORS.darkBg,
  },
  header: {
    backgroundColor: NEON_COLORS.surface,
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  headerTitle: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: '700',
    color: NEON_COLORS.primary,
    marginBottom: SPACING.lg,
  },
  searchInput: {
    backgroundColor: NEON_COLORS.darkBg,
    borderColor: NEON_COLORS.primary,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    color: NEON_COLORS.white,
    fontSize: FONT_SIZES.base,
  },
  historyItem: {
    backgroundColor: NEON_COLORS.surface,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: 8,
    borderLeftColor: NEON_COLORS.primary,
    borderLeftWidth: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  translationContent: {
    flex: 1,
    marginRight: SPACING.lg,
  },
  languageBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  badge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 4,
    color: NEON_COLORS.darkBg,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  arrow: {
    color: NEON_COLORS.gray,
    marginHorizontal: SPACING.sm,
    fontSize: FONT_SIZES.sm,
  },
  originalText: {
    fontSize: FONT_SIZES.base,
    color: NEON_COLORS.white,
    marginBottom: SPACING.xs,
  },
  translatedText: {
    fontSize: FONT_SIZES.base,
    color: NEON_COLORS.secondary,
    fontWeight: '500',
    marginBottom: SPACING.xs,
  },
  timestamp: {
    fontSize: FONT_SIZES.xs,
    color: NEON_COLORS.gray,
  },
  actions: {
    flexDirection: 'column',
    gap: SPACING.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  emptyText: {
    fontSize: FONT_SIZES.base,
    color: NEON_COLORS.gray,
  },
});
