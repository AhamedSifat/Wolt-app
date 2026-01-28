import { useCallback } from 'react';
import { StyleSheet, Text, View, Image, Dimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { CartItem, useCartStore } from '@/hooks/use-cartstore';
import { Colors } from '@/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = -SCREEN_WIDTH * 0.3;
const DELETE_BUTTON_WIDTH = 80;

interface OrderItemProps {
  item: CartItem;
}

const OrderItem = ({ item }: OrderItemProps) => {
  const { removeItem } = useCartStore();
  const translateX = useSharedValue(0);
  const itemHeight = useSharedValue(88);
  const marginVertical = useSharedValue(0);
  const opacity = useSharedValue(1);

  const handleDelete = useCallback(() => {
    removeItem(item.dish.id);
  }, [item.dish.id, removeItem]);

  const panGesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-5, 5])
    .onUpdate((event) => {
      // Only allow swiping left (negative translation)
      if (event.translationX < 0) {
        translateX.value = event.translationX;
      }
    })
    .onEnd(() => {
      const shouldDelete = translateX.value < SWIPE_THRESHOLD;

      if (shouldDelete) {
        // Animate item sliding out completely
        translateX.value = withTiming(-SCREEN_WIDTH, { duration: 200 });
        itemHeight.value = withTiming(0, { duration: 200 });
        marginVertical.value = withTiming(0, { duration: 200 });
        opacity.value = withTiming(0, { duration: 200 }, (finished) => {
          if (finished) {
            runOnJS(handleDelete)();
          }
        });
      } else {
        // Spring back to original position
        translateX.value = withSpring(0, {
          damping: 20,
          stiffness: 300,
          mass: 0.8,
        });
      }
    });

  // Animated style for the swipeable item
  const rItemStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  // Animated style for container (height collapse animation)
  const rContainerStyle = useAnimatedStyle(() => ({
    height: itemHeight.value,
    marginVertical: marginVertical.value,
    opacity: opacity.value,
  }));

  // Animated style for delete background
  const rDeleteBackgroundStyle = useAnimatedStyle(() => {
    const backgroundOpacity = interpolate(
      translateX.value,
      [SWIPE_THRESHOLD, 0],
      [1, 0],
      Extrapolation.CLAMP,
    );

    const scale = interpolate(
      translateX.value,
      [SWIPE_THRESHOLD, 0],
      [1, 0.9],
      Extrapolation.CLAMP,
    );

    return {
      opacity: backgroundOpacity,
      transform: [{ scale }],
    };
  });

  // Animated style for delete icon/text
  const rDeleteContentStyle = useAnimatedStyle(() => {
    const translateProgress = interpolate(
      translateX.value,
      [SWIPE_THRESHOLD, 0],
      [0, DELETE_BUTTON_WIDTH],
      Extrapolation.CLAMP,
    );

    return {
      transform: [{ translateX: translateProgress }],
    };
  });

  return (
    <Animated.View style={[styles.container, rContainerStyle]}>
      {/* Delete Background */}
      <Animated.View style={[styles.deleteBackground, rDeleteBackgroundStyle]}>
        <Animated.View style={[styles.deleteContent, rDeleteContentStyle]}>
          <View style={styles.deleteIconContainer}>
            <Text style={styles.deleteText}>Delete</Text>
          </View>
        </Animated.View>
      </Animated.View>

      {/* Swipeable Item */}
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.orderItem, rItemStyle]}>
          <View style={styles.quantityControl}>
            <Text style={styles.quantityText}>{item.quantity}</Text>
          </View>
          <View style={styles.itemDetails}>
            <Text style={styles.itemName}>{item.dish.name}</Text>
            <Text style={styles.itemMeta}>
              {item.quantity} x {item.dish.price.toFixed(2)}$
            </Text>
            <Text style={styles.itemPrice}>
              {(item.dish.price * item.quantity).toFixed(2)}$
            </Text>
          </View>
          <Image source={item.dish.image!} style={styles.itemImage} />
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
};

export default OrderItem;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
  },
  deleteBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ff3b30',
    justifyContent: 'center',
    alignItems: 'flex-end',
    borderRadius: 12,
    marginHorizontal: 16,
  },
  deleteContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 24,
  },
  deleteIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  orderItem: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
  },
  itemImage: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'center',
    gap: 4,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
  },
  itemPrice: {
    fontSize: 13,
    color: Colors.secondary,
    fontWeight: '600',
  },
  itemMeta: {
    fontSize: 13,
    color: Colors.muted,
  },
});
