import { useSyncExternalStore } from "react";

/** A tiny shared value, readable from any component on the page. */
function createStore<T>(initial: T) {
  let value = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => value,
    set(next: T) {
      if (Object.is(next, value)) return;
      value = next;
      listeners.forEach((listener) => listener());
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

/** The section the visitor is in. Written by the stage, read by the menu. */
export const sectionStore = createStore("welcome");
/** True when the visitor has pressed "Pause motion". */
export const pausedStore = createStore(false);

export const useSection = () =>
  useSyncExternalStore(
    sectionStore.subscribe,
    sectionStore.get,
    () => "welcome",
  );
export const usePaused = () =>
  useSyncExternalStore(pausedStore.subscribe, pausedStore.get, () => false);

const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribeStill(listener: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", listener);
  const off = pausedStore.subscribe(listener);
  return () => {
    query.removeEventListener("change", listener);
    off();
  };
}
const isStill = () => pausedStore.get() || window.matchMedia(REDUCED).matches;
/** No motion wanted: the visitor's system setting, or the pause button. */
export const useStill = () =>
  useSyncExternalStore(subscribeStill, isStill, () => true);

const never = () => () => {};
/** False on the server and during hydration, then true. */
export const useMounted = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
