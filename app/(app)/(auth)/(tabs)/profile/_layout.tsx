import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ contentStyle: { backgroundColor: '#fff' } }}>
      <Stack.Screen
        name='index'
        options={{
          title: 'Profile',
          headerTitleStyle: {
            fontSize: 24, // make it bigger
            fontWeight: 'bold', // optional
          },
          headerTransparent: true,
        }}
      />
    </Stack>
  );
}
