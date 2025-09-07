import 'react-native-gesture-handler'; // ¡PRIMERA LÍNEA!
import { enableScreens } from 'react-native-screens';
enableScreens();

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';

// Importar pantallas
import HomeScreen from './screens/HomeScreen';
import AppointmentsScreen from './screens/AppointmentsScreen';
import ServicesScreen from './screens/ServicesScreen';
import PetsScreen from './screens/PetsScreen';
import EmergencyScreen from './screens/EmergencyScreen';
import ContactScreen from './screens/ContactScreen';

const Stack = createStackNavigator();

const theme = {
  colors: {
    primary: '#4CAF50',
    accent: '#FF9800',
    background: '#f8f9fa',
    surface: '#FFFFFF',
    text: '#333333',
  }
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#4CAF50',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
              fontSize: 20,
            },
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'VetCare 🐾' }} 
          />
          <Stack.Screen name="Citas" component={AppointmentsScreen} />
          <Stack.Screen name="Servicios" component={ServicesScreen} />
          <Stack.Screen name="MisMascotas" component={PetsScreen} />
          <Stack.Screen name="Emergencia" component={EmergencyScreen} />
          <Stack.Screen name="Contacto" component={ContactScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}