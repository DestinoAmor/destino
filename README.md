# Hogwarts — The Living Castle

A browser-based, fan-made 3D exploration prototype. The goal is a large, connected magical-school environment that can be explored from aerial views down to individual rooms.

## Current prototype (0.2.0 — visual exterior pass)

- Procedural castle massing with a more layered silhouette, roofline crenellations, spires, buttresses and illuminated lancet windows.
- Courtyard flagstones, central fountain, lanterns, surrounding hills, lake and a stone bridge.
- Great Hall interior prototype with long tables, floating-candle-like lights and chandeliers.
- Mouse orbit and wheel zoom; WASD / arrow-key camera movement.
- Click the glowing entrance portal to enter the Great Hall; click the gold door to return.
- Location navigation panel.

> This is still an early procedural blockout, not a photorealistic or film-accurate Hogwarts reconstruction. The next major step is replacing primitive forms with authored architectural modules and adding proper walkable connections, collision, sound and more interiors.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Controls

| Input | Action |
|---|---|
| Left mouse drag | Orbit camera |
| Mouse wheel | Zoom |
| W / A / S / D | Move camera |
| Arrow keys | Move camera |
| Click entrance portal | Enter the Great Hall |
| Click gold door | Return to the grounds |

## Roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md).

## Project structure

- `src/main.js` — Three.js scene, procedural geometry, navigation and controls.
- `src/style.css` — responsive cinematic interface.
- `index.html` — application shell.

## Rights and attribution

This is an unofficial fan-made project and is not affiliated with or endorsed by Warner Bros., J.K. Rowling, or the rights holders of the Harry Potter franchise. All future third-party models, textures, audio and other assets must be original or properly licensed. Do not redistribute copyrighted film/game assets without permission.
