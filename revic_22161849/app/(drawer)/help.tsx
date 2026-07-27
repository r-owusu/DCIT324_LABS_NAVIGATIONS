import { View, Text, StyleSheet } from 'react-native';

const faqs = [
  { q: 'How to reset password?', a: 'Use the forgot password link.' },
  { q: 'Where are my courses?', a: 'Under the Courses tab.' },
  { q: 'How to contact support?', a: 'Email support@campus.com.' },
];

export default function Help() {
  return (
    <View style={styles.container}>
      {faqs.map((faq, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.question}>Q: {faq.q}</Text>
          <Text style={styles.answer}>A: {faq.a}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12, backgroundColor: '#fff' },
  card: { backgroundColor: '#f0f4ff', borderRadius: 8, padding: 12 },
  question: { fontSize: 15, fontWeight: '600', color: '#111' },
  answer: { fontSize: 14, color: '#444', marginTop: 4 },
});
