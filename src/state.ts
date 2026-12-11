import { DEFAULT_SETTINGS, Settings } from "./settings";

export interface ScanProgress {
  scanned: number;
  total: number;
  found: number;
}

export interface PluginState {
  scanning: boolean;
  progress: ScanProgress | null;
  results: SteamApp[];
  error: string | null;
  settings: Settings;
  perfectAppIds: number[];
  customIconUrl: string;
  iconError: string | null;
}

export const state: PluginState = {
  scanning: false,
  progress: null,
  results: [],
  error: null,
  settings: { ...DEFAULT_SETTINGS },
  perfectAppIds: [],
  customIconUrl: "",
  iconError: null,
};

const listeners = new Set<() => void>();

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function notify() {
  for (const listener of listeners) {
    listener();
  }
}
