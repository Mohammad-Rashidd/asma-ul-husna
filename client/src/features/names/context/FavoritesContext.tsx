import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";

const STORAGE_KEY = "asma-ul-husna-favourites";

interface FavoritesContextType {
  favoriteIds: number[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (id: number) => void;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextType | null>(null);

interface FavoritesProviderProps {
  children: ReactNode;
}

// Load favourites from localStorage

function getInitialFavorites(): number[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) return [];

    return [
      ...new Set(
        parsed.filter(
          (id): id is number =>
            typeof id === "number" && Number.isInteger(id) && id > 0,
        ),
      ),
    ];
  } catch {
    return [];
  }
}

// Provider

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favoriteIds, setFavoriteIds] = useState<number[]>(getInitialFavorites);

  // Save favourites whenever they change

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      console.error("Unable to save favourites.");
    }
  }, [favoriteIds]);

  // Check whether a name is favourite

  const isFavorite = useCallback(
    (id: number) => {
      return favoriteIds.includes(id);
    },
    [favoriteIds],
  );

  // Add or remove favourite

  const toggleFavorite = useCallback((id: number) => {
    setFavoriteIds((previous) => {
      if (previous.includes(id)) {
        return previous.filter((favoriteId) => favoriteId !== id);
      }

      return [...previous, id];
    });
  }, []);

  // Clear all favourites

  const clearFavorites = useCallback(() => {
    setFavoriteIds([]);
  }, []);

  // Memoize context value

  const value = useMemo<FavoritesContextType>(
    () => ({
      favoriteIds,
      isFavorite,
      toggleFavorite,
      clearFavorites,
    }),
    [favoriteIds, isFavorite, toggleFavorite, clearFavorites],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

// Custom hook

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider");
  }

  return context;
}
