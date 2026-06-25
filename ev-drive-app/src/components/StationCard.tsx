import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

interface Station {
  id: string;
  name: string;
  operator: string;
  connector: string;
  powerKw: number;
  tariff: number;
  free: number;
  total: number;
  distanceKm: number;
  status: string;
}

const statusColor = (s: string) =>
  s === 'available' ? colors.success : s === 'busy' ? colors.error : colors.warning;

const statusLabel = (s: string) =>
  s === 'available' ? 'Свободно' : s === 'busy' ? 'Занято' : 'Недоступно';

export function StationCard({ station, onPress }: { station: Station; onPress?: () => void }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.row}>
        <View style={styles.flex}>
          <Text style={styles.name}>{station.name}</Text>
          <Text style={styles.operator}>{station.operator}</Text>
        </View>
        <Text style={styles.distance}>{station.distanceKm} км</Text>
      </View>
      <View style={styles.row}>
        <View style={styles.tag}><Text style={styles.tagText}>{station.connector}</Text></View>
        <View style={styles.tag}><Text style={styles.tagText}>{station.powerKw} кВт</Text></View>
        <View style={[styles.tag, { backgroundColor: statusColor(station.status) + '22' }]}>
          <Text style={[styles.tagText, { color: statusColor(station.status) }]}>
            {statusLabel(station.status)}
          </Text>
        </View>
        <Text style={styles.tariff}>{station.tariff} ₸/кВт·ч</Text>
      </View>
      <Text style={styles.slots}>
        {station.free}/{station.total} мест свободно
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 8 },
  flex: { flex: 1 },
  name: { color: colors.text, fontSize: 15, fontWeight: '600' },
  operator: { color: colors.muted, fontSize: 12, marginTop: 2 },
  distance: { color: colors.muted, fontSize: 13 },
  tag: { backgroundColor: colors.surface, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  tagText: { color: colors.muted, fontSize: 12 },
  tariff: { color: colors.accent, fontSize: 13, fontWeight: '600', marginLeft: 'auto' },
  slots: { color: colors.muted, fontSize: 12 },
});
