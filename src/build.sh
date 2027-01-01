set -e
cd "$(dirname "$0")"
node check.mjs
npx --no-install esbuild entry.js --bundle --minify --outfile=../dist/game.js


npx --no-install esbuild daycare.js --bundle --minify --outfile=../dist/daycare.js
