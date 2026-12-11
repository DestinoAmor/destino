# Hogwarts — The Living Castle

A browser-based, fan-made 3D exploration prototype inspired by the idea of a living magical school. The long-term goal is a connected, explorable castle and grounds, with interiors opened progressively.

## Current prototype (0.1.0)

- Procedurally generated 3D castle silhouette, grounds, courtyard, lake and surrounding trees.
- Orbit camera: drag to look around, wheel to zoom.
- Keyboard movement: WASD or arrow keys.
- Click the glowing entrance portal to enter the Great Hall.
- Click the golden door inside the hall to return outside.
- Location panel and simple place navigation.

> This is an early procedural-art prototype, not a film-accurate Hogwarts reconstruction. Detailed bespoke architecture, authentic room layouts, optimized assets, collision, sound, and additional interiors remain planned work.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```bash
npm run build
npm run preview
```

## Controls

| Input | Action |
|---|---|
| Left mouse drag | Orbit camera |
| Mouse wheel | Zoom |
| W / A / S / D | Move |
| Arrow keys | Move |
| Click entrance portal | Enter the Great Hall |
| Click gold door | Return to the grounds |

## Roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md).

## Project structure

- `src/main.js` — Three.js scene, procedural geometry, navigation and controls.
- `src/style.css` — responsive cinematic interface.
- `index.html` — application shell.

## Rights and attribution

This is an unofficial fan-made project and is not affiliated with or endorsed by Warner Bros., J.K. Rowling, or the rights holders of the Harry Potter franchise. Any future third-party models, textures, audio, or other assets must be original or properly licensed. Do not redistribute copyrighted film/game assets without permission.
