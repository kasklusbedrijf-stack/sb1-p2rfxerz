import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useState } from 'react';
import { useAuth, useFavoritePhrases } from '@/hooks/useSupabase';
import { NEON_COLORS, SPACING, FONT_SIZES } from '@/constants/theme';
import { Trash2, Copy, Plus } from 'lucide-react-native';

export default function FavoritesScreen() {
  const { user } = useAuth();
  const { phrases, deletePhrase } = useFavoritePhrases(user?.id);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPhrases = phrases.filter(
    (item) =>
      item.source_text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.target_text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorite Phrases</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search phrases..."
          placeholderTextColor={NEON_COLORS.gray}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredPhrases}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FavoriteItem
            item={item}
            onDelete={() => deletePhrase(item.id)}
            onCopy={() => {}}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>⭐</Text>
            <Text style={styles.emptyText}>No favorite phrases yet</Text>
            <Text style={styles.emptySubtext}>Add translations from history to favorites</Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.addButton}>
        <Plus color={NEON_COLORS.darkBg} size={24} />
        <Text style={styles.addButtonText}>Add New Phrase</Text>
      </TouchableOpacity>
    </View>
  );
}

function FavoriteItem({ item, onDelete, onCopy }: any) {
  return (
    <View style={styles.favoriteItem}>
      <View style={styles.itemContent}>
        <View style={styles.header}>
          <Text style={styles.emoji}>{item.emoji || '✨'}</Text>
          <View style={styles.languageBadges}>
            <Text style={[styles.badge, { backgroundColor: NEON_COLORS.primary }]}>
              {item.source_language.toUpperCase()}
            </Text>
            <Text style={styles.arrow}>→</Text>
            <Text style={[styles.badge, { backgroundColor: NEON_COLORS.secondary }]}>
              {item.target_language.toUpperCase()}
            </Text>
          </View>
          <Text style={styles.category}>{item.category}</Text>
        </View>
        <Text style={styles.sourceText}>{item.source_text}</Text>
        <Text style={styles.targetText}>{item.target_text}</Text>
        <Text style={styles.useCount}>Used {item.use_count} times</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onCopy}>
          <Copy color={NEON_COLORS.secondary} size={20} />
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
    borderColor: NEON_COLORS.secondary,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    color: NEON_COLORS.white,
    fontSize: FONT_SIZES.base,
  },
  favoriteItem: {
    backgroundColor: NEON_COLORS.surface,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: 8,
    borderLeftColor: NEON_COLORS.secondary,
    borderLeftWidth: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemContent: {
    flex: 1,
    marginRight: SPACING.lg,
  },
  emoji: {
    fontSize: 24,
    marginBottom: SPACING.sm,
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
  category: {
    fontSize: FONT_SIZES.xs,
    color: NEON_COLORS.accent,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
  sourceText: {
    fontSize: FONT_SIZES.base,
    color: NEON_COLORS.white,
    marginBottom: SPACING.xs,
  },
  targetText: {
    fontSize: FONT_SIZES.base,
    color: NEON_COLORS.secondary,
    fontWeight: '500',
    marginBottom: SPACING.xs,
  },
  useCount: {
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
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.lg,
  },
  emptyText: {
    fontSize: FONT_SIZES.base,
    color: NEON_COLORS.white,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  emptySubtext: {
    fontSize: FONT_SIZES.sm,
    color: NEON_COLORS.gray,
  },
  addButton: {
    position: 'absolute',
    bottom: SPACING.lg,
    right: SPACING.lg,
    backgroundColor: NEON_COLORS.secondary,
    borderRadius: 50,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    shadowColor: NEON_COLORS.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonText: {
    color: NEON_COLORS.darkBg,
    fontWeight: '700',
    marginLeft: SPACING.sm,
    display: 'none',
  },
});
