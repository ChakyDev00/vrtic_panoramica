import { buildTheme } from "@sanity/themer";
import { studioTheme } from "@sanity/ui";

const colors = buildTheme({
  light: { accent: "#25b4bc", text: "#4d655f", background: "#fff9e8" },
  dark: { accent: "#25b4bc", text: "#99b9b3", background: "#142e31" },
});

const family = '"Fredoka", system-ui, sans-serif';
const fonts = {
  ...studioTheme.fonts,
  text: { ...studioTheme.fonts.text, family },
  heading: { ...studioTheme.fonts.heading, family },
  label: { ...studioTheme.fonts.label, family },
};
const radius = [0, 4, 8, 12, 16, 24, 32];

export const panoramicaTheme = {
  ...colors,
  fonts,
  radius,
  ...(colors.v2 ? { v2: { ...colors.v2, font: fonts, radius } } : {}),
};
