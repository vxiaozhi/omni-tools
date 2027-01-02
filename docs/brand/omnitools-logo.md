# OmniTools logo

The OmniTools identity uses a compact geometric mark called **Omni Loop**. Four
rounded corner arcs form an open `O` around a clear central cross. The mark
represents a collection of tools arranged around one shared, local-first
workspace.

The horizontal lockup pairs the mark with a custom monoline `OmniTools`
wordmark. All wordmark lettering is outlined as vector paths, so the lockup does
not depend on a locally installed font.

## Files

- `omnitools-mark.svg` — primary mark on the brand-blue rounded tile.
- `omnitools-mark-mono.svg` — transparent monochrome mark for light surfaces.
- `omnitools-lockup.svg` — horizontal mark plus wordmark.
- `favicon.ico` — 16, 32 and 48 pixel browser icon.
- `apple-touch-icon.png` — 180 pixel Apple Touch Icon.
- `favicon-192.png` / `favicon-512.png` — Web App Manifest icons.
- `site.webmanifest.json` — install metadata and theme colors.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| Brand blue | `#176FCA` | Primary tile and accent |
| Ink | `#17212B` | Wordmark and monochrome mark |
| White | `#FFFFFF` | Loop inside the blue tile |
| Bright blue | `#2488E8` | Supporting interface accent |
| Mist | `#F4F7FB` | Light background reference |

Use flat fills only. Do not add gradients, shadows, outlines or texture.

## Clear space and minimum size

- Keep at least one quarter of the mark width clear on every side.
- Use the primary mark at 16px or larger; use the horizontal lockup at 120px
  wide or larger.
- In the site header, render the mark at 36px and keep `OmniTools` as live text.

## Backgrounds

- Use the primary blue-tile mark on white and mist surfaces.
- Use the monochrome mark on solid light surfaces where single-color output is
  required. Replace `#17212B` with white when a reverse mark is needed on a dark
  background.
- Use the full-bleed blue exports for platform icon slots. The loop stays inside
  the maskable safe zone.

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
  -resize 180x180 -background '#176FCA' -alpha remove -alpha off \
  public/assets/brand/apple-touch-icon.png
convert -background '#176FCA' -alpha remove -alpha off \
  -density 384 public/assets/brand/omnitools-mark.svg \
  -resize 192x192 public/assets/brand/favicon-192.png
convert -background '#176FCA' -alpha remove -alpha off \
  -density 384 public/assets/brand/omnitools-mark.svg \
  -resize 512x512 public/assets/brand/favicon-512.png
convert -background none -density 384 public/assets/brand/omnitools-mark.svg \
  -define icon:auto-resize=48,32,16 public/assets/brand/favicon.ico
```
