import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { Colors } from '@/constants/theme';

const Restaurant = () => {
  const { id } = useLocalSearchParams();
  return (
    <View style={styles.container}>
      <Text>Restaurant {id}</Text>
    </View>
  );
};

export default Restaurant;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
