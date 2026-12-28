import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export default function ProfileScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Your profile will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  text: { color: colors.muted },
});
