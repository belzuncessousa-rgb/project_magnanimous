# Magnanimous audio · first playthrough

The title starts on the first click or key press. Open Settings from the title to hear it before beginning. Enable **Music during play** to alternate The Long Road and After the Vote during the campaign. This preference is stored in the browser alongside the independent music, interface and master levels.

## Source and reuse

Composed and synthesized for Project Magnanimous by ChatGPT on 8 December 2026. All ten recordings are built entirely from original note sequences, mathematical oscillators, filtered noise and synthesized room reflections in tools/render-audio.py. No DayZ recordings, external samples, downloaded music or third-party sound libraries are included. The script contains the score, sound design, envelopes and mix. No external recording license or sample attribution is needed for these files.

## Rebuild

From the narrative directory with Python and numpy, scipy and soundfile installed, run `python tools/render-audio.py`. This replaces all ten exports and creates 24-bit WAV masters under artifacts/audio-masters. Back up any custom edits first. Run `npm run build` to refresh the playable copy. The game loads stereo 44.1 kHz Ogg Vorbis files from music/ and sfx/. To audition a different recording you have rights to, replace the matching Ogg file and rebuild. Use a natural ending for campaign cues and smooth loop points for the title.
