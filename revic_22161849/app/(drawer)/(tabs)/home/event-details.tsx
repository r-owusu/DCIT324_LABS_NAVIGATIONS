import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

export default function EventDetails() {
  const { title, date, description } = useLocalSearchParams<{
    title?: string;
    date?: string;
    description?: string;
  }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.date}>{date}</Text>
      <Text style={styles.description}>{description}</Text>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '700', color: '#111', marginBottom: 6 },
  date: { fontSize: 13, color: '#1a73e8', marginBottom: 16 },
  description: { fontSize: 16, color: '#444', lineHeight: 24 },
  backBtn: { marginTop: 32 },
  backText: { fontSize: 16, color: '#1a73e8' },
});
