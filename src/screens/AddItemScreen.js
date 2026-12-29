import { useState } from 'react';
import { ScrollView, View, Text, TextInput, Pressable, Alert, StyleSheet } from 'react-native';
import { addItem } from '../storage';
import { parseDate, formatDate } from '../utils';
import { scheduleReminder } from '../notifications';

const CATEGORIES = ['Dairy', 'Bakery', 'Fruit', 'Vegetable', 'Other'];

export default function AddItemScreen({ navigation }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Dairy');
  const [expiry, setExpiry] = useState('');
  const [saving, setSaving] = useState(false);

  const addDays = (n) => {
    const date = new Date();
    date.setDate(date.getDate() + n);
    setExpiry(formatDate(date));
  };

  const save = async () => {
    const date = parseDate(expiry);
    if (!name.trim()) return Alert.alert('Name missing', 'Enter the food name.');
    if (!date) return Alert.alert('Wrong date', 'Use YYYY-MM-DD, for example 2027-01-15.');
    setSaving(true);
    const item = { id: Date.now().toString(), name: name.trim(), category, expiry: formatDate(date) };
    try {
      item.reminderId = await scheduleReminder(item.name, item.expiry);
    } catch {
      item.reminderId = null; // a failed reminder must not stop saving
    }
    try {
      await addItem(item);
      navigation.goBack();
    } catch {
      setSaving(false);
      Alert.alert('Not saved', 'Something went wrong. Please try again.');
    }
  };

  const chip = (label, onPress, selected) => (
    <Pressable key={label} onPress={onPress} style={[styles.chip, selected && styles.selected]}>
      <Text style={selected && { color: '#fff' }}>{label}</Text>
    </Pressable>
  );

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Food name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Milk" />

      <Text style={styles.label}>Category</Text>
      <View style={styles.row}>{CATEGORIES.map((c) => chip(c, () => setCategory(c), c === category))}</View>

      <Text style={styles.label}>Expiry date (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={expiry} onChangeText={setExpiry} placeholder="2027-01-15" />
      <View style={styles.row}>{[1, 3, 7, 30].map((n) => chip(`+${n} days`, () => addDays(n)))}</View>

      <Pressable style={styles.button} onPress={save} disabled={saving}>
        <Text style={styles.buttonText}>Save item</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  label: { fontWeight: 'bold', marginTop: 14, marginBottom: 6 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#14532D' },
  selected: { backgroundColor: '#14532D' },
  button: { backgroundColor: '#14532D', padding: 16, borderRadius: 8, marginTop: 24 },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 16, fontWeight: 'bold' },
});
