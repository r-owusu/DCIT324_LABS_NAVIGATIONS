import { View, Text, FlatList, StyleSheet } from 'react-native';

const announcements = [
  { title: 'Exam Schedule', date: '2026-08-01', text: 'Final exams released.' },
  { title: 'Fees Payment', date: '2026-07-28', text: 'Deadline extended.' },
  { title: 'Club Week', date: '2026-08-10', text: 'Sign up now.' },
  { title: 'Maintenance', date: '2026-08-05', text: 'Library closed.' },
  { title: 'Scholarship', date: '2026-08-15', text: 'Apply by Friday.' },
];

export default function Announcements() {
  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={announcements}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{item.title} - {item.date}</Text>
          <Text style={styles.cardText}>{item.text}</Text>
        </View>
      )}
      keyExtractor={(_, i) => i.toString()}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  card: { backgroundColor: '#f0f4ff', borderRadius: 8, padding: 12 },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#111' },
  cardText: { fontSize: 14, color: '#444', marginTop: 4 },
});
