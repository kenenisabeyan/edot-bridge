"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";

const STORAGE_EVENT = "skillbridge-storage";
const snapshotCache = new Map<string, { raw: string | null; parsed: unknown }>();

export function useLocalStorage<T>(key: string, initialValue: T) {
  const initialRef = useRef(initialValue);

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined") return () => {};
      const handler = (e: Event) => {
        if (e instanceof StorageEvent && e.key && e.key !== key) return;
        onStoreChange();
      };
      window.addEventListener("storage", handler);
      window.addEventListener(STORAGE_EVENT, handler);
      return () => {
        window.removeEventListener("storage", handler);
        window.removeEventListener(STORAGE_EVENT, handler);
      };
    },
    [key]
  );

  const getSnapshot = useCallback((): T => {
    if (typeof window === "undefined") return initialRef.current;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return initialRef.current;
      const cached = snapshotCache.get(key);
      if (cached && cached.raw === raw) {
        return cached.parsed as T;
      }
      const parsed = JSON.parse(raw) as T;
      snapshotCache.set(key, { raw, parsed });
      return parsed;
    } catch {
      return initialRef.current;
    }
  }, [key]);

  const getServerSnapshot = useCallback((): T => initialRef.current, []);

  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setValue = useCallback(
    (next: T | ((val: T) => T)) => {
      const current = getSnapshot();
      const valueToStore = next instanceof Function ? next(current) : next;
      try {
        const serialized = JSON.stringify(valueToStore);
        window.localStorage.setItem(key, serialized);
        snapshotCache.set(key, { raw: serialized, parsed: valueToStore });
        window.dispatchEvent(new Event(STORAGE_EVENT));
      } catch {
        // Ignore storage quota / privacy mode errors
      }
    },
    [getSnapshot, key]
  );

  return [value, setValue] as const;
}
