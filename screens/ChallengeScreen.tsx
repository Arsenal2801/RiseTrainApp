import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ChallengeScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Desafío Diario</Text>
    {/* Aquí se muestra el reto físico, mental o combinado */}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#181A20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#F5F5F5',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default ChallengeScreen;
