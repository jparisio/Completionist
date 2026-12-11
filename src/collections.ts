import { findSP } from "@decky/ui";

export const COLLECTION_ATTR = "data-completionist-perfect";

const MARK_THROTTLE_MS = 150;

let perfectAppIds = new Set<number>();
let observer: MutationObserver | null = null;
let markTimer: ReturnType<typeof setTimeout> | null = null;

export function setPerfectCollectionApps(appIds: number[]) {
  perfectAppIds = new Set(appIds);
  markCollectionTiles();
}

function isPerfectCollection(collection: {
  allApps: { appid: number }[];
}): boolean {
  const apps = collection.allApps ?? [];

  return apps.length > 0 && apps.every((app) => perfectAppIds.has(app.appid));
}

function collectionsLoaded(): boolean {
  try {
    return !!window.collectionStore?.collectionsFromStorage;
  } catch {
    return false;
  }
}

function userCollections() {
  if (!collectionsLoaded()) return [];

  try {
    return window.collectionStore.userCollections ?? [];
  } catch {
    return [];
  }
}

function perfectCollectionNames(): Set<string> {
  const collections = userCollections();

  return new Set(
    collections.filter(isPerfectCollection).map((c) => c.displayName),
  );
}

function markCollectionTiles() {
  try {
    const doc = findSP().window.document;
    const tiles = doc.querySelectorAll('[role="link"][aria-labelledby]');

    if (tiles.length === 0) return;

    const perfectNames = perfectCollectionNames();

    for (const tile of tiles) {
      const labelId = tile.getAttribute("aria-labelledby") ?? "";
      const name = doc.getElementById(labelId)?.firstElementChild?.textContent;
      const perfect = perfectNames.has(name ?? "");

      if (perfect !== tile.hasAttribute(COLLECTION_ATTR)) {
        tile.toggleAttribute(COLLECTION_ATTR, perfect);
      }
    }
  } catch (e) {
    console.error("Completionist: markCollectionTiles failed:", e);
  }
}

function scheduleMark() {
  if (markTimer) return;

  markTimer = setTimeout(() => {
    markTimer = null;
    markCollectionTiles();
  }, MARK_THROTTLE_MS);
}

export function startCollectionObserver() {
  try {
    const doc = findSP().window.document;

    observer = new MutationObserver(scheduleMark);
    observer.observe(doc.body, { childList: true, subtree: true });

    markCollectionTiles();
  } catch (e) {
    console.error("Completionist: startCollectionObserver failed:", e);
  }
}

export function stopCollectionObserver() {
  observer?.disconnect();
  observer = null;

  if (markTimer) {
    clearTimeout(markTimer);
    markTimer = null;
  }

  try {
    const doc = findSP().window.document;

    for (const tile of doc.querySelectorAll(`[${COLLECTION_ATTR}]`)) {
      tile.removeAttribute(COLLECTION_ATTR);
    }
  } catch (e) {
    console.error("Completionist: stopCollectionObserver failed:", e);
  }
}
