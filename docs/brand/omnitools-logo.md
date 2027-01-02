# OmniTools logo

The OmniTools identity uses a compact geometric mark called **Omni Loop**. Four
colorful rounded corner arcs form an open `O` around a clear central cross on a
deep ink tile. The mark represents a collection of tools arranged around one
shared, local-first workspace.

The horizontal lockup pairs the mark with a custom monoline `OmniTools`
wordmark: `Omni` uses the core brand blue, `Tools` uses ink, and the `i` dot uses
the magenta accent. All wordmark lettering is outlined as vector paths, so the
lockup does not depend on a locally installed font.

## Files

- `omnitools-mark.svg` — primary color mark on the ink rounded tile.
- `omnitools-mark-mono.svg` — transparent monochrome mark for light surfaces.
- `omnitools-lockup.svg` — horizontal mark plus wordmark.
- `favicon.ico` — 16, 32 and 48 pixel browser icon.
- `apple-touch-icon.png` — 180 pixel Apple Touch Icon.
- `favicon-192.png` / `favicon-512.png` — Web App Manifest icons.
- `site.webmanifest.json` — install metadata and theme colors.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#17212B` | Tile, `Tools` wordmark and monochrome mark |
| Aqua | `#22D3EE` | Top-left loop arc |
| Signal blue | `#2F80ED` | Top-right loop arc |
| Violet | `#7C5CFC` | Bottom-right loop arc |
| Magenta | `#EC4899` | Bottom-left loop arc and `i` dot |
| Brand blue | `#176FCA` | `Omni` wordmark and primary interface accent |
| Mist | `#F4F7FB` | Light background reference |

Keep each element a flat fill. Do not add gradients, shadows, outlines or
texture.

## Clear space and minimum size

- Keep at least one quarter of the mark width clear on every side.
- Use the primary mark at 16px or larger; use the horizontal lockup at 120px
  wide or larger.
- In the site header, render the mark at 36px and keep `OmniTools` as live text.

## Backgrounds

- Use the primary color mark on white and mist surfaces.
- Use the monochrome mark on solid light surfaces where single-color output is
  required. Replace `#17212B` with white when a reverse mark is needed on a dark
  background.
- Use the full-bleed ink exports for platform icon slots. The colored loop stays
  inside the maskable safe zone.

## Don't

- Do not rotate, skew, outline or stretch the mark.
- Do not change the color of an individual loop segment.
- Do not place the ink wordmark directly on a dark background without a reverse
  variant.
- Do not set the logo in an external font or retype the wordmark for production
  artwork.

## Exporting raster icons

The checked-in PNG and ICO files are deterministic exports of the SVG sources.
From the repository root, regenerate them with ImageMagick:

```bash
convert -background none -density 384 public/assets/brand/omnitools-mark.svg \
  -resize 180x180 -background '#17212B' -alpha remove -alpha off \
  public/assets/brand/apple-touch-icon.png
convert -background '#17212B' -alpha remove -alpha off \
  -density 384 public/assets/brand/omnitools-mark.svg \
  -resize 192x192 public/assets/brand/favicon-192.png
convert -background '#17212B' -alpha remove -alpha off \
  -density 384 public/assets/brand/omnitools-mark.svg \
  -resize 512x512 public/assets/brand/favicon-512.png
convert -background none -density 384 public/assets/brand/omnitools-mark.svg \
  -define icon:auto-resize=48,32,16 public/assets/brand/favicon.ico
```
