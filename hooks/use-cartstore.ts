import { Dish } from '@/data/restaurant_menu';
import { Restaurant } from '@/data/restaurants';

export interface CartItem {
  dish: Dish;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  selectedRestaurant: Restaurant | null;
  setSelectedRestaurant: (restaurant: Restaurant | null) => void;

  total: number;
  totalItems: number;

  addItem: (dish: Dish, quantity?: number) => void;
  removeItem: (dishId: number) => void;
  incrementItem: (dishId: number) => void;
  decrementItem: (dishId: number) => void;
  clearCart: () => void;

  getItemQuantity: (dishId: number) => number;
}
