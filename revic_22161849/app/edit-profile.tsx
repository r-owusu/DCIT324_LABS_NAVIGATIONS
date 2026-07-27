import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

export default function EditProfile() {
  const { name, bio, programme } = useLocalSearchParams<{
    name?: string;
    bio?: string;
    programme?: string;
  }>();

  const [newName, setNewName] = useState(name || '');
  const [newBio, setNewBio] = useState(bio || '');
  const [newProgramme, setNewProgramme] = useState(programme || '');

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} placeholder="Name" value={newName} onChangeText={setNewName} />

      <Text style={styles.label}>Bio</Text>
      <TextInput style={styles.input} placeholder="Bio" value={newBio} onChangeText={setNewBio} />

      <Text style={styles.label}>Programme</Text>
      <TextInput style={styles.input} placeholder="Programme" value={newProgramme} onChangeText={setNewProgramme} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          router.push({
            pathname: '/(drawer)/(tabs)/profile',
            params: { name: newName, bio: newBio, programme: newProgramme },
          });
        }}
      >
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff', gap: 4 },
  label: { fontSize: 12, color: '#888', textTransform: 'uppercase', marginTop: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#111',
    backgroundColor: '#fafafa',
  },
  button: {
    backgroundColor: '#1a73e8',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
