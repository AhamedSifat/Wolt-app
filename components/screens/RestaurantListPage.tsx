import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { CategoryList } from '../CategoryList';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Fonts } from '@/constants/theme';
import RestaurantList from '../RestaurantList';
import { LinearGradient } from 'expo-linear-gradient';
import RestaurantHeader from '../RestaurantHeader';

export default function RestaurantListPage() {
  const inserts = useSafeAreaInsets();
  const scrollOffset = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollOffset.value = event.contentOffset.y;
    },
  });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FFF5F0', '#FFFFFF']}
        style={StyleSheet.absoluteFill}
      />
      <RestaurantHeader title='Restaurants' scrollOffset={scrollOffset} />
      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: inserts.top + 60,
          paddingBottom: 32,
        }}
      >
        <View style={styles.header}>
          <Text style={styles.pageTitle}>Restaurants</Text>
          <Text style={styles.subtitle}>Discover amazing food near you</Text>
        </View>
        <CategoryList />
        <View style={styles.restaurantHeader}>
          <Text style={styles.allRestaurantsTitle}>All restaurants</Text>
          <Text style={styles.restaurantCount}>Nearby</Text>
        </View>
        <RestaurantList />
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  pageTitle: {
    fontFamily: Fonts.brandBlack,
    fontSize: 32,
    marginBottom: 4,
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    fontFamily: Fonts.brand,
  },
  restaurantHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  allRestaurantsTitle: {
    fontFamily: Fonts.brandBold,
    fontSize: 22,
    color: '#1a1a1a',
  },
  restaurantCount: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
});
