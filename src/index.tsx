import { definePlugin } from "@decky/api";
import { FaTrophy } from "react-icons/fa";

import {
  startAchievementListener,
  stopAchievementListener,
} from "./achievements";
import { getCachedPerfectGames, getCustomIcon, getSettings } from "./backend";
import { startCollectionObserver, stopCollectionObserver } from "./collections";
import { Content } from "./components/Content";
import { refreshOverlay, removeOverlay } from "./overlay";
import { runScan } from "./scanner";
import { DEFAULT_SETTINGS } from "./settings";
import { state, notify } from "./state";
import { waitForSteamReady, waitForSteamUI } from "./steam";

let unloaded = false;

async function loadSavedState() {
  const [settings, cached, customIconUrl] = await Promise.all([
    getSettings(),
    getCachedPerfectGames(),
    getCustomIcon().catch(() => ""),
  ]);

  state.settings = { ...DEFAULT_SETTINGS, ...settings };
  state.perfectAppIds = cached;
  state.customIconUrl = customIconUrl;
  notify();
}

async function start() {
  try {
    await loadSavedState();
  } catch (e) {
    console.error("Completionist: loading saved state failed:", e);
  }

  if (!(await waitForSteamUI()) || unloaded) return;

  refreshOverlay();

  console.log(
    `Completionist: applied ${state.perfectAppIds.length} cached perfect game(s)`,
  );

  if (!(await waitForSteamReady()) || unloaded) {
    console.warn("Completionist: Steam not ready, skipping startup scan");
    return;
  }

  startCollectionObserver();
  startAchievementListener();

  runScan().catch((e) =>
    console.error("Completionist: startup scan failed:", e),
  );
}

export default definePlugin(() => {
  console.log("Completionist initializing");

  unloaded = false;
  start();

  return {
    name: "Completionist",
    titleView: <div>Completionist</div>,
    content: <Content />,
    icon: <FaTrophy />,
    onDismount() {
      console.log("Completionist unloading");

      unloaded = true;
      stopAchievementListener();
      stopCollectionObserver();
      removeOverlay();
    },
  };
});
