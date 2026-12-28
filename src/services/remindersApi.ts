import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const reminderKey = (bookingId: number) => `tutorhub-reminder-${bookingId}';
const weekdayIndex: Record<string, number> = {
  Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
};

function getNextReminderDate(day: string, startTime: string): Date {
  const [hourText, minuteText] = startTime.split(':');
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const targetDay = weekdayIndex[day];
  if (targetDay === undefined || !Number.isInteger(hour) || !Number.isInteger(minute)) {
    throw new Error('This session has an invalid schedule.');
  }

  const now = new Date();
  const reminder = new Date(now);
  const daysUntil = (targetDay - now.getDay() + 7) % 7;
  reminder.setDate(now.getDate() + daysUntil);
  reminder.setHours(hour, minute - 15, 0, 0);
  if (reminder.getTime() <= now.getTime()) reminder.setDate(reminder.getDate() + 7);
  return reminder;
}

export async function toggleSessionReminder(
  bookingId: number,
  subject: string,
  room: string,
  day: string,
  startTime: string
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

  const date = getNextReminderDate(day, startTime);
  const identifier = await Notifications.scheduleNotificationAsync({
    content: {
      title: `Tutoring reminder: ${subject}`,
      body: `Your session starts soon in ${room}.`,
      data: { bookingId },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date,
      channelId: 'tutoring-reminders',
    },
  });

  await AsyncStorage.setItem(key, identifier);
  return `Reminder scheduled for ${date.toLocaleString()}.`;
}

export async function cancelSessionReminder(bookingId: number): Promise<void> {
  const key = reminderKey(bookingId);
  const savedId = await AsyncStorage.getItem(key);
  if (savedId) {
    await Notifications.cancelScheduledNotificationAsync(savedId);
    await AsyncStorage.removeItem(key);
  }
}
