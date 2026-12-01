"use client";

import type { Album, WishlistItem } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";

interface AppData {
  albums: Album[];
  wishlist: WishlistItem[];
  loading: boolean;
  error: string | null;
}

const AppDataContext = createContext<AppData | null>(null);

async function fetchCollection<T>(path: string): Promise<T[]> {
  const response = await fetch(path);
  const body: unknown = await response.json();

  if (!response.ok) {
    const message =
      typeof body === "object" && body !== null && "error" in body &&
      typeof body.error === "string"
        ? body.error
        : `Request failed (${response.status}).`;
    throw new Error(message);
  }

  if (!Array.isArray(body)) {
    throw new Error(`Unexpected response from ${path}.`);
  }

  return body as T[];
}

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        const [loadedAlbums, loadedWishlist] = await Promise.all([
          fetchCollection<Album>("/api/albums"),
          fetchCollection<WishlistItem>("/api/wishlist"),
        ]);
        if (active) {
          setAlbums(loadedAlbums);
          setWishlist(loadedWishlist);
        }
      } catch (cause) {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Unable to load collection data.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <AppDataContext.Provider value={{ albums, wishlist, loading, error }}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const data = useContext(AppDataContext);
  if (!data) {
    throw new Error("useAppData must be used within AppDataProvider.");
  }
  return data;
}
