import { Colors } from '@/constants/theme';
import { Stack } from '@/components/Stack';
import Transition from 'react-native-screen-transitions';

const Layout = () => {
  return (
    <Stack>
      <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
      <Stack.Screen
        name='(modal)/(restaurant)/[id]'
        options={{
          ...Transition.Presets.DraggableCard(),
        }}
      />
      <Stack.Screen
        name='(modal)/location'
        options={{
          presentation: 'formSheet',
          headerShown: true,
          sheetAllowedDetents: [0.7],
          title: '',
          headerShadowVisible: false,
          sheetCornerRadius: 16,
          sheetGrabberVisible: true,
        }}
      />

      <Stack.Screen
        name='(modal)/filter'
        options={{
          presentation: 'formSheet',
          sheetAllowedDetents: [0.8],
          title: '',
          headerShadowVisible: false,
          sheetCornerRadius: 16,
          sheetGrabberVisible: true,
          contentStyle: {
            backgroundColor: Colors.background,
          },
        }}
      />

      <Stack.Screen
        name='(modal)/(menu)/[id]'
        options={{
          presentation: 'formSheet',
          sheetAllowedDetents: [1],
          title: '',
          headerShadowVisible: false,
          sheetCornerRadius: 16,
          sheetGrabberVisible: true,
          sheetExpandsWhenScrolledToEdge: true,
          headerShown: false,
          contentStyle: {
            backgroundColor: '#fff',
          },
        }}
      />

      <Stack.Screen
        name='order'
        options={{
          enableTransitions: true,
          ...Transition.Presets.SharedXImage,
        }}
      />
    </Stack>
  );
};

export default Layout;
