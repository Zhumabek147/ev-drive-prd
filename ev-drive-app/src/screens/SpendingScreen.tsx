import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { mockSpending, mockSessions } from '../data/mockData';

const PERIODS = ['Месяц', 'Квартал', 'Год'] as const;
type Period = typeof PERIODS[number];

const periodKey: Record<Period, keyof typeof mockSpending> = {
  'Месяц': 'month',
  'Квартал': 'quarter',
  'Год': 'year',
};

const BAR_DATA = [
  { month: 'Янв', ev: 12000, gas: 28000 },
  { month: 'Фев', ev: 14500, gas: 28000 },
  { month: 'Мар', ev: 18000, gas: 28000 },
  { month: 'Апр', ev: 15000, gas: 28000 },
  { month: 'Май', ev: 20000, gas: 28000 },
  { month: 'Июн', ev: 18500, gas: 28000 },
];

export function SpendingScreen() {
  const [period, setPeriod] = useState<Period>('Месяц');
  const data = mockSpending[periodKey[period]];
  const maxVal = Math.max(...BAR_DATA.map((d) => d.gas));

  const metrics = [
    { label: 'На зарядку', value: `${data.charged.toLocaleString()} ₸`, color: colors.accent },
    { label: 'Потреблено', value: `${data.kwh} кВт·ч`, color: colors.text },
    { label: 'Экономия', value: `+${data.saved.toLocaleString()} ₸`, color: colors.success },
    { label: 'CO₂ сэкономлено', value: `${data.co2} кг`, color: colors.success },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Расходы</Text>

        {/* Period toggle */}
        <View style={styles.toggle}>
          {PERIODS.map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.toggleBtn, period === p && styles.toggleBtnActive]}
              onPress={() => setPeriod(p)}
            >
              <Text style={[styles.toggleText, period === p && styles.toggleTextActive]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Metrics */}
        <View style={styles.metricsGrid}>
          {metrics.map((m) => (
            <View key={m.label} style={styles.metricCard}>
              <Text style={[styles.metricValue, { color: m.color }]}>{m.value}</Text>
              <Text style={styles.metricLabel}>{m.label}</Text>
            </View>
          ))}
        </View>

        {/* Chart */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>EV vs Бензин (₸)</Text>
          <View style={styles.chart}>
            {BAR_DATA.map((d) => (
              <View key={d.month} style={styles.barGroup}>
                <View style={styles.bars}>
                  <View style={[styles.bar, { height: (d.ev / maxVal) * 100, backgroundColor: colors.accent }]} />
                  <View style={[styles.bar, { height: (d.gas / maxVal) * 100, backgroundColor: colors.border }]} />
                </View>
                <Text style={styles.barLabel}>{d.month}</Text>
              </View>
            ))}
          </View>
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: colors.accent }]} />
              <Text style={styles.legendText}>EV</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: colors.border }]} />
              <Text style={styles.legendText}>Бензин</Text>
            </View>
          </View>
        </View>

        {/* Sessions */}
        <Text style={styles.cardTitle}>История сессий</Text>
        {mockSessions.map((s) => (
          <View key={s.id} style={styles.sessionRow}>
            <View style={styles.flex}>
              <Text style={styles.sessionStation}>{s.station}</Text>
              <Text style={styles.sessionDate}>{s.date}</Text>
            </View>
            <View style={styles.sessionRight}>
              <Text style={styles.sessionAmount}>{s.amount.toLocaleString()} ₸</Text>
              <Text style={styles.sessionKwh}>{s.kwh} кВт·ч</Text>
            </View>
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
  toggle: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 12, padding: 4, marginBottom: 16 },
  toggleBtn: { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  toggleBtnActive: { backgroundColor: colors.accent },
  toggleText: { color: colors.muted, fontSize: 14, fontWeight: '600' },
  toggleTextActive: { color: '#fff' },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 },
  metricCard: { flex: 1, minWidth: '45%', backgroundColor: colors.card, borderRadius: 16, padding: 16 },
  metricValue: { fontSize: 20, fontWeight: '700' },
  metricLabel: { color: colors.muted, fontSize: 12, marginTop: 4 },
  card: { backgroundColor: colors.card, borderRadius: 20, padding: 20, marginBottom: 16 },
  cardTitle: { color: colors.text, fontSize: 16, fontWeight: '700', marginBottom: 16 },
  chart: { flexDirection: 'row', height: 120, alignItems: 'flex-end', justifyContent: 'space-between' },
  barGroup: { alignItems: 'center', flex: 1 },
  bars: { flexDirection: 'row', alignItems: 'flex-end', gap: 3 },
  bar: { width: 10, borderRadius: 4 },
  barLabel: { color: colors.muted, fontSize: 10, marginTop: 4 },
  legend: { flexDirection: 'row', gap: 16, marginTop: 12 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { color: colors.muted, fontSize: 12 },
  sessionRow: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    alignItems: 'center',
  },
  flex: { flex: 1 },
  sessionStation: { color: colors.text, fontSize: 14, fontWeight: '600' },
  sessionDate: { color: colors.muted, fontSize: 12, marginTop: 2 },
  sessionRight: { alignItems: 'flex-end' },
  sessionAmount: { color: colors.text, fontSize: 15, fontWeight: '700' },
  sessionKwh: { color: colors.muted, fontSize: 12 },
});
