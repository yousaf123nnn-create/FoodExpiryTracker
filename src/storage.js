import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'food_items';

export async function getItems() {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}

export async function addItem(item) {
  const items = await getItems();
  await AsyncStorage.setItem(KEY, JSON.stringify([...items, item]));
}

export async function deleteItem(id) {
  const items = await getItems();
  await AsyncStorage.setItem(KEY, JSON.stringify(items.filter((i) => i.id !== id)));
}
