import { Colors } from '@/constants/theme';
import { useRestaurants } from '@/hooks/useRestaurants';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';

const RestaurantList = () => {
  const { data: restaurants, isLoading, error } = useRestaurants();

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size={'large'} color={Colors.secondary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name='alert-circle-outline' size={48} color={Colors.muted} />
        <Text style={styles.errorTitle}>Failed to load restaurants</Text>
        <Text style={styles.errorMessage}>
          {error instanceof Error ? error.message : 'Please try again later'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.listContainer}>
      {restaurants?.map((item, index) => (
        <View key={item.id}>
          <Link href={`/(modal)/(restaurant)/${item.id}`} asChild>
            <TouchableOpacity activeOpacity={0.7}>
              <View style={styles.card}>
                <View style={styles.imageContainer}>
                  <Image source={item.image!} style={styles.image} />
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.3)']}
                    style={styles.imageGradient}
                  />
                  <View style={styles.badge}>
                    <Ionicons name='star' size={12} color='#FFD700' />
                    <Text style={styles.badgeText}>4.{index + 5}</Text>
                  </View>
                </View>
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.description} numberOfLines={2}>
                    {item.description}
                  </Text>
                  <View style={styles.metadata}>
                    <View style={styles.metadataItem}>
                      <Ionicons
                        name='bicycle'
                        size={16}
                        color={Colors.secondary}
                      />
                      <Text style={styles.metadataText}>
                        €{item.deliveryFee.toFixed(2)}
                      </Text>
                    </View>
                    <Text style={styles.dot}>•</Text>
                    <View style={styles.metadataItem}>
                      <Text style={styles.priceLevel}>€€</Text>
                    </View>
                    <Text style={styles.dot}>•</Text>
                    <View style={styles.metadataItem}>
                      <Text style={styles.deliveryTime}>20-30 min</Text>
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </Link>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    gap: 16,
    paddingHorizontal: 16,
  },
  centerContainer: {
    padding: 40,
    alignItems: 'center',
  },
  errorContainer: {
    padding: 32,
    alignItems: 'center',
    gap: 12,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.dark,
  },
  errorMessage: {
    fontSize: 14,
    color: Colors.muted,
    textAlign: 'center',
  },
  card: {
    borderRadius: 16,
    backgroundColor: '#fff',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 200,
  },
  imageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  info: {
    padding: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
    color: '#1a1a1a',
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metadataItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metadataText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.secondary,
  },
  priceLevel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  deliveryTime: {
    fontSize: 13,
    fontWeight: '500',
    color: '#666',
  },
  dot: {
    color: '#ccc',
    fontSize: 13,
  },
});

export default RestaurantList;
