import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import HomeScreen from './src/screens/HomeScreen';
import MealListScreen from './src/screens/MealListScreen';
import MealDetailsScreen from './src/screens/MealDetailsScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerTintColor: '#2E9E5B' }}>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: "What's Cooking?" }} />
      <Stack.Screen
        name="MealList"
        component={MealListScreen}
        options={({ route }) => ({ title: route.params.category || route.params.search })}
      />
      <Stack.Screen name="MealDetails" component={MealDetailsScreen} options={{ title: 'Meal Details' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarActiveTintColor: '#2E9E5B',
            tabBarInactiveTintColor: '#888888',
            tabBarIcon: ({ color, size }) => {
              const iconName = route.name === 'HomeTab' ? 'home' : 'heart';
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen
            name="HomeTab"
            component={HomeStack}
            options={{ title: 'Home', headerShown: false }}
          />
          <Tab.Screen name="Favorites" component={FavoritesScreen} />
        </Tab.Navigator>
      </NavigationContainer>
      <StatusBar style="dark" />
    </>
  );
}
