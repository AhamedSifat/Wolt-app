import ViewOrderButton from '@/components/buttons/ViewOrderButton';
import { MenuItem } from '@/components/MenuItem';
import RestaurantDetailsHeader from '@/components/RestaurantDetailsHeader';
import { Colors } from '@/constants/theme';
import { Dish } from '@/data/restaurant_menu';
import { useMenu } from '@/hooks/useMenu';
import { useRestaurant } from '@/hooks/useRestaurants';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Platform,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewToken,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

const { width } = Dimensions.get('window');
const AnimatedSectionList = Animated.createAnimatedComponent(SectionList<Dish>);
const IMAGE_HEIGHT = 320;
const CATEGORY_TAB_WIDTH = 120;
const STICKY_TAB_THRESHOLD = 400;

const Restaurant = () => {
  const { id } = useLocalSearchParams();
  const [activeCategory, setActiveCategory] = useState(0);
  const sectionListRef = useRef<SectionList>(null);
  const categoryScrollRef = useRef<ScrollView>(null);
  const scrollOffset = useSharedValue(0);
  const insets = useSafeAreaInsets();
  const isUserScrolling = useRef(false);

  const { data: restaurant, isLoading: restaurantLoading } = useRestaurant(
    id as string,
  );
  const { data: menu, isLoading: menuLoading } = useMenu(id as string);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const sections =
    menu?.map((category) => ({
      title: category.category,
      subtitle: category.subtitle,
      data: category.dishes,
    })) || [];

  const isLoading = restaurantLoading || menuLoading;

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollOffset.value = event.contentOffset.y;
    },
  });

  const parallaxStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollOffset.value,
      [-150, 0],
      [2, 1],
      Extrapolation.CLAMP,
    );

    const translateY = interpolate(
      scrollOffset.value,
      [0, 300],
      [0, -100],
      Extrapolation.CLAMP,
    );

    const opacity = interpolate(
      scrollOffset.value,
      [0, 200],
      [1, 0.4],
      Extrapolation.CLAMP,
    );

    return {
      transform: [{ scale }, { translateY }],
      opacity,
    };
  });

  const overlayStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, 100],
      [0, 0.85],
      Extrapolation.CLAMP,
    );

    return {
      opacity,
    };
  });

  const stickyTabsStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [STICKY_TAB_THRESHOLD - 50, STICKY_TAB_THRESHOLD],
      [0, 1],
      Extrapolation.CLAMP,
    );

    const translateY = interpolate(
      scrollOffset.value,
      [STICKY_TAB_THRESHOLD - 50, STICKY_TAB_THRESHOLD],
      [-20, 0],
      Extrapolation.CLAMP,
    );

    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  const scrollCategoryTabIntoView = useCallback((index: number) => {
    if (!categoryScrollRef.current) return;

    const scrollPosition =
      index * CATEGORY_TAB_WIDTH - width / 2 + CATEGORY_TAB_WIDTH / 2;

    categoryScrollRef.current.scrollTo({
      x: Math.max(0, scrollPosition),
      animated: true,
    });
  }, []);

  const handleCategoryPress = useCallback(
    (index: number) => {
      isUserScrolling.current = true;
      setActiveCategory(index);
      scrollCategoryTabIntoView(index);

      sectionListRef.current?.scrollToLocation({
        animated: true,
        itemIndex: 0,
        sectionIndex: index,
        viewOffset: insets.top + 120,
      });

      setTimeout(() => {
        isUserScrolling.current = false;
      }, 1000);
    },
    [insets.top, scrollCategoryTabIntoView],
  );

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (isUserScrolling.current || viewableItems.length === 0) return;

      const firstVisibleSection = viewableItems.find(
        (item) => item.section && item.isViewable,
      );

      if (firstVisibleSection?.section) {
        const sectionIndex = sections.findIndex(
          (section) => section.title === firstVisibleSection.section.title,
        );

        if (sectionIndex !== -1 && sectionIndex !== activeCategory) {
          setActiveCategory(sectionIndex);
          scrollCategoryTabIntoView(sectionIndex);
        }
      }
    },
    [activeCategory, sections, scrollCategoryTabIntoView],
  );

  const viewabilityConfig = useRef({
    viewAreaCoveragePercentThreshold: 30,
    minimumViewTime: 100,
  }).current;

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size='large' color={Colors.secondary} />
      </View>
    );
  }

  if (!restaurant) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Restaurant not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.Image
        resizeMode='cover'
        source={restaurant.image!}
        style={[styles.backgroundImage, parallaxStyle]}
      />
      <Animated.View style={[styles.whiteOverlay, overlayStyle]} />

      <View style={{ zIndex: 10 }}>
        <RestaurantDetailsHeader scrollOffset={scrollOffset} />
      </View>

      <Animated.View
        style={[
          styles.stickyTabsOverlay,
          { top: insets.top + 60 },
          stickyTabsStyle,
        ]}
      >
        <View style={styles.categoryTabsContainer}>
          <ScrollView
            horizontal
            ref={categoryScrollRef}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryTabs}
            decelerationRate='fast'
          >
            {menu?.map((category, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.categoryTab,
                  activeCategory === index && styles.categoryTabActive,
                ]}
                onPress={() => handleCategoryPress(index)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.categoryTabText,
                    activeCategory === index && styles.categoryTabTextActive,
                  ]}
                >
                  {category.category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Animated.View>

      <AnimatedSectionList
        ref={sectionListRef}
        sections={sections}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.subtitle && (
              <Text style={styles.sectionSubtitle}>{section.subtitle}</Text>
            )}
          </View>
        )}
        renderItem={({ item }) => <MenuItem dish={item} />}
        ListHeaderComponent={
          <>
            <View style={styles.imageSpacer} />

            <View style={styles.whiteContentContainer}>
              <Svg
                height={40}
                width={width}
                viewBox={`0 0 ${width} 40`}
                style={styles.curvedTop}
              >
                <Path
                  d={`M 0,40 Q ${width / 2},0 ${width},40 L ${width},40 L 0,40 Z`}
                  fill='#fff'
                />
              </Svg>

              <View style={styles.logoContainer}>
                <View style={styles.logoShadow}>
                  <Image source={restaurant.image!} style={styles.logo} />
                </View>
              </View>

              <View style={styles.restaurantInfo}>
                <Text style={styles.restaurantName}>{restaurant.name}</Text>

                <View style={styles.infoRow}>
                  <View style={styles.ratingContainer}>
                    <Ionicons name='star' size={16} color='#FFB800' />
                    <Text style={styles.ratingText}>{restaurant.rating}</Text>
                  </View>
                  <Text style={styles.infoDot}>•</Text>
                  <Text style={styles.infoText}>Open until 21:30</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoText}>
                    Min. order {restaurant.minOrder.toFixed(2)} €
                  </Text>
                  <Text style={styles.infoDot}>•</Text>
                  <View style={styles.deliveryFeeContainer}>
                    <Ionicons name='bicycle-outline' size={16} color='#666' />
                    <Text style={styles.infoText}>
                      {restaurant.deliveryFee.toFixed(2)} €
                    </Text>
                  </View>
                  <TouchableOpacity>
                    <Text style={styles.moreLink}>More</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.deliveryInfo}>
                <TouchableOpacity
                  style={styles.deliveryButton}
                  activeOpacity={0.7}
                >
                  <Ionicons name='bicycle' size={18} color={Colors.secondary} />
                  <Text style={styles.deliveryText}>
                    Delivery {restaurant.deliveryTime}
                  </Text>
                  <Ionicons
                    name='chevron-down'
                    size={16}
                    color={Colors.secondary}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.iconButtonSmall}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name='people-outline'
                    size={22}
                    color={Colors.secondary}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.iconButtonSmall}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name='share-social-outline'
                    size={22}
                    color={Colors.secondary}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </>
        }
      />

      <ViewOrderButton restaurant={restaurant} />
    </View>
  );
};

