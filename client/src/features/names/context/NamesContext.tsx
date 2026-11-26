import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import axios from "axios";

import type { AllahName } from "../types/name";

import { getAllNames } from "../../../services/namesApi";

interface NamesContextType {
  names: AllahName[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

const NamesContext = createContext<NamesContextType | null>(null);

interface NamesProviderProps {
  children: ReactNode;
}

export function NamesProvider({ children }: NamesProviderProps) {
  const [names, setNames] = useState<AllahName[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch names from backend
  const fetchNames = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getAllNames();
      setNames(data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message || "Unable to connect to the server.",
        );
      } else {
        setError("Something went wrong while loading names.");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial API request
  useEffect(() => {
    void fetchNames();
  }, [fetchNames]);

  // Memoize context value
  const value = useMemo<NamesContextType>(
    () => ({
      names,
      isLoading,
      error,
      refetch: fetchNames,
    }),
    [names, isLoading, error, fetchNames],
  );

  return (
    <NamesContext.Provider value={value}>{children}</NamesContext.Provider>
  );
}

// Custom Hook
export function useNames() {
  const context = useContext(NamesContext);

  if (!context) {
    throw new Error("useNames must be used inside NamesProvider");
  }

  return context;
}
