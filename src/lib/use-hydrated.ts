"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * True after the component has hydrated on the client, false during the
 * server render / prerender. Lets components render no-JS-safe markup first
 * and layer client-only enhancements afterwards without a setState-in-effect.
 */
export function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
