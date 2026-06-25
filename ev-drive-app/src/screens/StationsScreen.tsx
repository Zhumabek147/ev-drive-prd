import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StationCard } from '../components/StationCard';
import { colors } from '../theme/colors';
import { mockStations } from '../data/mockData';

const CONNECTORS = ['Все', 'CCS2', 'GB/T', 'AC Type 2', 'CHAdeMO'];
const STATUSES = ['Все', 'Свободные'];

export function StationsScreen() {
  const [connector, setConnector] = useState('Все');
  const [onlyFree, setOnlyFree] = useState(false);

  const filtered = mockStations.filter((s) => {
    if (connector !== 'Все' && s.connector !== connector) return false;
    if (onlyFree && s.free === 0) return false;
    return true;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Станции</Text>

        {/* Map placeholder */}
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapText}>🗺 Карта станций</Text>
          <Text style={styles.mapSub}>Интеграция Google Maps · Phase 2</Text>
        </View>

        {/* Connector filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          {CONNECTORS.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.filterChip, connector === c && styles.filterChipActive]}
              onPress={() => setConnector(c)}
            >
              <Text style={[styles.filterText, connector === c && styles.filterTextActive]}>{c}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[styles.filterChip, onlyFree && styles.filterChipActive]}
            onPress={() => setOnlyFree(!onlyFree)}
          >
            <Text style={[styles.filterText, onlyFree && styles.filterTextActive]}>Только свободные</Text>
          </TouchableOpacity>
        </ScrollView>

        <Text style={styles.count}>{filtered.length} станций</Text>

        {filtered.map((s) => (
          <StationCard key={s.id} station={s} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1, paddingHorizontal: 16 },
  title: { color: colors.text, fontSize: 28, fontWeight: '700', paddingTop: 16, paddingBottom: 16 },
  mapPlaceholder: {
    height: 180,
    backgroundColor: colors.card,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  mapText: { color: colors.text, fontSize: 18, fontWeight: '600' },
  mapSub: { color: colors.muted, fontSize: 12, marginTop: 6 },
  filterRow: { flexDirection: 'row', marginBottom: 12 },
  filterChip: {
    backgroundColor: colors.card,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  filterText: { color: colors.muted, fontSize: 13 },
  filterTextActive: { color: '#fff', fontWeight: '600' },
  count: { color: colors.muted, fontSize: 13, marginBottom: 12 },
});
