import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// Une icône par chemin : importer depuis la racine embarquerait tout Lucide (~1 700 icônes).
import Calendar from 'lucide-react-native/icons/calendar';
import Car from 'lucide-react-native/icons/car';
import MessageSquare from 'lucide-react-native/icons/message-square';
import User from 'lucide-react-native/icons/user';
import Warehouse from 'lucide-react-native/icons/warehouse';
import GaragesStack from './GaragesStack';
import VehiclesStack from './VehiclesStack';
import MyInterventionsScreen from '../screens/interventions/MyInterventionsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import AssistantStack from './AssistantStack';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

// Icônes Lucide (identité visuelle : trait 2 px, une couleur, pas d'emoji).
const ICONS = {
  Garages: Warehouse,
  Assistant: MessageSquare,
  Vehicules: Car,
  'Mes RDV': Calendar,
  Profil: User,
};

function TabIcon({ route, color, size }) {
  const Icon = ICONS[route.name];
  return <Icon color={color} size={size} strokeWidth={2} />;
}

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarIcon: ({ color, size }) => <TabIcon route={route} color={color} size={size} />,
      })}
    >
      <Tab.Screen name="Garages" component={GaragesStack} />
      <Tab.Screen
        name="Assistant"
        component={AssistantStack}
      />
      <Tab.Screen name="Vehicules" component={VehiclesStack} options={{ title: 'Véhicules' }} />
      <Tab.Screen
        name="Mes RDV"
        component={MyInterventionsScreen}
        options={{ headerShown: true, headerTintColor: colors.primary }}
      />
      <Tab.Screen
        name="Profil"
        component={ProfileScreen}
        options={{ headerShown: true, headerTintColor: colors.primary }}
      />
    </Tab.Navigator>
  );
}
