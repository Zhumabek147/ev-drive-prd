import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Slider } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChargeRing } from '../components/ChargeRing';
import { colors, chargeColor } from '../theme/colors';
import { mockCar } from '../data/mockData';

export function ChargeScreen() {
  const { chargePct, rangeKm, batteryKwh, batteryTempC, isCharging, chargingPowerKw } = mockCar;
  const [threshold, setThreshold] = useState(20);
  const color = chargeColor(chargePct);

  const stats = [
    { label: 'Пробег EV (месяц)', value: '1 240 км' },
    { label: 'Потребление', value: '285 кВт·ч' },
    { label: 'Температура АКБ', value: `${batteryTempC}°C` },
    { label: 'Ёмкость АКБ', value: `${batteryKwh} кВт·ч` },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Заряд</Text>

        <View style={styles.card}>
          <ChargeRing pct={chargePct} size={220} strokeWidth={16} />
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoValue}>{rangeKm} км</Text>
              <Text style={styles.infoLabel}>запас хода</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={[styles.infoValue, { color: isCharging ? colors.success : colors.muted }]}>
                {isCharging ? `${chargingPowerKw} кВт` : 'Нет зарядки'}
              </Text>
              <Text style={styles.infoLabel}>мощность</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Порог уведомления</Text>
          <Text style={[styles.thresholdVal, { color }]}>{threshold}%</Text>
          <Slider
            style={styles.slider}
            minimumValue={5}
            maximumValue={50}
            step={5}
            value={threshold}
            onValueChange={setThreshold}
            minimumTrackTintColor={color}
            maximumTrackTintColor={colors.border}
            thumbTintColor={color}
          />
          <Text style={styles.sliderHint}>
            Уведомление придёт, когда заряд упадёт ниже {threshold}%
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Статистика месяца</Text>
          {stats.map((s) => (
            <View key={s.label} style={styles.statRow}>
              <Text style={styles.statLabel}>{s.label}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1, paddingHorizontal: 16 },
  title: { color: colors.text, fontSize: 28, fontWeight: '700', paddingTop: 16, paddingBottom: 16 },
  card: { backgroundColor: colors.card, borderRadius: 20, padding: 20, marginBottom: 16, alignItems: 'center' },
  infoRow: { flexDirection: 'row', marginTop: 16, gap: 32 },
  infoItem: { alignItems: 'center' },
  infoValue: { color: colors.text, fontSize: 20, fontWeight: '700' },
  infoLabel: { color: colors.muted, fontSize: 12, marginTop: 4 },
  cardTitle: { color: colors.text, fontSize: 16, fontWeight: '700', alignSelf: 'flex-start', marginBottom: 12 },
  thresholdVal: { fontSize: 36, fontWeight: '800' },
  slider: { width: '100%', height: 40 },
  sliderHint: { color: colors.muted, fontSize: 12, textAlign: 'center' },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  statLabel: { color: colors.muted, fontSize: 14 },
  statValue: { color: colors.text, fontSize: 14, fontWeight: '600' },
});
