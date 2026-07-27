import { View, Text, FlatList, StyleSheet } from 'react-native';

const courses = [
  { code: 'DCIT201', title: 'Programming I', credits: 3 },
  { code: 'DCIT203', title: 'Digital Logic', credits: 3 },
  { code: 'DCIT205', title: 'Multimedia', credits: 3 },
  { code: 'DCIT207', title: 'Web Dev', credits: 3 },
  { code: 'MATH223', title: 'Calculus II', credits: 4 },
];

export default function Courses() {
  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={courses}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text style={styles.code}>{item.code}</Text>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.credits}>{item.credits} cr</Text>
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
    gap: 8,
  },
  code: { fontSize: 13, fontWeight: '700', color: '#1a73e8', width: 72 },
  title: { flex: 1, fontSize: 14, color: '#111' },
  credits: { fontSize: 13, color: '#555' },
});
