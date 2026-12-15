# Dress Me v3: working notes

Picking this project back up later? Start here.

## Where everything is
- **This folder:** `/Users/aalgasabi/dress-me-v3` (the whole app is `index.html`)
- **Live app (open on the iPad in Safari):** https://aalgasabi.github.io/dress-me-v3/
- **GitHub repo:** https://github.com/aalgasabi/dress-me-v3
- **v2 (do not change):** `/Users/aalgasabi/dress-me-v2`

## Files
| File | What it is |
|---|---|
| `index.html` | The entire app: styles, screens and the camera scan code |
| `sw.js` | Offline support. Bump `CACHE` (e.g. `dressme-v3-3`) whenever you publish changes so iPads pick them up |
| `manifest.webmanifest` | Home-screen app settings |
| `vendor/` | The body scanner (MediaPipe Pose Landmarker 0.10.14) and its model. Don't edit |

## Where things live in `index.html`
Search for these names:
- `screenMirrorIdle`, `screenMirrorScan`, `screenMirrorResult`: the mirror screens
- `startCamera`, `loop`, `onPose`, `poseCheck`: the camera and the "stand on the mark" checks
- `measureFrame`, `outlineMeasure`, `landmarkMeasure`: body measurements
- `classifyShape`, `classifySkin`, `classifyHair`: the thresholds that turn readings into results
- `deriveProfile`, `PAL`: color palettes and combos
- `prefScore`, `OCC_WORDS`, `modestBad`: occasion, style and modesty ranking
- `diagText`: the "Scan details" message shown when a scan fails

## Publishing changes
The camera only works over https, so test on the live site:
```
cd ~/dress-me-v3
git add -A
git commit -m "Describe the change"
git push
```
GitHub Pages updates in about 1 to 2 minutes. Then reload the page on the iPad, twice if it still looks old.

(If `git push` asks for a login, run `gh auth setup-git` once.)

## Status (15 Dec 2026)
- Fixed: the scan was ending with "couldn't see your whole body". The scanner now runs on CPU, falls back to skeleton points, and shows "Scan details" when it fails.
- Needs a real test on the iPad after that fix.

## To-do / known fixes
- [ ] Confirm the camera scan completes on the 13" iPad Pro (send the "Scan details" text if not)
- [ ] Tune body-shape thresholds in `classifyShape` with real people
- [ ] Tune skin/hair thresholds under the pitch venue's lighting
- [ ] "Send Outfit to Phone": real QR code handoff to a phone
- [ ] Later: two-way acrylic version (black background UI, no-touch "raise hand" consent)
- [ ] _add your fixes here_
