import {
  createContext,
  useContext,
  useEffect,
  useState,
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

  const isFavorite = (id: number) => {
    return favoriteIds.includes(id);
  };

  // Add or remove favourite

  const toggleFavorite = (id: number) => {
    setFavoriteIds((previous) => {
      if (previous.includes(id)) {
        return previous.filter((favoriteId) => favoriteId !== id);
      }

      return [...previous, id];
    });
  };

  // Clear all favourites

  const clearFavorites = () => {
    setFavoriteIds([]);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favoriteIds,
        isFavorite,
        toggleFavorite,
        clearFavorites,
      }}
    >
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
