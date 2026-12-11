export type Corner = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export type Size = "small" | "medium" | "large";

export type IconChoice = "steam" | "platinum" | "custom";

export interface Settings {
  corner: Corner;
  size: Size;
  icon: IconChoice;
}

export const DEFAULT_SETTINGS: Settings = {
  corner: "bottom-left",
  size: "small",
  icon: "steam",
};

export const SIZE_DIMENSIONS: Record<Size, { w: number; h: number }> = {
  small: { w: 22, h: 28 },
  medium: { w: 28, h: 35 },
  large: { w: 32, h: 40 },
};

export const CORNER_POSITION_CSS: Record<Corner, string> = {
  "top-right": "top: 4px; right: 4px;",
  "top-left": "top: 4px; left: 4px;",
  "bottom-right": "bottom: 4px; right: 4px;",
  "bottom-left": "bottom: 4px; left: 4px;",
};

export const ICON_OPTIONS = [
  { data: "steam", label: "Steam Completed" },
  { data: "platinum", label: "Platinum Trophy" },
  { data: "custom", label: "Custom Image" },
];

export const CORNER_OPTIONS = [
  { data: "top-right", label: "Top Right" },
  { data: "top-left", label: "Top Left" },
  { data: "bottom-right", label: "Bottom Right" },
  { data: "bottom-left", label: "Bottom Left" },
];

export const SIZE_OPTIONS = [
  { data: "small", label: "Small" },
  { data: "medium", label: "Medium" },
  { data: "large", label: "Large" },
];
