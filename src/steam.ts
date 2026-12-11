import { findSP } from "@decky/ui";

const READY_POLL_MS = 1000;
const READY_TIMEOUT_MS = 120000;

function isLoggedIn(): boolean {
  const steamId = window.appAchievementProgressCache?.m_CMInterface?.steamid;
  const id = steamId?.ConvertTo64BitString?.();

  return !!id && id !== "0";
}

function hasLibrary(): boolean {
  return (window.appStore?.allApps?.length ?? 0) > 0;
}

function hasSteamUI(): boolean {
  try {
    return !!findSP()?.window?.document?.body;
  } catch {
    return false;
  }
}

export function isSteamReady(): boolean {
  return hasSteamUI() && hasLibrary() && isLoggedIn();
}

async function waitFor(check: () => boolean): Promise<boolean> {
  const deadline = Date.now() + READY_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (check()) return true;

    await new Promise((resolve) => setTimeout(resolve, READY_POLL_MS));
  }

  return check();
}

export function waitForSteamUI(): Promise<boolean> {
  return waitFor(hasSteamUI);
}

export function waitForSteamReady(): Promise<boolean> {
  return waitFor(isSteamReady);
}
