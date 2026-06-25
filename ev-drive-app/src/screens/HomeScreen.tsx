import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChargeRing } from '../components/ChargeRing';
import { StationCard } from '../components/StationCard';
import { colors, chargeColor } from '../theme/colors';
import { mockCar, mockStations, mockSpending } from '../data/mockData';

const chargeHint = (pct: number) => {
  if (pct < 20) return 'Зарядитесь до поездки';
  if (pct <= 75) return 'Найдите станцию заранее';
  return 'Можно ехать';
};

export function HomeScreen({ navigation }: any) {
  const { chargePct, rangeKm, model } = mockCar;
  const color = chargeColor(chargePct);
  const { month } = mockSpending;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Привет 👋</Text>
          <Text style={styles.carModel}>{model}</Text>
        </View>

        {/* Charge widget */}
        <View style={styles.card}>
          <ChargeRing pct={chargePct} size={200} />
          <View style={styles.chargeInfo}>
            <Text style={styles.range}>{rangeKm} км запаса хода</Text>
            <View style={[styles.hintBadge, { backgroundColor: color + '22' }]}>
              <Text style={[styles.hintText, { color }]}>{chargeHint(chargePct)}</Text>
            </View>
          </View>
        </View>

        {/* Nearby stations */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Ближайшие станции</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Stations')}>
            <Text style={styles.seeAll}>Все →</Text>
          </TouchableOpacity>
        </View>
        {mockStations.slice(0, 4).map((s) => (
          <StationCard key={s.id} station={s} />
        ))}

        {/* Monthly spending */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Расходы за месяц</Text>
          <View style={styles.spendRow}>
            <View style={styles.spendItem}>
              <Text style={styles.spendValue}>{month.charged.toLocaleString()} ₸</Text>
              <Text style={styles.spendLabel}>на зарядку</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.spendItem}>
              <Text style={[styles.spendValue, { color: colors.success }]}>
                +{month.saved.toLocaleString()} ₸
              </Text>
              <Text style={styles.spendLabel}>экономия vs бензин</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Spending')}>
            <Text style={[styles.seeAll, { marginTop: 8 }]}>Подробнее →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1, paddingHorizontal: 16 },
  header: { paddingTop: 16, paddingBottom: 8 },
  greeting: { color: colors.muted, fontSize: 14 },
  carModel: { color: colors.text, fontSize: 24, fontWeight: '700', marginTop: 2 },
  card: { backgroundColor: colors.card, borderRadius: 20, padding: 20, marginBottom: 16, alignItems: 'center' },
  chargeInfo: { alignItems: 'center', marginTop: 12, gap: 8 },
  range: { color: colors.text, fontSize: 18, fontWeight: '600' },
  hintBadge: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20 },
  hintText: { fontSize: 13, fontWeight: '600' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '700' },
  seeAll: { color: colors.accent, fontSize: 14 },
  spendRow: { flexDirection: 'row', marginTop: 12, width: '100%' },
  spendItem: { flex: 1, alignItems: 'center' },
  spendValue: { color: colors.text, fontSize: 20, fontWeight: '700' },
  spendLabel: { color: colors.muted, fontSize: 12, marginTop: 4 },
  divider: { width: 1, backgroundColor: colors.border },
});
