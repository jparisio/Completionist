import { openFilePicker, FileSelectionType } from "@decky/api";

import { saveCustomIcon, saveSettings } from "./backend";
import { CUSTOM_ICON_EXTENSIONS } from "./icons";
import { refreshOverlay } from "./overlay";
import { Settings } from "./settings";
import { state, notify } from "./state";

const CUSTOM_ICON_ERROR =
  "Couldn't use that image. Pick a PNG, JPG, GIF, WEBP or SVG under 2 MB.";

export function updateSettings(partial: Partial<Settings>) {
  state.settings = { ...state.settings, ...partial };
  notify();

  saveSettings(state.settings).catch((e) =>
    console.error("Completionist: saving settings failed:", e),
  );

  refreshOverlay();
}

async function pickImageFile(): Promise<string | null> {
  try {
    const result = await openFilePicker(
      FileSelectionType.FILE,
      "/home/deck",
      true,
      false,
      undefined,
      CUSTOM_ICON_EXTENSIONS,
    );

    return result.realpath || result.path;
  } catch {
    return null;
  }
}

export async function chooseCustomIcon() {
  const path = await pickImageFile();

  if (!path) return;

  const url = await saveCustomIcon(path).catch((e) => {
    console.error("Completionist: saving custom icon failed:", e);
    return "";
  });

  if (!url) {
    state.iconError = CUSTOM_ICON_ERROR;
    notify();
    return;
  }

  state.customIconUrl = url;
  state.iconError = null;

  updateSettings({ icon: "custom" });
}
