# Tilt & Roll

Version 13 of the stuffed animal tilt game. The original test level is preserved in this snapshot.

## Play locally

Run `python3 -m http.server 8000 --directory dist` from the repository root and open http://localhost:8000. Use HTTPS on a phone for motion controls.

## Development

Edit the source in `src/`. Run `npm ci --prefix src` and then `sh src/build.sh` to check and rebuild the game. Commit the updated bundle in `dist/` with source changes.

The live site is published separately. The Sites project configuration is excluded from this public copy.
