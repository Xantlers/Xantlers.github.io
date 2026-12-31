# Tooth.Horse

The home page for Tooth.Horse. Tools and Games open on the page to show their apps. The three line menu beside the title has search and links to the Tools, Games, About and Feedback pages.

To add an app, copy one of the `<a>` lines near the bottom of `index.html` into Tools or Games, then change its link, picture, name and description. Pictures are 800 by 600. Add the app to the list at the top of `menu.js` as well: search and the Tools and Games pages read that list.

The menu is `menu.js`. A page shows it with `<burger-menu></burger-menu>` and that script. Sudoku, Blackjack, Hold'em, Chess, Stripes and Pinstripes have it too. ZebrArp, TABulator, Moonrise and BUTTER do not. `page.css` is the look of the Tools, Games and About pages. The About page, `about/index.html`, is filler for now.

The sudoku game is `sudoku/index.html`. It is one file with no libraries, and it saves the game in the player's browser. The blackjack game, `blackjack/index.html`, the hold'em game, `holdem/index.html`, and the chess game, `chess/index.html`, work the same way.

The drone synth, ZebrArp, is `zebrarp/index.html`, also one file with no libraries. Its sound is made in the page, and it saves the knob settings and the sequencer's notes in the player's browser. The sequencer, delay, shimmer, reverb, EQ and patch bay are only in this web version, not in the plugin. Its Patches button saves whole sounds in the player's browser and exports and imports them as `.zebrarp.json` files. To add an effect to the patch bay, add its sound to `makeRack`, a line to `MODULES`, and its knobs to `SECTIONS`. Its Plug-in button asks for Windows or Mac; that popup is in `menu.js`. The downloads, `zebrarp/ZebrArp-windows.zip` and `zebrarp/ZebrArp-mac.zip`, are copies of the newest release from [Xantlers/ZebrArp](https://github.com/Xantlers/ZebrArp/releases).

The zebra and giraffe pattern maker is `stripes/index.html`, also one file with no libraries. The browser's graphics chip draws the pattern (WebGL 2), and the PNG is the same drawing at full size. The SVG is that drawing traced into curves. It saves the settings in the player's browser.

The hot rod pinstripe maker is `pinstripes/index.html`, also one file with no libraries. A seed of 16 letters and numbers, as in Stripes, picks the lines, and the PNG and SVG downloads are the same drawing at full size. It saves the settings in the player's browser.

Horse Weather LITE is `horse-weather/index.html`, in beta and open to everyone. The file is the whole app, so don't edit it here. It is made by `tools/site.py` in the private Xantlers/horse-weather repo. It saves the horses in the player's browser.

The flying game, BUTTER, is `butter/index.html`, in closed beta. The file is the whole game, encrypted behind a password page, so don't edit it here. It is made by `tools/beta.py` in the private Xantlers/butter repo, and `tools/site.py` there makes an open one. It saves stars and settings in the player's browser. Its More games button goes to the Games page.

The feedback page is `feedback/index.html`. Web3Forms emails its comments. When you add an app, add its name to the dropdown there too.
