import { useSyncExternalStore } from "react";

export type Role = "admin" | "hr" | "employee";

let currentRole: Role = "admin";
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot() {
  return currentRole;
}

export function useRole() {
  const role = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return {
    role,
    setRole: (r: Role) => {
      currentRole = r;
      listeners.forEach((l) => l());
    },
  };
}
