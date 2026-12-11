import { findSP } from "@decky/ui";

import { COLLECTION_ATTR, setPerfectCollectionApps } from "./collections";
import { resolveIconUrl } from "./icons";
import { CORNER_POSITION_CSS, SIZE_DIMENSIONS, Settings } from "./settings";
import { state } from "./state";

const STYLE_ID = "completionist-overlay-style";

const GAME_TILE = '[role="link"]';

function gameTileSelectors(appId: number): string[] {
  return [
    `${GAME_TILE} > :has(> img[src*="/apps/${appId}/"])::after`,
    `${GAME_TILE} > :has(> img[src*="/assets/${appId}/"])::after`,
    `${GAME_TILE} > :has(> img[src*="/customimages/${appId}p"])::after`,
    `${GAME_TILE} > :has(> img[src*="/customimages/${appId}l"])::after`,
  ];
}

function badgeCss(appIds: number[], settings: Settings): string {
  const { w, h } = SIZE_DIMENSIONS[settings.size];

  const selectors = appIds
    .flatMap(gameTileSelectors)
    .concat(`[role="link"][${COLLECTION_ATTR}] > :first-child::after`)
    .join(",\n");

  return `
    ${selectors} {
      content: "";
      position: absolute;
      ${CORNER_POSITION_CSS[settings.corner]}
      width: ${w}px;
      height: ${h}px;
      background: url("${resolveIconUrl(settings)}") center / contain no-repeat;
      z-index: 50;
      pointer-events: none;
    }
  `;
}

function getStyleElement(): HTMLStyleElement {
  const doc = findSP().window.document;
  let el = doc.getElementById(STYLE_ID) as HTMLStyleElement | null;

  if (!el) {
    el = doc.createElement("style");
    el.id = STYLE_ID;
    doc.head.appendChild(el);
  }

  return el;
}

export function refreshOverlay() {
  try {
    const appIds = state.perfectAppIds;
    const el = getStyleElement();

    setPerfectCollectionApps(appIds);

    el.textContent =
      appIds.length > 0 ? badgeCss(appIds, state.settings) : "";
  } catch (e) {
    console.error("Completionist: refreshOverlay failed:", e);
  }
}

export function removeOverlay() {
  try {
    findSP().window.document.getElementById(STYLE_ID)?.remove();
  } catch (e) {
    console.error("Completionist: removeOverlay failed:", e);
  }
}
