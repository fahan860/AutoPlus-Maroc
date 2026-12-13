import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// Une icône par chemin : importer depuis la racine embarquerait tout Lucide (~1 700 icônes).
import Car from 'lucide-react-native/icons/car';
import LayoutDashboard from 'lucide-react-native/icons/layout-dashboard';
import Settings from 'lucide-react-native/icons/settings';
import Star from 'lucide-react-native/icons/star';
import GarageDashboardScreen from '../screens/garage/GarageDashboardScreen';
import GarageVehiclesScreen from '../screens/garage/GarageVehiclesScreen';
import GarageReviewsScreen from '../screens/garage/GarageReviewsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

// Icônes Lucide (identité visuelle : trait 2 px, une couleur, pas d'emoji).
const ICONS = {
  'Tableau de bord': LayoutDashboard,
  Vehicules: Car,
  Avis: Star,
  Profil: Settings,
};

function TabIcon({ route, color, size }) {
  const Icon = ICONS[route.name];
  return <Icon color={color} size={size} strokeWidth={2} />;
}

// Navigation du compte "mecanicien" : cf. wireframe "5. Dashboard Garagiste"
// (Tableau de bord, Demandes de RDV, Vehicules, Avis clients, Parametres).
export default function GarageTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarIcon: ({ color, size }) => <TabIcon route={route} color={color} size={size} />,
        headerShown: true,
        headerTintColor: colors.primary,
      })}
    >
      <Tab.Screen name="Tableau de bord" component={GarageDashboardScreen} />
      <Tab.Screen name="Vehicules" component={GarageVehiclesScreen} options={{ title: 'Véhicules' }} />
      <Tab.Screen name="Avis" component={GarageReviewsScreen} options={{ title: 'Avis clients' }} />
      <Tab.Screen name="Profil" component={ProfileScreen} options={{ title: 'Paramètres' }} />
    </Tab.Navigator>
  );
}
