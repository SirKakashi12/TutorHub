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
    if (!permission.canAskAgain) {
      throw new Error('Notification permission is blocked. Enable it in device settings, then try again.');
    }
    throw new Error('Notification permission was not granted.');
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
      body: `Your tutoring session will be held in ${room}.`,
      data: { bookingId },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 10,
      channelId: 'tutoring-reminders',
    },
  });

  await AsyncStorage.setItem(key, identifier);
  return 'Reminder scheduled. A test notification will appear in about 10 seconds.';
}

export async function cancelSessionReminder(bookingId: number): Promise<void> {
  const key = reminderKey(bookingId);
  const savedId = await AsyncStorage.getItem(key);
  if (savedId) {
    await Notifications.cancelScheduledNotificationAsync(savedId);
    await AsyncStorage.removeItem(key);
  }
}
