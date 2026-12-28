import { useState } from 'react';
import { Alert, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '@/context/AuthContext';
import { useProfileStore } from '@/store/useProfileStore';
import { colors } from '@/theme';

export default function ProfileScreen() {
  const { session, signOut } = useAuth();
  const photoUri = useProfileStore((state) => state.photoUri);
  const setPhotoUri = useProfileStore((state) => state.setPhotoUri);
  const [pending, setPending] = useState(false);

  const choosePhoto = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      });
      if (!result.canceled && result.assets[0]) setPhotoUri(result.assets[0].uri);
    } catch {
      Alert.alert('Photo unavailable', 'Unable to open your photo gallery.');
    }
  };

  const takePhoto = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        if (!permission.canAskAgain) {
          Alert.alert('Camera permission blocked', 'Enable camera access in device settings.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open settings', onPress: () => Linking.openSettings() },
          ]);
        } else {
          Alert.alert('Camera permission required', 'Allow camera access to take a profile photo.');
        }
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      });
      if (!result.canceled && result.assets[0]) setPhotoUri(result.assets[0].uri);
    } catch {
      Alert.alert('Camera unavailable', 'Unable to open the device camera.');
    }
  };

  const logout = () => {
    Alert.alert('Log out?', 'You will return to the login screen.', [
      { text: 'Stay', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: async () => {
          setPending(true);
          try {
            const result = await signOut();
            if (result.error) Alert.alert('Unable to log out', 'Please try again.');
          } catch {
            Alert.alert('Unable to log out', 'Check your connection and try again.');
          } finally {
            setPending(false);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.screen}>
      {photoUri ? (
        <Image source={{ uri: photoUri }} style={styles.avatar} />
      ) : (
        <View style={styles.avatarPlaceholder}><Text style={styles.avatarText}>?</Text></View>
      )}
      <Text style={styles.email}>{session?.user.email ?? 'TutorHub student'}</Text>
      <Pressable style={styles.button} onPress={choosePhoto}>
        <Text style={styles.buttonText}>Choose from gallery</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={takePhoto}>
        <Text style={styles.buttonText}>Take a photo</Text>
      </Pressable>
      {photoUri && <Pressable onPress={() => setPhotoUri(null)}><Text style={styles.remove}>Remove profile photo</Text></Pressable>}
      <Pressable disabled={pending} style={styles.logout} onPress={logout}>
        <Text style={styles.logoutText}>{pending ? 'Logging out...' : 'Log out'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 14, backgroundColor: colors.background },
  avatar: { width: 132, height: 132, borderRadius: 66, backgroundColor: colors.border },
  avatarPlaceholder: { width: 132, height: 132, borderRadius: 66, backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 42, color: colors.muted },
  email: { fontSize: 17, fontWeight: '600', color: colors.text, marginBottom: 8 },
  button: { width: '100%', padding: 13, borderRadius: 10, alignItems: 'center', backgroundColor: colors.blue },
  buttonText: { color: '#fff', fontWeight: '600' },
  remove: { color: colors.error, padding: 8 },
  logout: { width: '100%', marginTop: 20, padding: 13, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: colors.error },
  logoutText: { color: colors.error, fontWeight: '700' },
});
