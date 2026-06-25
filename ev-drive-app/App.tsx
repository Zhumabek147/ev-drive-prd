import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Text } from 'react-native';
import { HomeScreen } from './src/screens/HomeScreen';
import { ChargeScreen } from './src/screens/ChargeScreen';
import { StationsScreen } from './src/screens/StationsScreen';
import { SpendingScreen } from './src/screens/SpendingScreen';
import { EcoScreen } from './src/screens/EcoScreen';
import { colors } from './src/theme/colors';

const Tab = createBottomTabNavigator();

const icon = (name: string) => ({ color }: { color: string }) =>
  <Text style={{ fontSize: 22, color }}>{name}</Text>;

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: colors.surface,
              borderTopColor: colors.border,
              borderTopWidth: 1,
              height: 72,
              paddingBottom: 12,
              paddingTop: 8,
            },
            tabBarActiveTintColor: colors.accent,
            tabBarInactiveTintColor: colors.muted,
            tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
          }}
        >
          <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Главная', tabBarIcon: icon('🏠') }} />
          <Tab.Screen name="Charge" component={ChargeScreen} options={{ title: 'Заряд', tabBarIcon: icon('⚡') }} />
          <Tab.Screen name="Stations" component={StationsScreen} options={{ title: 'Станции', tabBarIcon: icon('📍') }} />
          <Tab.Screen name="Spending" component={SpendingScreen} options={{ title: 'Расходы', tabBarIcon: icon('💰') }} />
          <Tab.Screen name="Eco" component={EcoScreen} options={{ title: 'Эко', tabBarIcon: icon('🌿') }} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
