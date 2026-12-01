// The site's palette and type (src/styles/global.css), so the videos read as part of the page.
import "@fontsource-variable/inter";
import "@fontsource-variable/newsreader";
import { continueRender, delayRender } from "remotion";

export const color = {
  paper: "#f4f0e8",
  green: "#173f35",
  terracotta: "#b65f3c",
  charcoal: "#3e403e",
  muted: "#6b6a63",
  rule: "#d9d1c2",
  olive: "#6e7350",
};

export const font = {
  serif: '"Newsreader Variable", Georgia, serif',
  sans: '"Inter Variable", system-ui, sans-serif',
};

export const WIDTH = 1200;
export const HEIGHT = 675;
export const FPS = 30;

// Hold every frame until both faces are loaded, or the first frames render in a fallback.
const handle = typeof document === "undefined" ? null : delayRender("Loading fonts");
if (handle !== null) {
  Promise.all([
    document.fonts.load(`400 48px ${font.serif}`),
    document.fonts.load(`500 32px ${font.sans}`),
    document.fonts.load(`600 32px ${font.sans}`),
  ]).then(() => continueRender(handle));
}
