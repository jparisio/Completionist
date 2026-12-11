import trophyImage from "../assets/platinum.png";
import steamCompletedImage from "../assets/steam-completed.svg";

import { Settings } from "./settings";
import { state } from "./state";

export const CUSTOM_ICON_EXTENSIONS = [
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "svg",
];

export function resolveIconUrl(settings: Settings): string {
  if (settings.icon === "custom" && state.customIconUrl) {
    return state.customIconUrl;
  }

  if (settings.icon === "platinum") {
    return trophyImage;
  }

  return steamCompletedImage;
}
