import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#0f294a' }}>
      <Tabs.Screen name="index" options={{ title: 'Accueil' }} />
      <Tabs.Screen name="activites" options={{ title: 'Activités' }} />
      <Tabs.Screen name="infos" options={{ title: 'Infos' }} />
    </Tabs>
  );
}