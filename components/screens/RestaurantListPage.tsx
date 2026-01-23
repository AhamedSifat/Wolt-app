import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { CategoryList } from '../CategoryList';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Fonts } from '@/constants/theme';
import RestaurantList from '../RestaurantList';

export default function RestaurantListPage() {
  const inserts = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: inserts.top + 60 }}
      >
        <Text style={styles.pageTitle}>Restaurant</Text>
        <CategoryList />
        <Text style={styles.allRestaurantsTitle}> All restaurants</Text>
        <RestaurantList />
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pageTitle: {
    fontFamily: Fonts.brandBlack,
    fontSize: 24,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  allRestaurantsTitle: {
    fontFamily: Fonts.brandBold,
    fontSize: 20,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
});
