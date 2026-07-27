import { View, Text, FlatList, StyleSheet } from 'react-native';

const timetable = [
  { day: 'Mon', time: '9:00-10:30', course: 'DCIT201', venue: 'Lab A' },
  { day: 'Tue', time: '11:00-12:30', course: 'DCIT203', venue: 'Hall 1' },
  { day: 'Wed', time: '14:00-15:30', course: 'DCIT205', venue: 'Studio' },
  { day: 'Thu', time: '8:00-9:30', course: 'DCIT207', venue: 'Lab B' },
  { day: 'Fri', time: '10:00-11:30', course: 'MATH223', venue: 'Hall 2' },
];

export default function Timetable() {
  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={timetable}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text style={styles.day}>{item.day}</Text>
          <View style={styles.info}>
            <Text style={styles.course}>{item.course}</Text>
            <Text style={styles.time}>{item.time} · {item.venue}</Text>
          </View>
        </View>
      )}
      keyExtractor={(_, i) => i.toString()}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f4ff',
    borderRadius: 8,
    padding: 12,
    gap: 12,
  },
  day: { fontSize: 15, fontWeight: '700', color: '#1a73e8', width: 36 },
  info: { flex: 1 },
  course: { fontSize: 14, fontWeight: '600', color: '#111' },
  time: { fontSize: 12, color: '#666', marginTop: 2 },
});
