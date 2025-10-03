import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '@/screens/HomeScreen';
import ChallengeScreen from '@/screens/ChallengeScreen';
import RankingScreen from '@/screens/RankingScreen';
import ShopScreen from '@/screens/ShopScreen';
import ProfileScreen from '@/screens/ProfileScreen';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const TabNavigator = () => (
  <Tab.Navigator
    initialRouteName="Home"
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: '#7F5AF0',
      tabBarInactiveTintColor: '#F5F5F5',
      tabBarStyle: { backgroundColor: '#23262F', borderTopColor: '#7F5AF0' },
      tabBarIcon: ({ color, size }) => {
        switch (route.name) {
          case 'Home':
            return <Ionicons name="home" size={size} color={color} />;
          case 'Challenge':
            return <FontAwesome5 name="dumbbell" size={size} color={color} />;
          case 'Ranking':
            return <MaterialCommunityIcons name="trophy" size={size} color={color} />;
          case 'Shop':
            return <MaterialCommunityIcons name="shopping" size={size} color={color} />;
          case 'Profile':
            return <Ionicons name="person" size={size} color={color} />;
          default:
            return null;
        }
      },
    })}
  >
    <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
    <Tab.Screen name="Challenge" component={ChallengeScreen} options={{ title: 'Desafío' }} />
    <Tab.Screen name="Ranking" component={RankingScreen} options={{ title: 'Ranking' }} />
    <Tab.Screen name="Shop" component={ShopScreen} options={{ title: 'Tienda' }} />
    <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil' }} />
  </Tab.Navigator>
);

export default TabNavigator;
