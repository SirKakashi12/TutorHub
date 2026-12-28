import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { sessions } from '../data/sessions';
import BookSessionScreen from '../screens/BookSessionScreen';
import SessionDetailsScreen from '../screens/SessionDetailsScreen';
import { colors } from '../theme';
import AppTabs from './AppTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.navy }, headerTintColor: '#fff' }}>
        <Stack.Screen name="Tabs" component={AppTabs} options={{ headerShown: false }} />
        <Stack.Screen name="SessionDetails" component={SessionDetailsScreen}
          options={({ route }) => ({
            title: sessions.find((s) => s.id === route.params.sessionId)?.subject ?? 'Session',
          })} />
        <Stack.Screen name="BookSession" component={BookSessionScreen}
          options={{ presentation: 'modal', title: 'Book Session' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
