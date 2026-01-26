import { Dish } from '@/data/restaurant_menu';
import { Restaurant } from '@/data/restaurants';
import { create } from 'zustand';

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

const calculateTotal = (items: CartItem[]) => {
  return items.reduce(
    (total, item) => total + item.dish.price * item.quantity,
    0,
  );
};

const calculateTotalItems = (items: CartItem[]) => {
  return items.reduce((total, item) => total + item.quantity, 0);
};

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  selectedRestaurant: null,
  setSelectedRestaurant: (restaurant) =>
    set({ selectedRestaurant: restaurant }),

  total: 0,
  totalItems: 0,

  addItem: (dish: Dish, quantity = 1) =>
    set((state) => {
      if (quantity <= 0) return state;
      const existingItem = state.items.find((item) => item.dish.id === dish.id);

      let newItems: CartItem[];
      if (existingItem) {
        // Increase quantity if item exists
        newItems = state.items.map((item) =>
          item.dish.id === dish.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      } else {
        // Add new item
        newItems = [...state.items, { dish, quantity }];
      }

      return {
        items: newItems,
        total: calculateTotal(newItems),
        totalItems: calculateTotalItems(newItems),
      };
    }),

  removeItem: (dishId: number) =>
    set((state) => {
      const newItems = state.items.filter((item) => item.dish.id !== dishId);
      return {
        items: newItems,
        total: calculateTotal(newItems),
        totalItems: calculateTotalItems(newItems),
      };
    }),

  incrementItem: (dishId: number) =>
    set((state) => {
      const newItems = state.items.map((item) =>
        item.dish.id === dishId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
      return {
        items: newItems,
        total: calculateTotal(newItems),
        totalItems: calculateTotalItems(newItems),
      };
    }),

  decrementItem: (dishId: number) =>
    set((state) => {
      const existingItem = state.items.find((item) => item.dish.id === dishId);
      if (!existingItem) return state;

      let newItems: CartItem[];
      if (existingItem.quantity <= 1) {
        // Remove item if quantity would be 0
        newItems = state.items.filter((item) => item.dish.id !== dishId);
      } else {
        // Decrease quantity
        newItems = state.items.map((item) =>
          item.dish.id === dishId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        );
      }

      return {
        items: newItems,
        total: calculateTotal(newItems),
        totalItems: calculateTotalItems(newItems),
      };
    }),

  clearCart: () =>
    set({ items: [], total: 0, totalItems: 0, selectedRestaurant: null }),

  getItemQuantity: (dishId: number) => {
    const item = get().items.find((item) => item.dish.id === dishId);
    return item ? item.quantity : 0;
  },
}));
