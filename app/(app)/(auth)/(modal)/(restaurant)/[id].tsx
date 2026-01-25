import {
  StyleSheet,
  Text,
  View,
  SectionList,
  ScrollView,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useState, useRef } from 'react';
import Animated, { useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRestaurant } from '@/hooks/useRestaurants';
import { useMenu } from '@/hooks/useMenu';
import { Dish } from '@/data/restaurant_menu';
import { MenuItem } from '@/components/MenuItem';
const { width } = Dimensions.get('window');
const AnimatedSectionList = Animated.createAnimatedComponent(SectionList<Dish>);

const Restaurant = () => {
  const { id } = useLocalSearchParams();
  const [activeCategory, setActiveCategory] = useState(0);
  const sectionListRef = useRef<SectionList>(null);
  const categoryScrollRef = useRef<ScrollView>(null);
  const scrollOffset = useSharedValue(0);
  const insets = useSafeAreaInsets();
  const categoryTabWidth = 100;

  const { data: restaurant, isLoading: restaurantLoading } = useRestaurant(
    id as string,
  );
  const { data: menu, isLoading: menuLoading } = useMenu(id as string);

  const sections =
    menu?.map((category) => ({
      title: category.category,
      subtitle: category.subtitle,
      data: category.dishes,
    })) || [];

  const isLoading = restaurantLoading || menuLoading;

  if (isLoading) {
    return (
      <View>
        <ActivityIndicator size='large' color={Colors.secondary} />
      </View>
    );
  }

  if (!restaurant) {
    return (
      <View>
        <Text>Restaurant not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.Image
        resizeMode='cover'
        source={restaurant.image!}
        style={[styles.backgroundImage]}
      />
      <AnimatedSectionList
        ref={sectionListRef}
        sections={sections}
        renderItem={({ item }) => <MenuItem dish={item} />}
      />
    </View>
  );
};

export default Restaurant;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    width,
    height: 300,
  },
});