export default Restaurant;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    width,
    height: IMAGE_HEIGHT,
  },
  whiteOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    width,
    height: IMAGE_HEIGHT,
    backgroundColor: '#fff',
  },
  sectionHeader: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  imageSpacer: {
    height: IMAGE_HEIGHT - 80,
  },
  whiteContentContainer: {
    backgroundColor: '#fff',
    marginTop: -40,
    paddingTop: 40,
    overflow: 'visible',
  },
  curvedTop: {
    position: 'absolute',
    top: -39,
    left: 0,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: -70,
    marginBottom: 20,
  },
  logoShadow: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  logo: {
    width: 90,
    height: 90,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 4,
    borderColor: '#fff',
  },
  restaurantInfo: {
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  restaurantName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    color: '#000',
    fontWeight: '600',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
  },
  deliveryFeeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoDot: {
    fontSize: 14,
    color: '#BDBDBD',
  },
  moreLink: {
    fontSize: 14,
    color: Colors.secondary,
    fontWeight: '600',
    marginLeft: 4,
  },
  deliveryInfo: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 10,
  },
  deliveryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F5FA',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    gap: 8,
  },
  deliveryText: {
    fontSize: 15,
    color: Colors.secondary,
    fontWeight: '600',
  },
  iconButtonSmall: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#E8F5FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stickyTabsOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: '#fff',
  },
  categoryTabsContainer: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  categoryTabs: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 24,
  },
  categoryTab: {
    paddingVertical: 8,
    paddingHorizontal: 4,
    minWidth: CATEGORY_TAB_WIDTH,
    alignItems: 'center',
  },
  categoryTabActive: {
    borderBottomWidth: 3,
    borderBottomColor: Colors.secondary,
  },
  categoryTabText: {
    fontSize: 15,
    color: '#999',
    fontWeight: '500',
  },
  categoryTabTextActive: {
    color: Colors.secondary,
    fontWeight: '700',
  },
});
