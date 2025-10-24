import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button, Platform } from 'react-native';
import { useAuth } from '../hooks/useAuth';

import LoadingScreen from '../screens/LoadingScreen';
import LoginScreen from '../screens/LoginScreen';
import MainTabNavigator from './MainTabNavigator'; // Le 5 schede

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { token, isLoading, signOut } = useAuth();

  // 1. Mostra il caricamento mentre controlliamo il token
  if (isLoading) {
    return <LoadingScreen />;
  }

  // 2. Logica di navigazione principale
  return (
    <Stack.Navigator>
      {token == null ? (
        // Non c'è token: mostra solo la schermata di Login
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: 'Accesso' }}
        />
      ) : (
        // C'è un token: mostra l'app principale (le schede)
        <Stack.Screen
          name="MainApp"
          component={MainTabNavigator}
          options={{
            title: 'KOR-35 App', // Titolo in alto
            headerRight: () => (
              // Pulsante Logout
              <Button
                onPress={signOut}
                title="Logout"
                color={Platform.OS === 'ios' ? '#fff' : '#c00'} // Colore diverso per iOS/Android
              />
            ),
            headerStyle: {
              backgroundColor: Platform.OS === 'ios' ? '#c00' : '#c00', // Sfondo rosso per l'header
            },
            headerTintColor: '#fff', // Testo "KOR-35 App" e freccia "back" bianchi
          }}
        />
      )}
    </Stack.Navigator>
  );
}