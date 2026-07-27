import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

const events = [
  { id: '1', title: 'Soccer Finals', date: '2026-08-20', description: 'Inter-hall finals at 4pm.' },
  { id: '2', title: 'Career Fair', date: '2026-09-01', description: 'Companies on campus.' },
  { id: '3', title: 'Code Jam', date: '2026-08-25', description: '24-hour hackathon.' },
  { id: '4', title: 'Health Talk', date: '2026-08-22', description: 'Mental wellness.' },
  { id: '5', title: 'Movie Night', date: '2026-08-18', description: 'Outdoor screening.' },
];

export default function Feed() {
  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={events}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: '/(drawer)/(tabs)/home/event-details',
              params: { title: item.title, date: item.date, description: item.description },
            })
          }
        >
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.date}>{item.date}</Text>
          <Text style={styles.desc}>{item.description}</Text>
        </TouchableOpacity>
      )}
      keyExtractor={(item) => item.id}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  card: { backgroundColor: '#f0f4ff', borderRadius: 10, padding: 14 },
  title: { fontSize: 16, fontWeight: '700', color: '#111' },
  date: { fontSize: 12, color: '#1a73e8', marginTop: 2 },
  desc: { fontSize: 14, color: '#444', marginTop: 6 },
});
