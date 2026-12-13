# Magnanimous audio · first playthrough

The title starts on the first click or key press. Open Settings from the title to hear it before beginning. Enable **Music during play** to alternate The Long Road and After the Vote during the campaign. This preference is stored in the browser alongside the independent music, interface and master levels.

## Source and reuse

The author supplied `folha2.mp4` for the paper sound. The cleaned page turn is stored as `sfx/document-open.ogg` in stereo at 48 kHz. The other nine cues were synthesized for Project Magnanimous on 8 December 2026 using the score and effects in `tools/render-audio.py`.

## Rebuild

From the project directory with Python and numpy, scipy and soundfile installed, run `python tools/render-audio.py`. This replaces the nine synthesized exports and creates 24-bit WAV masters under artifacts/audio-masters. It leaves the page recording intact. Back up any custom edits first. Run `npm run build` to refresh the playable copy.
