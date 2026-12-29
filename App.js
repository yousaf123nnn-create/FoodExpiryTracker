import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import AddItemScreen from './src/screens/AddItemScreen';
import DetailScreen from './src/screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        headerStyle: { backgroundColor: '#14532D' },
        headerTintColor: '#fff',
        contentStyle: { backgroundColor: '#F3F7F4' },
      }}>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Food Expiry Tracker' }} />
        <Stack.Screen name="Add" component={AddItemScreen} options={{ title: 'Add food item' }} />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Item details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
