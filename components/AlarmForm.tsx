import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useAlarmStore } from '@/store/useAlarmStore';
import { Alarm } from '@/models/Alarm';
import { Ionicons } from '@expo/vector-icons';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import * as Notifications from 'expo-notifications';

interface AlarmFormProps {
  onAdded?: () => void;
}

const AlarmForm: React.FC<AlarmFormProps> = ({ onAdded }) => {
  const [time, setTime] = useState('');
  const [pickerVisible, setPickerVisible] = useState(false);
  const addAlarm = useAlarmStore((state) => state.addAlarm);

  const handleConfirm = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    setTime(`${hours}:${minutes}`);
    setPickerVisible(false);
  };

  const scheduleNotification = async (alarmTime: string) => {
    const now = new Date();
    const [hour, minute] = alarmTime.split(':').map(Number);
    let alarmDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0);
    if (alarmDate <= now) {
      alarmDate.setDate(alarmDate.getDate() + 1);
    }
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '¡Portal abierto!',
        body: '¡Es hora de tu reto en RiseTrain!',
        sound: true,
      },
      trigger: { date: alarmDate },
    });
  };

  const handleAddAlarm = async () => {
    if (!time) return;
    const newAlarm: Alarm = {
      id: Math.random().toString(36).substr(2, 9),
      time,
      active: true,
    };
    addAlarm(newAlarm);
    await scheduleNotification(time);
    setTime('');
    if (onAdded) onAdded();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Hora de la alarma</Text>
      <TouchableOpacity style={styles.inputRow} onPress={() => setPickerVisible(true)}>
        <Ionicons name="time" size={24} color="#7F5AF0" style={{ marginRight: 8 }} />
        <Text style={styles.input}>{time ? time : 'Selecciona hora'}</Text>
      </TouchableOpacity>
      <DateTimePickerModal
        isVisible={pickerVisible}
        mode="time"
        onConfirm={handleConfirm}
        onCancel={() => setPickerVisible(false)}
        cancelTextIOS="Cancelar"
        confirmTextIOS="Confirmar"
        locale="es_ES"
      />
      <TouchableOpacity style={styles.button} onPress={handleAddAlarm}>
        <Text style={styles.buttonText}>Agregar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 8,
  },
  label: {
    color: '#F5F5F5',
    fontSize: 16,
    marginBottom: 8,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#23262F',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 16,
    width: '90%',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    color: '#F5F5F5',
    fontSize: 18,
    paddingVertical: 2,
    backgroundColor: 'transparent',
    marginLeft: 4,
  },
  button: {
    backgroundColor: '#7F5AF0',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 32,
    marginTop: 8,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default AlarmForm;
