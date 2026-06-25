import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { mockEco } from '../data/mockData';

export function EcoScreen() {
  const { co2SavedKg, treesEquivalent, evKm, badges } = mockEco;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Эко</Text>

        {/* CO2 counter */}
        <View style={[styles.card, styles.heroBg]}>
          <Text style={styles.heroEmoji}>🌍</Text>
          <Text style={styles.heroValue}>{co2SavedKg} кг</Text>
          <Text style={styles.heroLabel}>CO₂ сэкономлено с начала года</Text>
          <View style={styles.treeBadge}>
            <Text style={styles.treeText}>🌳 ≈ {treesEquivalent} посаженных деревьев</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{evKm.toLocaleString()} км</Text>
            <Text style={styles.statLabel}>пробег на EV</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.success }]}>{co2SavedKg} кг</Text>
            <Text style={styles.statLabel}>CO₂ не выброшено</Text>
          </View>
        </View>

        {/* Badges */}
        <Text style={styles.sectionTitle}>Достижения</Text>
        {badges.map((b) => (
          <View key={b.id} style={[styles.badgeCard, !b.unlocked && styles.badgeLocked]}>
            <Text style={styles.badgeIcon}>{b.icon}</Text>
            <View style={styles.badgeInfo}>
              <Text style={[styles.badgeTitle, !b.unlocked && styles.badgeTitleLocked]}>{b.title}</Text>
              <Text style={styles.badgeDesc}>{b.desc}</Text>
            </View>
            {b.unlocked ? (
              <View style={styles.unlockedTag}>
                <Text style={styles.unlockedText}>✓</Text>
              </View>
            ) : (
              <Text style={styles.lockIcon}>🔒</Text>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1, paddingHorizontal: 16 },
  title: { color: colors.text, fontSize: 28, fontWeight: '700', paddingTop: 16, paddingBottom: 16 },
  card: { backgroundColor: colors.card, borderRadius: 20, padding: 20, marginBottom: 16, alignItems: 'center' },
  heroBg: { backgroundColor: '#0D2A1A' },
  heroEmoji: { fontSize: 48, marginBottom: 8 },
  heroValue: { color: colors.success, fontSize: 44, fontWeight: '800' },
  heroLabel: { color: colors.muted, fontSize: 14, marginTop: 4, textAlign: 'center' },
  treeBadge: { backgroundColor: colors.success + '22', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, marginTop: 12 },
  treeText: { color: colors.success, fontSize: 14, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  statCard: { flex: 1, backgroundColor: colors.card, borderRadius: 16, padding: 16, alignItems: 'center' },
  statValue: { color: colors.text, fontSize: 20, fontWeight: '700' },
  statLabel: { color: colors.muted, fontSize: 12, marginTop: 4, textAlign: 'center' },
  sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '700', marginBottom: 12 },
  badgeCard: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    alignItems: 'center',
    gap: 12,
  },
  badgeLocked: { opacity: 0.5 },
  badgeIcon: { fontSize: 32 },
  badgeInfo: { flex: 1 },
  badgeTitle: { color: colors.text, fontSize: 15, fontWeight: '700' },
  badgeTitleLocked: { color: colors.muted },
  badgeDesc: { color: colors.muted, fontSize: 12, marginTop: 2 },
  unlockedTag: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.success, alignItems: 'center', justifyContent: 'center' },
  unlockedText: { color: '#fff', fontWeight: '800' },
  lockIcon: { fontSize: 18 },
});
