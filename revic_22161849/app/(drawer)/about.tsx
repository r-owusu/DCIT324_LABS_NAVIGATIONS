import { View, Text, StyleSheet } from 'react-native';

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.appName}>Campus Connect</Text>
      <Text style={styles.description}>A simple student information app.</Text>
      <View style={styles.divider} />
      <Text style={styles.label}>Student Name</Text>
      <Text style={styles.value}>Revic</Text>
      <Text style={styles.label}>Student ID</Text>
      <Text style={styles.value}>22161849</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff' },
  appName: { fontSize: 26, fontWeight: 'bold', color: '#111', marginBottom: 8 },
  description: { fontSize: 15, color: '#555' },
  divider: { height: 1, backgroundColor: '#ddd', marginVertical: 20 },
  label: { fontSize: 12, color: '#888', marginTop: 12, textTransform: 'uppercase' },
  value: { fontSize: 16, color: '#111', marginTop: 2 },
});
