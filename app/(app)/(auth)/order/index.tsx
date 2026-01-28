import CheckoutButton from '@/components/buttons/CheckoutButton';
import OrderItem from '@/components/OrderItem';
import { RecommendedDish } from '@/components/RecommendedDish';

import { Colors } from '@/constants/theme';
import { useCartStore } from '@/hooks/use-cartstore';
import { usePopularDishes } from '@/hooks/useMenu';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const CHECKOUT_BAR_HEIGHT = 80;

const Page = () => {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const { items, selectedRestaurant } = useCartStore();

  const { data: recommendedDishes } = usePopularDishes('rest_001');

  // Animated values for checkout bar
  const checkoutTranslateY = useSharedValue(0);
  const checkoutOpacity = useSharedValue(1);
  const emptyStateOpacity = useSharedValue(0);
  const emptyStateScale = useSharedValue(0.9);

  // Handle items count changes with animation
  useEffect(() => {
    if (items.length === 0) {
      // Animate checkout bar out
      checkoutTranslateY.value = withSpring(CHECKOUT_BAR_HEIGHT + 20, {
        damping: 15,
        stiffness: 200,
      });
      checkoutOpacity.value = withTiming(0, { duration: 200 });

      // Animate empty state in
      emptyStateOpacity.value = withTiming(1, { duration: 300 });
      emptyStateScale.value = withSpring(1, {
        damping: 12,
        stiffness: 200,
      });
    } else {
      // Animate checkout bar in
      checkoutTranslateY.value = withSpring(0, {
        damping: 15,
        stiffness: 200,
      });
      checkoutOpacity.value = withTiming(1, { duration: 200 });

      // Animate empty state out
      emptyStateOpacity.value = withTiming(0, { duration: 200 });
      emptyStateScale.value = withSpring(0.9, {
        damping: 12,
        stiffness: 200,
      });
    }
  }, [items.length]);

  // Animated styles
  const checkoutBarStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: checkoutTranslateY.value }],
    opacity: checkoutOpacity.value,
  }));

  const emptyStateStyle = useAnimatedStyle(() => ({
    opacity: emptyStateOpacity.value,
    transform: [{ scale: emptyStateScale.value }],
  }));

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: top }]}>
        <View style={styles.restaurantInfo}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.dismiss()}
          >
            <Ionicons name='chevron-down' size={24} />
          </TouchableOpacity>
          <View style={styles.restaurantTextContainer}>
            <Text style={styles.restaurantName} numberOfLines={1}>
              {selectedRestaurant?.name}
            </Text>
            <Text style={styles.orderSubtitle}>Your Order</Text>
          </View>
        </View>
      </View>

      {/* Order items */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={[
          styles.scrollContent,
          items.length === 0 && styles.emptyScrollContent,
        ]}
      >
        {items.length > 0 ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectiontitle}>Order items</Text>
              <TouchableOpacity onPress={() => router.dismiss()}>
                <Text style={styles.addMoreLink}>+ Add more</Text>
              </TouchableOpacity>
            </View>
            {items.map((item) => (
              <OrderItem key={item.dish.id} item={item} />
            ))}
          </View>
        ) : (
          <Animated.View style={[styles.emptyState, emptyStateStyle]}>
            <View style={styles.emptyIconContainer}>
              <Ionicons name='cart-outline' size={64} color={Colors.muted} />
            </View>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptySubtitle}>
              Add some delicious items to get started
            </Text>
            <TouchableOpacity
              style={styles.browseButton}
              onPress={() => router.dismiss()}
            >
              <Text style={styles.browseButtonText}>Browse Menu</Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* Recommended dishes */}
        {recommendedDishes &&
          recommendedDishes.length > 0 &&
          items.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectiontitle}>Recommended for your</Text>
              </View>
              <View style={styles.recommendedGrid}>
                {recommendedDishes.map((dish) => (
                  <RecommendedDish key={dish.id} dish={dish} />
                ))}
              </View>
            </View>
          )}
      </ScrollView>

      {/* Checkout button with smooth animation */}
      <Animated.View style={[styles.checkoutBar, checkoutBarStyle]}>
        {items.length > 0 && <CheckoutButton />}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    zIndex: 1,
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  restaurantTextContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 48,
  },
  restaurantName: {
    fontSize: 15,
    fontWeight: 700,
    marginBottom: 2,
  },
  orderSubtitle: {
    fontSize: 13,
    color: Colors.muted,
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 16,
    backgroundColor: '#fff',
  },
  emptyScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  section: {
    paddingTop: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  sectiontitle: {
    fontSize: 20,
    fontWeight: 700,
  },
  addMoreLink: {
    fontSize: 16,
    fontWeight: 600,
    color: Colors.secondary,
  },
  recommendedGrid: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingHorizontal: 16,
  },
  checkoutBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  // Empty state styles
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 40,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: '#333',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: Colors.muted,
    textAlign: 'center',
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  browseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 600,
  },
});
export default Page;
