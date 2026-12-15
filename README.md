# Dress Me v3: iPad smart mirror with camera scan

Version 3 of the Dress Me styling app (Mouj Tank, COB 200). It is built for a 13" iPad used as a smart mirror.

**What's new in v3**
- Live front camera "mirror" with an on-device body scan (MediaPipe Pose Landmarker; the model files are bundled in `vendor/`)
- Body shape from silhouette widths at the shoulders, waist and hips
- Height from the head-to-foot span after a one-time calibration (Mirror setup)
- Skin depth and undertone from the cheeks; hair color from the top of the head (or "Covered (hijab)", which adds hijab shade advice)
- Adjustable results: every reading can be corrected, and occasion, style and modest-coverage preferences re-rank outfits, colors and shop picks instantly
- A demo scan as a backup in case the camera can't be used
- Works offline after the first visit (service worker caches the scanner)

Privacy: frames are processed in the browser and never saved or uploaded.

v2 is kept unchanged in its own folder; this repo is v3 only.
