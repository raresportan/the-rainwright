set -eu
ditto 'The Rainwright.app' Verify.app
swiftc -D TEST -module-cache-path "${TMPDIR:-/tmp}/RainModules" src/main.swift -o testbin
cp testbin Verify.app/Contents/MacOS/Rainwright
cat src/game.js qa > Verify.app/Contents/Resources/game.js
codesign --force --sign - Verify.app
Verify.app/Contents/MacOS/Rainwright
