import { runScan } from "./scanner";

const RESCAN_DEBOUNCE_MS = 5000;

let subscription: SteamRegistrationHandle | null = null;
let rescanTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleRescan() {
  if (rescanTimer) clearTimeout(rescanTimer);

  rescanTimer = setTimeout(() => {
    rescanTimer = null;
    console.log("Completionist: achievement change detected, rescanning");

    runScan().catch((e) =>
      console.error("Completionist: triggered scan failed:", e),
    );
  }, RESCAN_DEBOUNCE_MS);
}

export function startAchievementListener() {
  try {
    const sessions = window.SteamClient?.GameSessions;

    if (typeof sessions?.RegisterForAchievementNotification !== "function") {
      console.warn("Completionist: achievement notifications unavailable");
      return;
    }

    subscription =
      sessions.RegisterForAchievementNotification(scheduleRescan);

    console.log("Completionist: subscribed to achievement notifications");
  } catch (e) {
    console.error("Completionist: startAchievementListener failed:", e);
  }
}

export function stopAchievementListener() {
  try {
    subscription?.unregister?.();
  } catch (e) {
    console.error("Completionist: stopAchievementListener failed:", e);
  }

  subscription = null;

  if (rescanTimer) {
    clearTimeout(rescanTimer);
    rescanTimer = null;
  }
}
