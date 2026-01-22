import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedRef,
  useSharedValue,
  useFrameCallback,
  scrollTo,
} from 'react-native-reanimated';

const iconDataSets = {
  set1: [
    { emoji: '🍕', color: '#FFE5CC' },
    { emoji: '🍔', color: '#F4D03F' },
    { emoji: '🍟', color: '#F8D7DA' },
    { emoji: '🌮', color: '#D5EDDA' },
    { emoji: '🍗', color: '#FADBD8' },
  ],
  set2: [
    { emoji: '🎮', color: '#D1ECF1' },
    { emoji: '🎧', color: '#E2E3E5' },
    { emoji: '☕', color: '#F4D03F' },
    { emoji: '🍿', color: '#FFE5CC' },
    { emoji: '🥤', color: '#F8D7DA' },
  ],
  set3: [
    { emoji: '🍰', color: '#FADBD8' },
    { emoji: '🍦', color: '#D1ECF1' },
    { emoji: '🍪', color: '#FFE5CC' },
    { emoji: '🎲', color: '#D5EDDA' },
    { emoji: '🕹️', color: '#E2E3E5' },
  ],
};

const ITEM_HEIGHT = 160;
const GAP = 10;
const ITEM_WITH_GAP = ITEM_HEIGHT + GAP;
const SCROLL_SPEED = 20; // pixels per second

interface SmoothInfiniteScrollProps {
  scrollDirection?: 'up' | 'down';
  iconSet?: 'set1' | 'set2' | 'set3';
}

export default function SmoothInfiniteScroll({
  scrollDirection = 'down',
  iconSet = 'set1',
}: SmoothInfiniteScrollProps) {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollY = useSharedValue(0);
  const iconData = iconDataSets[iconSet];

  // Triple the items for seamless infinite scroll
  const items = [...iconData, ...iconData, ...iconData];
  const singleSetHeight = iconData.length * ITEM_WITH_GAP;

  useFrameCallback((frameInfo) => {
    const { timeSincePreviousFrame } = frameInfo;

    if (timeSincePreviousFrame) {
      const deltaTime = timeSincePreviousFrame / 1000; // convert to seconds
      const scrollDelta = SCROLL_SPEED * deltaTime;

      if (scrollDirection === 'down') {
        scrollY.value += scrollDelta;

        // Reset when we've scrolled one full set
        if (scrollY.value >= singleSetHeight) {
          scrollY.value = scrollY.value - singleSetHeight;
        }
      } else {
        scrollY.value -= scrollDelta;

        // Reset when we've scrolled back one full set
        if (scrollY.value <= 0) {
          scrollY.value = scrollY.value + singleSetHeight;
        }
      }

      // Smooth scroll update
      scrollTo(scrollRef, 0, scrollY.value, false);
    }
  });

  // Initialize scroll position
  useEffect(() => {
    if (scrollDirection === 'up') {
      scrollY.value = singleSetHeight;
      scrollTo(scrollRef, 0, singleSetHeight, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollDirection, iconSet]);

  return (
    <Animated.ScrollView
      ref={scrollRef}
      scrollEnabled={false}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {items.map((item, index) => (
        <View
          key={index}
          style={[styles.iconContainer, { backgroundColor: item.color }]}
        >
          <Text style={styles.iconText}>{item.emoji}</Text>
        </View>
      ))}
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: GAP,
    paddingVertical: 20,
  },
  iconContainer: {
    width: ITEM_HEIGHT,
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    marginHorizontal: 5,
    boxShadow: '0px -2px 10px rgba(0, 0, 0, 0.1)',
  },
  iconText: {
    fontSize: 40,
  },
});
