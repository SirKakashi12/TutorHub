import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useBookings } from '@/hooks/useBookings';
import MyBookingsScreen from '@/screens/MyBookingsScreen';
import ProfileScreen from '@/screens/ProfileScreen';
import SessionsScreen from '@/screens/SessionsScreen';
import { colors } from '@/theme';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

export default function AppTabs() {
  const { bookings } = useBookings();

  return (
    <Tab.Navigator screenOptions={{
      headerStyle: { backgroundColor: colors.navy },
      headerTintColor: '#fff',
      tabBarActiveTintColor: colors.navy,
    }}>
      <Tab.Screen name="Sessions" component={SessionsScreen} options={{
        tabBarIcon: ({ color, size }) => <Ionicons name="school" color={color} size={size} />,
      }} />
      <Tab.Screen name="MyBookings" component={MyBookingsScreen} options={{
        title: 'My Bookings',
        tabBarBadge: bookings.length > 0 ? bookings.length : undefined,
        tabBarIcon: ({ color, size }) => <Ionicons name="calendar" color={color} size={size} />,
      }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{
        tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} />,
      }} />
    </Tab.Navigator>
  );
}
