import { callable } from "@decky/api";

import { Settings } from "./settings";

export const getCachedPerfectGames = callable<[], number[]>("get_platinums");

export const saveCachedPerfectGames = callable<[appids: number[]], boolean>(
  "set_platinums",
);

export const getSettings = callable<[], Settings>("get_settings");

export const saveSettings = callable<[settings: Settings], boolean>(
  "set_settings",
);

export const getCustomIcon = callable<[], string>("get_custom_icon");

export const saveCustomIcon = callable<[source: string], string>(
  "set_custom_icon",
);
