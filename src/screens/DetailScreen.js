import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { deleteItem } from '../storage';
import { getStatus } from '../utils';
import { cancelReminder } from '../notifications';

export default function DetailScreen({ route, navigation }) {
  const { item } = route.params;
  const status = getStatus(item.expiry);

  const remove = async () => {
    try {
      await deleteItem(item.id);
    } catch {
      return Alert.alert('Not deleted', 'Something went wrong. Please try again.');
    }
    cancelReminder(item.reminderId).catch(() => {});
    navigation.goBack();
  };

  const confirm = () => Alert.alert('Delete item?', item.name, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: remove },
  ]);

  return (
    <View style={{ padding: 16 }}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.line}>Category: {item.category}</Text>
      <Text style={styles.line}>Expiry date: {item.expiry}</Text>
      <Text style={[styles.line, { color: status.color, fontWeight: 'bold' }]}>{status.label}</Text>
      <Text style={styles.line}>Reminder: {item.reminderId ? 'set for one day before' : 'not set'}</Text>
      <Pressable style={styles.button} onPress={confirm}>
        <Text style={styles.buttonText}>Delete item</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  name: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  line: { fontSize: 16, marginTop: 8 },
  button: { backgroundColor: '#DC2626', padding: 16, borderRadius: 8, marginTop: 30 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
});
