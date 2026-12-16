# Akshita's Birthday Wonderland

A first interactive 3D birthday-room prototype built with React, Vite, Three.js and React Three Fiber.

## Run it

1. Install Node.js (18+ recommended).
2. Open this folder in Codex or a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite.

## Current interactions

- Drag to orbit around the birthday room; scroll/pinch to zoom.
- Tap the gift boxes for surprise panels.
- Tap the framed photo or memory gift for the memory panel.
- Tap the cake to open the candle-blowing celebration.
- The wish-card panel contains a starter message that can be personalised.

## Notes for the next iteration

- `public/akshita-reference.png` is the supplied photo, used in the room's photo frame and memory panel.
- The centre character is currently a simple stylised 3D placeholder, not a likeness-accurate avatar. Replace it with a custom GLB/GLTF character model based on the supplied reference photo for the next visual upgrade.
- Add real family photos and captions in `src/main.jsx` when ready.
- Sound is currently a UI toggle placeholder; add music/audio after selecting a track.
