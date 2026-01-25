import { Colors } from '@/constants/theme';
import type { Dish } from '@/data/restaurant_menu';
import { Link } from 'expo-router';
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

interface MenuItemProps {
  dish: Dish;
}

export const MenuItem = ({ dish }: MenuItemProps) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, {
      damping: 15,
      stiffness: 400,
    });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 400,
    });
  };

  return (
    <Link href={`/(modal)/(menu)/${dish.id}`} asChild>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Animated.View style={[menuItemStyles.container, animatedStyle]}>
          <View style={menuItemStyles.content}>
            <View style={menuItemStyles.textContainer}>
              <Text style={menuItemStyles.name}>{dish.name}</Text>
              <Text style={menuItemStyles.description} numberOfLines={2}>
                {dish.description}
              </Text>
              <View style={menuItemStyles.priceRow}>
                <Text style={menuItemStyles.price}>
                  {dish.price.toFixed(2)} €
                </Text>
                {dish.isPopular && (
                  <View style={menuItemStyles.popularBadge}>
                    <Text style={menuItemStyles.popularText}>POPULAR</Text>
                  </View>
                )}
              </View>
            </View>
            <View style={menuItemStyles.imageContainer}>
              <Image source={dish.image!} style={menuItemStyles.image} />
            </View>
          </View>
        </Animated.View>
      </TouchableOpacity>
    </Link>
  );
};

const menuItemStyles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E8E8E8',
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  textContainer: {
    flex: 1,
    marginRight: 16,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 20,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
  popularBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  popularText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.8,
  },
  imageContainer: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 16,
    backgroundColor: '#F0F0F0',
  },
});
