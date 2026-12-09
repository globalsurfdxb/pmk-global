import { useSyncExternalStore } from "react";

const subscribe = (callback: () => void) => {
  window.addEventListener("introComplete", callback);
  return () => window.removeEventListener("introComplete", callback);
};

// true once the intro has finished (or was turned off)
export function useIntroComplete() {
  return useSyncExternalStore(
    subscribe,
    () => !!window.__introComplete,
    () => false,
  );
}
