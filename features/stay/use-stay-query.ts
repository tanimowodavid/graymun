"use client";

import { useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function useStayQuery() {
  const query = useSearchParams();
  // Date validation belongs to the browser's local day, after hydration.
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  return { ready, query };
}
