import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const reminderKey = (bookingId: number) => `tutorhub-reminder-${bookingId}`;

export async function toggleSessionReminder(
  bookingId: number,
  subject: string,
  room: string
): Promise<string> {
  const key = reminderKey(bookingId);
  const savedId = await AsyncStorage.getItem(key);

  if (savedId) {
    await Notifications.cancelScheduledNotificationAsync(savedId);
    await AsyncStorage.removeItem(key);
    return 'Reminder cancelled.';
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('tutoring-reminders', {
      name: 'Tutoring reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  const current = await Notifications.getPermissionsAsync();
  const permission = current.granted ? current : await Notifications.requestPermissionsAsync();
  if (!permission.granted) {
    throw new Error('Notification permission was not granted. Enable notifications in device settings to schedule reminders.');
  }

  const existing = await Notifications.getAllScheduledNotificationsAsync();
  const duplicate = existing.find((item) => item.content.data?.bookingId === bookingId);
  if (duplicate) {
    await AsyncStorage.setItem(key, duplicate.identifier);
    return 'A reminder is already scheduled for this booking.';
  }

  const identifier = await Notifications.scheduleNotificationAsync({
    content: {
      title: `Tutoring reminder: ${subject}`,
      body: `Your session is in ${room}.`,
      data: { bookingId },
    },
    trigger: null,
  });

  await AsyncStorage.setItem(key, identifier);
  return 'Reminder scheduled. It will appear as a local notification now.';
}
