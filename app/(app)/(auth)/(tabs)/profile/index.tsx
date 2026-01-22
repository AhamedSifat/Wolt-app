// ProfilePage.tsx
import { ScrollView, StyleSheet, Text } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProfilePage() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior='automatic'
      style={styles.container}
      contentContainerStyle={{
        paddingTop: insets.top + 60,
      }}
    >
      <Text>Profile</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
