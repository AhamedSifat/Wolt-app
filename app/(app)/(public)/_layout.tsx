import { Stack } from 'expo-router';
const Layout = () => {
  return (
    <Stack>
      <Stack.Screen
        name='index'
        options={{
          headerShown: false,
          contentStyle: { backgroundColor: '#fff' },
        }}
      />
      <Stack.Screen
        name='other-options'
        options={{
          headerShown: false,
          presentation: 'formSheet',
          title: '',
          sheetAllowedDetents: [0.6],
          headerShadowVisible: false,
          sheetCornerRadius: 16,
        }}
      />
    </Stack>
  );
};
export default Layout;
