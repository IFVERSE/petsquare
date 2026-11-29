/** Viewport lighting modes. */
export type ViewportLightingMode = "flat" | "studio" | "hdr";

/** Procedural environment lighting presets. */
export type HdrEnvironmentPreset =
  | "warehouse"
  | "studio"
  | "apartment"
  | "city"
  | "sunset"
  | "forest";

export const LIGHT_CHANNELS = ["ambient", "directional", "environment"] as const;
export type LightChannel = (typeof LIGHT_CHANNELS)[number];

export const LIGHTING_MODE_CYCLE: ViewportLightingMode[] = ["studio", "hdr", "flat"];

export const HDR_ENVIRONMENT_OPTIONS: {
  id: HdrEnvironmentPreset;
  label: string;
  hint: string;
  sky: string;
  ground: string;
  key: string;
}[] = [
  {
    id: "warehouse",
    label: "Warehouse",
    hint: "Neutral, even lighting",
    sky: "#e6edff", ground: "#6f7480", key: "#fff7ee",
  },
  {
    id: "studio",
    label: "Studio",
    hint: "Cool fill with a neutral key light",
    sky: "#c4ddff", ground: "#515b79", key: "#ffffff",
  },
  {
    id: "apartment",
    label: "Apartment",
    hint: "Soft indoor natural light",
    sky: "#f8e8ce", ground: "#796756", key: "#ffe4cb",
  },
  {
    id: "city",
    label: "City",
    hint: "Outdoor urban daylight",
    sky: "#9cd7ff", ground: "#6d737f", key: "#e2eeff",
  },
  {
    id: "sunset",
    label: "Sunset",
    hint: "Warm late-afternoon light",
    sky: "#ffb986", ground: "#765a79", key: "#ffd09e",
  },
  {
    id: "forest",
    label: "Forest",
    hint: "Green fill with warm sunlight",
    sky: "#bce9b7", ground: "#576951", key: "#fff5cd",
  },
];

export function lightingModeLabel(mode: ViewportLightingMode): string {
  if (mode === "flat") return "Flat";
  if (mode === "studio") return "Studio";
  return "Environment";
}

export function nextLightingMode(mode: ViewportLightingMode): ViewportLightingMode {
  const index = LIGHTING_MODE_CYCLE.indexOf(mode);
  return LIGHTING_MODE_CYCLE[(index + 1) % LIGHTING_MODE_CYCLE.length]!;
}
