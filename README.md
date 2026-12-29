# The Rainwright

[Play in browser](https://raresportan.github.io/the-rainwright/)

A point-and-click adventure game with etched, storybook art: explore docks, a glass orchard and a sky mill to bring back the rain.

![The Rainwright gameplay screenshot](Gameplay.png)

## Install for offline play

Open [the browser game](https://raresportan.github.io/the-rainwright/) while online. Use the install option in Chrome or Edge, or **File → Add to Dock** in Safari on Mac. Open the installed game once while online. When **Ready to play offline** appears, you can launch it without a connection.

Open The Rainwright.app on macOS and click the illustrated cover. The game runs offline. Click on scenery to walk and on objects to interact. Items are used automatically at the right place. Progress is saved on this device after actions.

* J opens the field notebook. Turn pages with the arrows and choose Travel here to revisit a place. Look for a luminous paper moth in each location. Collect all four to change the homecoming.
* H or the light bulb offers help. The dew scales hint responds to the current jar levels.
* M or the music note toggles sound. The flower song also plays visually.
* Escape dismisses a close-up or leaves the clock room. Control-Command-F toggles full screen in the Mac app.

After the ending, the notebook lets you revisit locations or replay the homecoming. To return to the ending after travelling, revisit the sky mill and pull the lever. Begin again resets this adventure.

## Building locally

Run sh build.sh in this folder on macOS with the command line tools. The app includes the finished scenery and generates its music at runtime. To regenerate the plates optionally run sh render.sh with @napi-rs/canvas installed in Node and Pillow, NumPy and SciPy installed in Python 3.

The native automated playthrough can be run with sh test.sh in a separate writable copy of the project. Its test app uses a temporary session and leaves game saves alone.
