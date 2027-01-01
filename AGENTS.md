# Hug & Stitch — development guide

This repository is the real Tilt & Roll / Hug & Stitch game, deployed on GitHub Pages. Do not confuse it with another game repository. Public play URL: https://nonoremorse32.github.io/Tilt-and-Roll/

## Low-time Chat/GitHub workflow (preferred for small and medium updates)

Read [docs/CHAT_UPDATES.md](docs/CHAT_UPDATES.md) first. The compact update system is specifically for working through the GitHub connector without a local coding environment. Do not re-download the entire project or edit generated bundles. Read the latest main commit and only the source ranges you need. Submit one compact JSON request to the `chat-inbox` branch, not main. For an ordinary user-authorized game update, set `publish: true` so GitHub tests, builds, saves a candidate branch, fast-forwards main only if unchanged, and dispatches the Pages release automatically. Set `publish: false` (or omit it) when the user wants only a candidate or backup. Wait for the separate Pages deployment to finish successfully. If Chat is interrupted, the workflow keeps going independently. Never report a queued or merely committed change as live.

If a patch fails, read its failure log, correct the specific anchor or implementation, and resubmit against current main. Do not remove or weaken tests to get a green build. For large changes, create a development branch and work in coherent commits. Preserve a known-good main. If time ends, the request and candidate remain in GitHub, and authorized publication continues on GitHub Actions.

## Game code map

- `src/entry.js` routes game, shop, boss and title; `src/game.js` handles the core run loop; `src/rig.mjs` contains ragdoll collision/limbs; `src/course.mjs`, `src/store.mjs`, `src/carnival.mjs` handle level generation. `src/run-pickups.mjs` and `src/collection.mjs` handle reward and collection logic.
- `src/carnival-world.mjs` and `src/carnival-polish.mjs` are carnival scenery; `src/pinball-boss.js` is Mission 2 boss. `src/daycare.js` / `src/daycare-world.mjs` are isolated Mission 3 preview, currently not part of campaign.
- `src/home.js`, `src/business.mjs`, `src/shop-orders.mjs`, `src/packing.mjs`, `src/personal-shelf.mjs` are shop simulation, crafting, inventory, team swaps. `src/furnishings.mjs`, `src/furniture-models.mjs`, `src/dollhouse.mjs`, `src/shop-plush.mjs` hold reusable 3D art.
- `src/title-physics.mjs`, `src/title-ragdolls.mjs`, `dist/title.js`, `dist/title.css` are title playground; `dist/motion.js` is iOS tilt access and touch fallback. `dist/story.js`, `dist/story.css`, `src/haunt.mjs` are story.
- `src/check.mjs` is the existing broad regression suite. `src/build.sh` runs it and builds both bundles. GitHub Actions produces the generated JavaScript; never rewrite minified `dist/game.js` or `dist/daycare.js`.

## Design boundaries

iPhone-first, simple controls, playful 3D objects, cozy pastel handmade plush art with gradually unsettling horror. Mission 1 store; Mission 2 carnival/arcade; Mission 3 Little Sprouts daycare in separate preview. Do not prematurely reveal the missing children/mascot twist. Mr. Floppy has consistent ears/bow and a whole mismatched brown bear right arm. Preserve shop, tutorial, party, save and motion permission flows. Keep title screen interactions responsive and nonblocking. Do not change the stable campaign to accommodate a preview. Keep UI minimal and test mode hidden; the client-side test password is not true security.

Avoid broad rewrites. Add one meaningful test for each new system during full development. Never claim iPhone validation from a desktop or automated build alone.
