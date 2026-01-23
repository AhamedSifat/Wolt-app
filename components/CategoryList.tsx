import { Colors } from '@/constants/theme';
import { categories } from '@/data/categories';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export const CategoryList = () => {
  const renderCategory = ({ item }: { item: (typeof categories)[0] }) => (
    <TouchableOpacity style={styles.categoryCard} activeOpacity={0.8}>
      <View
        style={[
          styles.categoryImageContainer,
          { backgroundColor: item.backgroundColor },
        ]}
      >
        <Image source={item.image} style={styles.categoryImage} />
      </View>
      <View style={styles.categoryInfo}>
        <Text style={styles.categoryName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.categoryPlaces}>{item.placesCount} places</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.categoriesSection}>
      <View style={styles.categoriesHeader}>
        <Text style={styles.categoriesTitle}>Categories</Text>
        <TouchableOpacity style={styles.seeAllButton} activeOpacity={0.7}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        horizontal
        data={categories}
        renderItem={renderCategory}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  categoriesSection: {
    marginBottom: 32,
  },
  categoriesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  categoriesTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  seeAll: {
    fontSize: 14,
    color: Colors.secondary,
    fontWeight: '600',
  },
  seeAllButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#FFF5F0',
  },
  categoriesList: {
    gap: 12,
    paddingHorizontal: 20,
  },
  categoryCard: {
    width: 140,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginVertical: 8,
  },
  categoryImageContainer: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryImage: {
    width: 108,
    height: 108,
    borderRadius: 12,
  },
  categoryInfo: {
    backgroundColor: '#fff',
    padding: 12,
    gap: 2,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  categoryPlaces: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
});
