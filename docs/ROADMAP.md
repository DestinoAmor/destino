# Development roadmap

## Milestone 0.1 — Playable spatial prototype

- [x] Browser-rendered Three.js world
- [x] Procedural castle massing and grounds
- [x] Orbit and zoom camera
- [x] Keyboard navigation
- [x] Great Hall interior prototype
- [x] Clickable transition between exterior and interior
- [x] Responsive interface shell

## Milestone 0.2 — Spatial quality

- [ ] Establish a consistent architectural reference sheet and scale system
- [ ] Replace primitive massing with modular, detailed castle assets
- [ ] Build connected entrance, foyer, corridors and staircases
- [ ] Add collision and grounded first-person / third-person navigation
- [ ] Add proper doorways and continuous indoor/outdoor transitions
- [ ] Improve physically based materials, lighting and shadows
- [ ] Add loading states and asset streaming

## Milestone 0.3 — First complete interior

- [ ] Great Hall with detailed roof structure, long tables, banners and candles
- [ ] More accurate room proportions and architectural detailing
- [ ] Interactable objects and location labels
- [ ] Ambient audio and subtle environmental animation

## Milestone 0.4+ — Open the castle progressively

- [ ] Grand staircase and main corridors
- [ ] Potions classroom
- [ ] Charms classroom
- [ ] Library
- [ ] Common room
- [ ] Astronomy tower
- [ ] Greenhouses, Black Lake, Forbidden Forest and grounds

## Engineering priorities

1. Keep the world modular; each location should be loadable independently.
2. Use GLB assets for authored models and texture atlases where practical.
3. Use instancing / level of detail for repeated architecture and vegetation.
4. Profile GPU memory and draw calls before expanding the world.
5. Keep navigation and world data separate from visual asset definitions.
