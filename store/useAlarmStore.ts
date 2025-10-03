import { create } from 'zustand';

interface Alarm {
  id: string;
  time: string;
  active: boolean;
}

interface AlarmState {
  alarms: Alarm[];
  addAlarm: (alarm: Alarm) => void;
  toggleAlarm: (id: string) => void;
}

export const useAlarmStore = create<AlarmState>((set) => ({
  alarms: [],
  addAlarm: (alarm) => set((state) => ({ alarms: [...state.alarms, alarm] })),
  toggleAlarm: (id) => set((state) => ({
    alarms: state.alarms.map((a) => a.id === id ? { ...a, active: !a.active } : a)
  })),
}));
