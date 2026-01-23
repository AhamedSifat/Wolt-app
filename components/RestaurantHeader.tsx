import { Colors } from '@/constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface RestaurantHeaderProps {
  title: string;
  scrollOffset: SharedValue<number>;
}

const SCROLL_THRESHOLD = 100;

export default function RestaurantHeader({
  title,
  scrollOffset,
}: RestaurantHeaderProps) {
  const insets = useSafeAreaInsets();

  // Animated styles for header1 (initial state)
  const header1AnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD],
      [1, 0],
      Extrapolation.CLAMP,
    );

    const translateY = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD],
      [0, -20],
      Extrapolation.CLAMP,
    );

    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  // Animated styles for header2 (scrolled state)
  const header2AnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD],
      [0, 1],
      Extrapolation.CLAMP,
    );

    const translateY = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD],
      [20, 0],
      Extrapolation.CLAMP,
    );

    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  // Animated background with shadow
  const headerContainerStyle = useAnimatedStyle(() => {
    const shadowOpacity = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD],
      [0, 0.1],
      Extrapolation.CLAMP,
    );

    return {
      shadowOpacity,
    };
  });

  return (
    <Animated.View
      style={[
        styles.headerContainer,
        { paddingTop: insets.top },
        headerContainerStyle,
      ]}
    >
      {/* Header 1 - Initial state */}
      <Animated.View style={[styles.header1, header1AnimatedStyle]}>
        <TouchableOpacity style={styles.locationButton}>
          <View style={styles.locationButtonIcon}>
            <Ionicons name='business-outline' size={16} />
          </View>
          <Text style={styles.locationText}>Münster</Text>
          <Ionicons name='chevron-down' size={16} />
        </TouchableOpacity>

        <View style={styles.rightIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name='filter' size={20} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name='map-outline' size={20} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Header 2 - Scrolled state */}
      <Animated.View style={[styles.header2, header2AnimatedStyle]}>
        <View style={styles.centerContent}>
          <Text style={styles.titleSmall}>{title}</Text>
          <TouchableOpacity style={styles.locationSmall}>
            <Text style={styles.locationSmallText}>Münster</Text>
            <Ionicons name='chevron-down' size={14} />
          </TouchableOpacity>
        </View>
        <View style={styles.rightIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name='filter' size={20} />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: '#FFF5F0',
  },
  header1: {
    paddingTop: 8,
    paddingBottom: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  header2: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    gap: 6,
  },
  locationButtonIcon: {
    borderRadius: 20,
    backgroundColor: Colors.light,
    padding: 10,
  },
  rightIcons: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    backgroundColor: Colors.light,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    paddingLeft: 40,
  },
  titleSmall: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  locationSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  locationSmallText: {
    fontSize: 12,
    color: Colors.muted,
  },
});
