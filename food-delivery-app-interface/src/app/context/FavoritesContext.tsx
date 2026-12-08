import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Restaurant, MenuItem } from "../data/mockData";

interface FavoritesContextType {
  favoriteRestaurants: Set<string>;
  favoriteItems: Set<string>;
  toggleRestaurant: (restaurantId: string) => void;
  toggleItem: (itemId: string) => void;
  isFavoriteRestaurant: (restaurantId: string) => boolean;
  isFavoriteItem: (itemId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteRestaurants, setFavoriteRestaurants] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('zipMealFavoriteRestaurants');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  const [favoriteItems, setFavoriteItems] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('zipMealFavoriteItems');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  useEffect(() => {
    localStorage.setItem('zipMealFavoriteRestaurants', JSON.stringify([...favoriteRestaurants]));
  }, [favoriteRestaurants]);

  useEffect(() => {
    localStorage.setItem('zipMealFavoriteItems', JSON.stringify([...favoriteItems]));
  }, [favoriteItems]);

  const toggleRestaurant = (restaurantId: string) => {
    setFavoriteRestaurants(prev => {
      const newSet = new Set(prev);
      if (newSet.has(restaurantId)) {
        newSet.delete(restaurantId);
      } else {
        newSet.add(restaurantId);
      }
      return newSet;
    });
  };

  const toggleItem = (itemId: string) => {
    setFavoriteItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const isFavoriteRestaurant = (restaurantId: string) => favoriteRestaurants.has(restaurantId);
  const isFavoriteItem = (itemId: string) => favoriteItems.has(itemId);

  return (
    <FavoritesContext.Provider value={{
      favoriteRestaurants,
      favoriteItems,
      toggleRestaurant,
      toggleItem,
      isFavoriteRestaurant,
      isFavoriteItem
    }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
}
