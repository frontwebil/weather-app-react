import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocalStorage } from "./useLocalStorage";

interface FavoriteCity {
  id: string;
  name: string;
  lat: number;
  lon: number;
  country: string;
  state?: string;
  addedAt: number;
}

export function useFavorite() {
  const [favorites, setFavorites] = useLocalStorage<FavoriteCity[]>(
    "favorites",
    []
  );

  const queryClient = useQueryClient();

  // Отримуємо список улюблених міст
  const favoriteQuery = useQuery({
    queryKey: ["favorites"],
    queryFn: () => favorites,
    initialData: favorites,
    staleTime: Infinity,
  });

  // Додаємо / видаляємо місто (toggle)
  const toggleFavorite = useMutation({
    mutationFn: async (
      favorite: Omit<FavoriteCity, "id" | "addedAt">
    ): Promise<FavoriteCity[]> => {
      const newFavorite: FavoriteCity = {
        ...favorite,
        id: `${favorite.lat}-${favorite.lon}`, // унікальний ключ
        addedAt: Date.now(),
      };

      const exists = favorites.some((fav) => fav.id === newFavorite.id);

      let newList: FavoriteCity[];
      if (exists) {
        // Якщо місто вже є → видаляємо
        newList = favorites.filter((fav) => fav.id !== newFavorite.id);
      } else {
        // Якщо нема → додаємо
        newList = [newFavorite, ...favorites].slice(0, 10);
      }

      setFavorites(newList);
      return newList;
    },
    onSuccess: (newList) => {
      queryClient.setQueryData(["favorites"], newList);
    },
  });

  // Очищення всього списку
  const clearFavorites = useMutation({
    mutationFn: async (): Promise<FavoriteCity[]> => {
      setFavorites([]);
      return [];
    },
    onSuccess: () => {
      queryClient.setQueryData(["favorites"], []);
    },
  });

  return {
    favorites: favoriteQuery.data ?? [],
    toggleFavorite,
    clearFavorites,
  };
}
