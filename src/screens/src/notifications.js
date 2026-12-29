import { Platform } from 'react-native';
import { isRunningInExpoGo } from 'expo';
import { parseDate } from './utils';

// Expo Go on Android does not fully support notifications, so skip them there.
const supported = !(Platform.OS === 'android' && isRunningInExpoGo());
const Notifications = supported ? require('expo-notifications') : null;

Notifications?.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Reminder at 9 AM, one day before expiry. Returns the notification id or null.
export async function scheduleReminder(name, expiry) {
  if (!Notifications) return null;
  const when = parseDate(expiry);
  when.setDate(when.getDate() - 1);
  when.setHours(9, 0, 0, 0);
  if (when <= new Date()) return null;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('expiry', {
      name: 'Expiry reminders',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const { granted } = await Notifications.requestPermissionsAsync();
  if (!granted) return null;

  return Notifications.scheduleNotificationAsync({
    content: { title: 'Food expiring tomorrow', body: `Use your ${name} soon.` },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: when,
      channelId: 'expiry',
    },
  });
}

export async function cancelReminder(id) {
  if (Notifications && id) await Notifications.cancelScheduledNotificationAsync(id);
}
