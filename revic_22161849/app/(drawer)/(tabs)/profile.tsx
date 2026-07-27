import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function Profile() {
  const { name, indexNumber, programme, level, bio } = useLocalSearchParams<{
    name?: string;
    indexNumber?: string;
    programme?: string;
    level?: string;
    bio?: string;
  }>();

  const currentName = name || 'Revic';
  const currentIndex = indexNumber || '22161849';
  const currentProgramme = programme || 'BSc Computer Science';
  const currentLevel = level || '300';
  const currentBio = bio || 'A student.';

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{currentName[0]}</Text>
      </View>
      <View style={styles.card}>
        <Field label="Name" value={currentName} />
        <Field label="Index Number" value={currentIndex} />
        <Field label="Programme" value={currentProgramme} />
        <Field label="Level" value={currentLevel} />
        <Field label="Bio" value={currentBio} />
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push(
            `/edit-profile?name=${encodeURIComponent(currentName)}&bio=${encodeURIComponent(currentBio)}&programme=${encodeURIComponent(currentProgramme)}`
          )
        }
      >
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff', alignItems: 'center' },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1a73e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: 'bold' },
  card: {
    width: '100%',
    backgroundColor: '#f0f4ff',
    borderRadius: 12,
    padding: 16,
    gap: 12,
    marginBottom: 24,
  },
  field: {},
  fieldLabel: { fontSize: 11, color: '#888', textTransform: 'uppercase' },
  fieldValue: { fontSize: 16, color: '#111', marginTop: 2 },
  button: {
    backgroundColor: '#1a73e8',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
