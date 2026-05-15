import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { Hop as Home, History, Heart, Settings, Zap } from 'lucide-react-native';
import { NEON_COLORS } from '@/constants/theme';

const Tab = createBottomTabNavigator();

export default function TabLayout() {
  useFrameworkReady();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: NEON_COLORS.darkBg,
          borderTopColor: NEON_COLORS.primary,
          borderTopWidth: 1,
          height: 60,
        },
        tabBarActiveTintColor: NEON_COLORS.primary,
        tabBarInactiveTintColor: NEON_COLORS.gray,
      }}
    >
      <Tab.Screen
        name="index"
        component={() => null}
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="history"
        component={() => null}
        options={{
          title: 'History',
          tabBarIcon: ({ color, size }) => <History color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="favorites"
        component={() => null}
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color, size }) => <Heart color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="ai-tester"
        component={() => null}
        options={{
          title: 'AI Test',
          tabBarIcon: ({ color, size }) => <Zap color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="settings"
        component={() => null}
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => <Settings color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}
