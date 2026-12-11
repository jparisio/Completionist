import { saveCachedPerfectGames } from "./backend";
import { refreshOverlay } from "./overlay";
import { state, notify } from "./state";
import { isSteamReady } from "./steam";

const REQUEST_BATCH_SIZE = 100;

type ProgressCallback = (scanned: number, total: number, found: number) => void;

async function fetchMissingProgress(apps: SteamApp[]) {
  const cache = window.appAchievementProgressCache;
  const progress = cache.m_achievementProgress?.mapCache;
  const missing = apps.filter((app) => !progress?.has(app.appid));

  if (missing.length === 0) return;

  for (const app of missing) {
    cache.m_mapQueuedCacheMisses.set(app.appid, true);
  }

  await cache.RequestCacheUpdate();
}

function isPerfect(app: SteamApp): boolean {
  const progress = window.appAchievementProgressCache.m_achievementProgress;

  return !!progress?.mapCache.get(app.appid)?.all_unlocked;
}

async function scanPerfectGames(
  onProgress: ProgressCallback,
): Promise<SteamApp[]> {
  if (!isSteamReady()) {
    throw new Error("Steam is still loading, try again in a moment");
  }

  const apps = [...window.appStore.allApps];
  const perfect: SteamApp[] = [];

  for (let start = 0; start < apps.length; start += REQUEST_BATCH_SIZE) {
    const batch = apps.slice(start, start + REQUEST_BATCH_SIZE);

    await fetchMissingProgress(batch);

    perfect.push(...batch.filter(isPerfect));

    onProgress(start + batch.length, apps.length, perfect.length);
  }

  return perfect.sort((a, b) => a.display_name.localeCompare(b.display_name));
}

let activeScan: Promise<SteamApp[]> | null = null;

function applyResults(results: SteamApp[]) {
  state.results = results;
  state.perfectAppIds = results.map((app) => app.appid);

  refreshOverlay();

  saveCachedPerfectGames(state.perfectAppIds).catch((e) =>
    console.error("Completionist: saving perfect games failed:", e),
  );
}

export function runScan(): Promise<SteamApp[]> {
  if (activeScan) return activeScan;

  state.scanning = true;
  state.error = null;
  state.progress = null;
  notify();

  activeScan = scanPerfectGames((scanned, total, found) => {
    state.progress = { scanned, total, found };
    notify();
  })
    .then((results) => {
      applyResults(results);
      return results;
    })
    .catch((e) => {
      state.error = e instanceof Error ? e.message : String(e);
      throw e;
    })
    .finally(() => {
      state.scanning = false;
      state.progress = null;
      activeScan = null;
      notify();
    });

  return activeScan;
}
