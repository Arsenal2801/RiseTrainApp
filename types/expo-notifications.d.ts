declare module 'expo-notifications' {
  export interface NotificationContentInput {
    title?: string;
    body?: string;
    sound?: boolean | string;
    data?: object;
    subtitle?: string;
    badge?: number;
    vibrate?: boolean;
  }

  export interface DateTriggerInput {
    date: Date;
    repeats?: boolean;
  }

  export interface ScheduleNotificationRequest {
    content: NotificationContentInput;
    trigger: DateTriggerInput;
  }

  export function scheduleNotificationAsync(request: ScheduleNotificationRequest): Promise<string>;
}
