#!/bin/sh
set -eu
cd "$(dirname "$0")"
app="The Rainwright.app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources"
cp src/Info.plist "$app/Contents/"
cp src/*.icns src/*.html src/*.js src/*.png src/*.jpg "$app/Contents/Resources/"
swiftc -O -module-cache-path "${TMPDIR:-/tmp}/RainModules" src/main.swift -o "$app/Contents/MacOS/Rainwright"
codesign --force --sign - "$app"
codesign --verify --strict --deep "$app"
