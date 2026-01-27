import { StyleSheet, Text, View } from 'react-native';
import { CartItem } from '@/hooks/use-cartstore';

const OrderItem = ({ item }: { item: CartItem }) => {
  return (
    <View>
      <Text>
        {item.dish.name} - {item.quantity}
      </Text>
    </View>
  );
};

export default OrderItem;

const styles = StyleSheet.create({});
