import * as Location from 'expo-location';
import { Linking } from 'react-native';
import { supabase } from '@/services/supabase';
import { getDistanceInMeters } from '@/utils/distance';
import type { TutorSession } from '@/types/tutoring';

export type CheckInResult = { allowed: boolean; distance: number; message: string };

export async function checkInToSession(bookingId: number, session: TutorSession): Promise<CheckInResult> {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (!permission.granted) {
    if (!permission.canAskAgain) {
      await Linking.openSettings();
      throw new Error('Location permission is blocked. Enable it in your device settings, then try again.');
    }
    throw new Error('Location permission is required to check in.');
  }

  let position: Location.LocationObject;
  try {
    position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  } catch {
    throw new Error('Unable to get your current location. Check that device location is enabled.');
  }

  const distance = getDistanceInMeters(
    position.coords.latitude,
    position.coords.longitude,
    session.lat,
    session.lng
  );

  if (distance > 200) {
    return {
      allowed: false,
      distance,
      message: `You are ${Math.round(distance)} meters away. Check-in is allowed within 200 meters.`,
    };
  }

  const { error } = await supabase
    .from('bookings')
    .update({ checked_in: true })
    .eq('id', bookingId);

  if (error) throw new Error('Your location is within range, but we could not save the check-in.');
  return { allowed: true, distance, message: `Check-in successful. You are ${Math.round(distance)} meters from the session location.` };
}
