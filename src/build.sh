set -e
cd "$(dirname "$0")"
node check.mjs
npx --no-install esbuild game.js --bundle --minify --outfile=../dist/game.js
