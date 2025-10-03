import AppNavigator from '@/navigation/AppNavigator';
import { StatusBar } from 'expo-status-bar';
import React from 'react';

export default function App() {
  return (
    <>
      <AppNavigator />
      <StatusBar style="auto" />
    </>
  );
}
