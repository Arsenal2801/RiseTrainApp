import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Modal, Platform, TouchableOpacity } from 'react-native';
import { useAlarmStore } from '@/store/useAlarmStore';
import AlarmForm from '@/components/AlarmForm';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import * as Permissions from 'expo-permissions';

const requestPermissions = async () => {
  if (Platform.OS !== 'web') {
    const { status } = await Permissions.askAsync(Permissions.NOTIFICATIONS);
    if (status !== 'granted') {
      alert('Se requieren permisos de notificación para activar alarmas.');
    }
  }
};

const Fab = ({ onPress }: { onPress: () => void }) => (
  <TouchableOpacity style={styles.fab} onPress={onPress}>
    <Ionicons name="add" size={32} color="#fff" />
  </TouchableOpacity>
);

const HomeScreen = () => {
  const alarms = useAlarmStore((state) => state.alarms);
  const toggleAlarm = useAlarmStore((state) => state.toggleAlarm);
  const [modalVisible, setModalVisible] = useState(false);

  React.useEffect(() => {
    requestPermissions();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bienvenido a RiseTrain</Text>
        <Text style={styles.text}>Tus alarmas/portales:</Text>
      </View>
      <FlatList
        data={alarms}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.alarmCard}>
            <Text style={styles.alarmText}>{item.time} - {item.active ? 'Activa' : 'Inactiva'}</Text>
            <TouchableOpacity onPress={() => toggleAlarm(item.id)}>
              <Ionicons name={item.active ? 'alarm' : 'notifications-off'} size={24} color="#7F5AF0" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.text}>No hay alarmas configuradas.</Text>}
        contentContainerStyle={{ paddingBottom: 120 }}
        style={styles.list}
      />
      <Fab onPress={() => setModalVisible(true)} />
      <Modal visible={modalVisible} animationType="fade" transparent onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalBg}>
          <View style={styles.modalCardCustom}>
            <TouchableOpacity style={styles.closeBtnCustom} onPress={() => setModalVisible(false)}>
              <Ionicons name="close" size={28} color="#fff" />
            </TouchableOpacity>
            <Ionicons name="alarm" size={40} color="#F5F5F5" style={styles.modalIcon} />
            <Text style={styles.modalTitle}>Agregar nueva alarma</Text>
            <AlarmForm onAdded={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#181A20',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 0,
    justifyContent: 'flex-start',
  },
  header: {
    paddingTop: 32,
    paddingBottom: 12,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  list: {
    flexGrow: 0,
    marginBottom: 0,
  },
  title: {
    color: '#F5F5F5',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  text: {
    color: '#F5F5F5',
    fontSize: 16,
    marginBottom: 4,
    textAlign: 'center',
  },
  alarmCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#23262F',
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
  },
  alarmText: {
    flex: 1,
    color: '#F5F5F5',
    fontSize: 16,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    backgroundColor: '#7F5AF0',
    borderRadius: 32,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    zIndex: 10,
  },
  modalBg: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(24,26,32,0.85)', // fondo oscuro neutro
  },
  modalCardCustom: {
    backgroundColor: '#23262F',
    borderColor: '#444',
    borderWidth: 2,
    padding: 32,
    borderRadius: 24,
    width: '85%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
    position: 'relative',
  },
  modalIcon: {
    marginBottom: 8,
  },
  modalTitle: {
    color: '#F5F5F5', // texto claro
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 18,
    textAlign: 'center',
    letterSpacing: 1,
  },
  closeBtnCustom: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'transparent',
    padding: 0,
    zIndex: 20,
  },
});

export default HomeScreen;
