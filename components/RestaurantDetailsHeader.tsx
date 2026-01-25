// ==========================================
// RestaurantDetailsHeader.tsx
// ==========================================
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Modal,
  Pressable,
  Text,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';

interface RestaurantHeaderProps {
  scrollOffset: SharedValue<number>;
}

const SCROLL_THRESHOLD_START = 40;
const SCROLL_THRESHOLD_END = 100;

const RestaurantDetailsHeader = ({ scrollOffset }: RestaurantHeaderProps) => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);

  const headerStyle = useAnimatedStyle(() => {
    const backgroundOpacity = interpolate(
      scrollOffset.value,
      [SCROLL_THRESHOLD_START, SCROLL_THRESHOLD_END],
      [0, 0.98],
      Extrapolation.CLAMP,
    );

    const shadowOpacity = interpolate(
      scrollOffset.value,
      [SCROLL_THRESHOLD_START, SCROLL_THRESHOLD_END],
      [0, 0.08],
      Extrapolation.CLAMP,
    );

    return {
      backgroundColor: `rgba(255,255,255, ${backgroundOpacity})`,
      ...(Platform.OS === 'ios' && {
        shadowOpacity,
      }),
      ...(Platform.OS === 'android' && {
        elevation: shadowOpacity * 12,
      }),
    };
  });

  const searchBarStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD_START],
      [0.98, 1],
      Extrapolation.CLAMP,
    );

    const backgroundOpacity = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD_START],
      [0.85, 0.95],
      Extrapolation.CLAMP,
    );

    return {
      transform: [{ scale }],
      backgroundColor: `rgba(242, 242, 247, ${backgroundOpacity})`,
    };
  });

  const buttonStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD_END * 0.7],
      [1, 0],
      Extrapolation.CLAMP,
    );

    const scale = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD_END * 0.7],
      [1, 0.85],
      Extrapolation.CLAMP,
    );

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  const buttonStyle2 = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [SCROLL_THRESHOLD_START * 0.5, SCROLL_THRESHOLD_END],
      [0, 1],
      Extrapolation.CLAMP,
    );

    const scale = interpolate(
      scrollOffset.value,
      [SCROLL_THRESHOLD_START * 0.5, SCROLL_THRESHOLD_END],
      [0.85, 1],
      Extrapolation.CLAMP,
    );

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  return (
    <>
      <Animated.View
        style={[
          styles.headerContainer,
          headerStyle,
          { paddingTop: insets.top },
        ]}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Ionicons name='chevron-back' size={26} color='#000' />
          </TouchableOpacity>

          <Animated.View style={[styles.searchBar, searchBarStyle]}>
            <Ionicons name='search' size={20} color='#8E8E93' />
            <TextInput
              style={styles.searchInput}
              placeholder='Search menu'
              placeholderTextColor='#8E8E93'
            />
          </Animated.View>

          <View style={{ width: 40, height: 40 }} />

          <Animated.View style={[styles.iconButton, buttonStyle]}>
            <TouchableOpacity
              onPress={() => console.log('Heart pressed')}
              activeOpacity={0.7}
            >
              <Ionicons name='heart-outline' size={24} color='#000' />
            </TouchableOpacity>
          </Animated.View>

          <Animated.View style={[styles.iconButton, buttonStyle2]}>
            <TouchableOpacity
              onPress={() => setMenuVisible(true)}
              activeOpacity={0.7}
            >
              <Ionicons name='ellipsis-horizontal' size={24} color='#000' />
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Animated.View>

      <Modal
        visible={menuVisible}
        transparent
        animationType='fade'
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setMenuVisible(false)}
        >
          <Pressable
            style={styles.menuContainer}
            onPress={(e) => e.stopPropagation()}
          >
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => setMenuVisible(false)}
              activeOpacity={0.6}
            >
              <View style={styles.menuIconContainer}>
                <Ionicons
                  name='information-circle-outline'
                  size={22}
                  color={Colors.secondary}
                />
              </View>
              <Text style={styles.menuItemText}>More info</Text>
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => setMenuVisible(false)}
              activeOpacity={0.6}
            >
              <View style={styles.menuIconContainer}>
                <Ionicons name='heart-outline' size={22} color='#FF3B30' />
              </View>
              <Text style={styles.menuItemText}>Add to favorites</Text>
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => setMenuVisible(false)}
              activeOpacity={0.6}
            >
              <View style={styles.menuIconContainer}>
                <Ionicons
                  name='share-outline'
                  size={22}
                  color={Colors.secondary}
                />
              </View>
              <Text style={styles.menuItemText}>Share venue</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  searchBar: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 40,
    borderRadius: 12,
    gap: 8,
  },
  searchInput: {
    fontSize: 16,
    flex: 1,
    padding: 0,
    margin: 0,
    includeFontPadding: false,
    color: '#000',
  },
  iconButton: {
    position: 'absolute',
    top: 10,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 64,
    paddingRight: 16,
  },
  menuContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    minWidth: 220,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
    backgroundColor: '#fff',
  },
  menuIconContainer: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuItemText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  menuDivider: {
    height: 0.5,
    backgroundColor: '#E5E5EA',
    marginHorizontal: 16,
  },
});

export default RestaurantDetailsHeader;
