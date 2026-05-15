import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { NEON_COLORS, SPACING, FONT_SIZES } from '@/constants/theme';
import { Zap, Copy } from 'lucide-react-native';

export default function AITesterScreen() {
  const [inputText, setInputText] = useState('');
  const [selectedMode, setSelectedMode] = useState('translate');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const modes = [
    { id: 'translate', label: 'Translate', icon: '🌍' },
    { id: 'grammar', label: 'Grammar', icon: '✏️' },
    { id: 'rewrite', label: 'Rewrite', icon: '🔄' },
    { id: 'tone', label: 'Tone', icon: '🎭' },
  ];

  const handleTest = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    try {
      setTimeout(() => {
        setResult(`AI ${selectedMode} result for: "${inputText}"\n\nThis is a demo result.`);
        setLoading(false);
      }, 1000);
    } catch (error) {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    // Copy to clipboard
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Tester</Text>
        <Text style={styles.headerSubtitle}>Test AI features in real-time</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Mode</Text>
        <View style={styles.modesGrid}>
          {modes.map((mode) => (
            <TouchableOpacity
              key={mode.id}
              style={[
                styles.modeButton,
                selectedMode === mode.id && styles.modeButtonActive,
              ]}
              onPress={() => setSelectedMode(mode.id)}
            >
              <Text style={styles.modeIcon}>{mode.icon}</Text>
              <Text style={styles.modeLabel}>{mode.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Input Text</Text>
        <TextInput
          style={styles.inputArea}
          placeholder="Enter text to test..."
          placeholderTextColor={NEON_COLORS.gray}
          value={inputText}
          onChangeText={setInputText}
          multiline
          numberOfLines={4}
        />
      </View>

      <TouchableOpacity
        style={[styles.testButton, loading && styles.testButtonDisabled]}
        onPress={handleTest}
        disabled={loading}
      >
        {loading ? (
          <>
            <ActivityIndicator color={NEON_COLORS.darkBg} />
            <Text style={styles.testButtonText}>Testing...</Text>
          </>
        ) : (
          <>
            <Zap color={NEON_COLORS.darkBg} size={20} />
            <Text style={styles.testButtonText}>Test AI</Text>
          </>
        )}
      </TouchableOpacity>

      {result && (
        <View style={styles.resultSection}>
          <View style={styles.resultHeader}>
            <Text style={styles.resultTitle}>Result</Text>
            <TouchableOpacity onPress={handleCopy}>
              <Copy color={NEON_COLORS.secondary} size={20} />
            </TouchableOpacity>
          </View>
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>{result}</Text>
          </View>
        </View>
      )}
    </ScrollView>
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
  headerSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: NEON_COLORS.gray,
    marginTop: SPACING.sm,
  },
  section: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: NEON_COLORS.primary,
    marginBottom: SPACING.md,
  },
  modesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  modeButton: {
    width: '48%',
    backgroundColor: NEON_COLORS.surface,
    borderRadius: 8,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    alignItems: 'center',
    borderColor: NEON_COLORS.gray,
    borderWidth: 1,
  },
  modeButtonActive: {
    borderColor: NEON_COLORS.secondary,
    borderWidth: 2,
    backgroundColor: NEON_COLORS.surface,
  },
  modeIcon: {
    fontSize: 32,
    marginBottom: SPACING.sm,
  },
  modeLabel: {
    fontSize: FONT_SIZES.sm,
    color: NEON_COLORS.white,
    fontWeight: '600',
  },
  inputArea: {
    backgroundColor: NEON_COLORS.surface,
    borderColor: NEON_COLORS.primary,
    borderWidth: 1,
    borderRadius: 8,
    padding: SPACING.lg,
    color: NEON_COLORS.white,
    fontSize: FONT_SIZES.base,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  testButton: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    backgroundColor: NEON_COLORS.secondary,
    paddingVertical: SPACING.lg,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  testButtonDisabled: {
    opacity: 0.6,
  },
  testButtonText: {
    color: NEON_COLORS.darkBg,
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
    marginLeft: SPACING.md,
  },
  resultSection: {
    marginHorizontal: SPACING.lg,
    backgroundColor: NEON_COLORS.surface,
    borderRadius: 8,
    padding: SPACING.lg,
    borderLeftColor: NEON_COLORS.primary,
    borderLeftWidth: 3,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  resultTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: NEON_COLORS.primary,
  },
  resultBox: {
    backgroundColor: NEON_COLORS.darkBg,
    borderRadius: 8,
    padding: SPACING.lg,
    borderColor: NEON_COLORS.secondary,
    borderWidth: 1,
  },
  resultText: {
    fontSize: FONT_SIZES.base,
    color: NEON_COLORS.white,
    lineHeight: 24,
  },
});
