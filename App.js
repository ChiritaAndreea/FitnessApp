import React from 'react';
import { NavigationContainer, DarkTheme as NavDarkTheme } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Provider as PaperProvider, MD3DarkTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import HomeScreen from './screens/HomeScreen';
import WorkoutHistoryScreen from './screens/WorkoutHistoryScreen';
import StepCounter from './screens/StepCounter';
import TimerScreen from './screens/TimerScreen';
import BMICalculator from './screens/BMICalculator';
import WorkoutPlans from './screens/WorkoutPlans';
import CalendarScreen from './screens/CalendarScreen'; // ← nou

const Drawer = createDrawerNavigator();

const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#bb86fc',
    background: '#121212',
    surface: '#1e1e1e',
    text: '#ffffff',
  }
};

export default function App() {
  return (
    <PaperProvider theme={darkTheme}>
      <NavigationContainer theme={NavDarkTheme}>
        <Drawer.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#121212' },
            headerTintColor: '#fff',
            drawerActiveTintColor: '#bb86fc',
            drawerInactiveTintColor: '#ccc',
            drawerStyle: { backgroundColor: '#1e1e1e' },
          }}
        >
          <Drawer.Screen
            name="Home"
            component={HomeScreen}
            options={{
              drawerIcon: () => <Icon name="home" size={24} color="#ffb300" />
            }}
          />
          <Drawer.Screen
            name="Workout History"
            component={WorkoutHistoryScreen}
            options={{
              drawerIcon: () => <Icon name="history" size={24} color="#29b6f6" />
            }}
          />
          <Drawer.Screen
            name="Step Counter"
            component={StepCounter}
            options={{
              drawerIcon: () => <Icon name="walk" size={24} color="#00e676" />
            }}
          />
          <Drawer.Screen
            name="Timer"
            component={TimerScreen}
            options={{
              drawerIcon: () => <Icon name="timer-outline" size={24} color="#f06292" />
            }}
          />
          <Drawer.Screen
            name="BMI Calculator"
            component={BMICalculator}
            options={{
              drawerIcon: () => <Icon name="calculator" size={24} color="#9575cd" />
            }}
          />
          <Drawer.Screen
            name="Workout Plans"
            component={WorkoutPlans}
            options={{
              drawerIcon: () => <Icon name="format-list-bulleted" size={24} color="#ff8a65" />
            }}
          />
          <Drawer.Screen
            name="Calendar"
            component={CalendarScreen}
            options={{
              drawerIcon: () => <Icon name="calendar" size={24} color="#ffca28" />
            }}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
