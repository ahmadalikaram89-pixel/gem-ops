# Gem Ops — notes for Claude

## Workflow rules (from the owner)
- Reply in Arabic (Levantine dialect), the way the owner writes.
- **After every merge into `main`**: wait until the Vercel production deployment for that merge commit is `READY`
  (Vercel project `gem-ops`), then give the owner the game link: **https://gem-ops.vercel.app**
  If the deployment failed, say so and show why instead of sending the link.
- Merge only when the owner asks («ادمج»). Before that, push to the working branch and show screenshots of visual changes.

## Project facts
- Static three.js (r128) game. Deployed by Vercel from `main`.
  - `index.html`: page markup, loading screen, error boxes, three.js loader.
  - `css/game.css`: all styles.
  - Game code lives in `src/NN-topic.js` (01-core, 02-scene, 03-world, 04-combat, 05-ui, 06-levels, 07-events,
    08-vehicles, 09-missions, 10-controls, 11-soldiers, 12-menu, 13-tower, 14-fx). **Edit `src/`, never `js/game.js`**, then run
    `node tools/build.js`: it joins them in order into `js/game.js` (one classic script, so function hoisting and
    shared globals work exactly as before). Commit both. `node tools/build.js --check` fails if `js/game.js` is stale.
    `src/` and `tools/` are kept out of Vercel deploys (`.vercelignore`).
  - `lib/GLTFLoader.js`, `lib/SkeletonUtils.js`: three.js r128 add-ons (+ the GLTFLoader.parse wrapper).
  - When you change a `css/`, `js/` or `lib/` file, bump its `?v=` in `index.html` (`/lib` is cached for a week).
- `soldier.glb` = enemies and the level-1 player; `chars/*.glb` = one fighter per level (`CHARS` in `src/11-soldiers.js`).
- `anims.json` = extra clips (Death, Dying, Climb, ClimbTop, ClimbDown), stored in the **soldier's** skeleton frame.
  Fighters get every clip through the world-space retarget in `charFor()`; never copy raw local rotations between skeletons.
- Whenever `anims.json` changes, bump `ANIMS_V` in `src/11-soldiers.js` (then rebuild) (phones cache the JSON for a day),
  and update the matching `<link rel="preload" href="anims.json?v=…">` in `<head>` (the URL must match exactly).
- Mixamo FBX clips use the fighters' bone axes, not the soldier's: convert them to the soldier frame before adding to `anims.json`.
- three.js r128 is self-hosted at `lib/three.min.js` (cdnjs is only a fallback: some players' networks can't reach it,
  which left the game stuck on an empty card). Headless tests just serve the repo; no CDN routing needed.
- An inline script at the top of `<body>` shows uncaught errors in red boxes on screen, to debug on phones.
- All `.glb` models are compressed (EXT_meshopt_compression + WebP textures). `lib/meshopt_decoder.js` decodes them, and a
  `GLTFLoader.parse` wrapper turns every attribute back into Float32 (game code reads model vertices).
  New models: `gltf-transform webp in.glb tmp.glb --quality 85`, then:
  - static models: `gltf-transform meshopt tmp.glb out.glb --level high`
  - skinned models (fighters, soldier, horse) and the train: compress **without** position quantization
    (it changes the bind-pose box that `charFor` uses to scale fighters): reorder + quantize only
    NORMAL/TANGENT/TEXCOORD/WEIGHTS/COLOR, then EXT_meshopt_compression (FILTER method).
- Load order: `<head>` preloads `soldier.glb` and `anims.json`; ground/stone/wood/rock/bark textures wait in `afterCore()` until
  the soldier is ready (`coreReady()`), so the start screen is ready sooner on slow networks.
