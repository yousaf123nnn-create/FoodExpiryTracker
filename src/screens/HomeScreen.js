import { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getItems } from '../storage';
import { getStatus } from '../utils';

export default function HomeScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const insets = useSafeAreaInsets();

  // reload every time this screen is opened
  useFocusEffect(useCallback(() => {
    getItems()
      .then((data) => {
        setItems(data.sort((a, b) => a.expiry.localeCompare(b.expiry)));
        setError('');
      })
      .catch(() => setError('Could not load your items. Close the app and open it again.'));
  }, []));

  return (
    <View style={styles.screen}>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ListEmptyComponent={error ? null :
          <Text style={styles.empty}>No food items yet. Tap "Add item" to start tracking.</Text>}
        renderItem={({ item }) => {
          const status = getStatus(item.expiry);
          return (
            <Pressable style={[styles.card, { borderLeftColor: status.color }]}
              onPress={() => navigation.navigate('Detail', { item })}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>{item.category} | {item.expiry}</Text>
              <Text style={{ color: status.color, fontWeight: 'bold' }}>{status.label}</Text>
            </Pressable>
          );
        }}
      />
      <Pressable style={[styles.button, { bottom: insets.bottom + 16 }]}
        onPress={() => navigation.navigate('Add')}>
        <Text style={styles.buttonText}>Add item</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 8, borderLeftWidth: 8, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 80, fontSize: 16, color: '#555' },
  error: { color: '#DC2626', padding: 16 },
  button: { position: 'absolute', left: 16, right: 16, backgroundColor: '#14532D', padding: 16, borderRadius: 8 },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 16, fontWeight: 'bold' },
});
