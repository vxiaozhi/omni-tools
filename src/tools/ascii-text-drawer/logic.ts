import figlet from "figlet";
import standard from "figlet/importable-fonts/Standard.js";
import big from "figlet/importable-fonts/Big.js";
import block from "figlet/importable-fonts/Block.js";
import slant from "figlet/importable-fonts/Slant.js";
import small from "figlet/importable-fonts/Small.js";
import banner from "figlet/importable-fonts/Banner.js";
import threeD from "figlet/importable-fonts/3-D.js";
import threeByFive from "figlet/importable-fonts/3x5.js";
import fourMax from "figlet/importable-fonts/4Max.js";
import fiveLine from "figlet/importable-fonts/5 Line Oblique.js";
import ansiShadow from "figlet/importable-fonts/ANSI Shadow.js";
import doom from "figlet/importable-fonts/Doom.js";
import isometric from "figlet/importable-fonts/Isometric1.js";
import shadow from "figlet/importable-fonts/Shadow.js";
import speed from "figlet/importable-fonts/Speed.js";
import starWars from "figlet/importable-fonts/Star Wars.js";

const fonts: Record<string, string> = {
  Standard: standard,
  Big: big,
  Block: block,
  Slant: slant,
  Small: small,
  Banner: banner,
  "3-D": threeD,
  "3x5": threeByFive,
  "4Max": fourMax,
  "5 Line Oblique": fiveLine,
  "ANSI Shadow": ansiShadow,
  Doom: doom,
  Isometric1: isometric,
  Shadow: shadow,
  Speed: speed,
  "Star Wars": starWars
};

for (const [name, data] of Object.entries(fonts)) {
  figlet.parseFont(name, data);
}

export const FONT_NAMES = Object.keys(fonts);

export async function renderAsciiText(
  text: string,
  font = "Standard",
  width = 80
): Promise<string> {
  const safeFont = fonts[font] ? font : "Standard";
  const safeWidth = Math.min(10000, Math.max(1, Math.floor(width || 80)));
  return figlet.text(text, {
    font: safeFont,
    width: safeWidth,
    whitespaceBreak: true
  });
}
