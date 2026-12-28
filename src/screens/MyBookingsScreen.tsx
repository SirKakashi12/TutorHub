import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export default function MyBookingsScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>You have no bookings yet.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  text: { color: colors.muted },
});
