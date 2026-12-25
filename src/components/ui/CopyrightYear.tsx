"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Shows `fallback` during prerender and the real calendar year on the client.
 * Keeping the date lookup on the client avoids baking a stale year into the
 * statically generated shell.
 */
export function CopyrightYear({ fallback }: { fallback: number }) {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => fallback,
  );

  return <>{year}</>;
}
