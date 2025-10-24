import { Ionicons } from '@expo/vector-icons'; // Per le icone
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Importiamo le nostre schermate
import HomeScreen from '../screens/HomeScreen';
import InfoScreen from '../screens/InfoScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';
import QRCodeScreen from '../screens/QRCodeScreen';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Nascondiamo l'header di ogni scheda,
        // perché usiamo quello principale definito in AppNavigator.js
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'QR-Code') {
            iconName = focused ? 'qr-code' : 'qr-code-outline';
          } else if (route.name === 'Info') {
            iconName = focused ? 'information-circle' : 'information-circle-outline';
          } else {
            // Placeholder per le schede 3 e 4
            iconName = focused ? 'ellipse' : 'ellipse-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#c00', // Colore icona attiva
        tabBarInactiveTintColor: 'gray', // Colore icona inattiva
      })}
    >
      {/* Le 5 schede */}
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="QR-Code" component={QRCodeScreen} />
      <Tab.Screen name="Scheda 3" component={PlaceholderScreen} />
      <Tab.Screen name="Scheda 4" component={PlaceholderScreen} />
      <Tab.Screen name="Info" component={InfoScreen} />
    </Tab.Navigator>
  );
}