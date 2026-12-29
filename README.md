<p align="center"><a href="https://michaelmnorth.github.io/cindervow-showcase/"><img src="img/scenes/title-screen.webp" width="100%" alt="Cindervow. A promise sworn over the last coal of a dying fire."></a></p>

<p align="center"><a href="https://michaelmnorth.github.io/cindervow-showcase/"><img src="img/scenes/choose-your-hero.webp" width="100%" alt="Choose your hero"><br><picture><source media="(prefers-color-scheme: light)" srcset="img/scenes/click-the-picture-light.webp"><img src="img/scenes/click-the-picture.webp" width="100%" alt="Click the picture above to try every hero"></picture></a></p>

<p align="center">
<a href="heroes.md"><b>Heroes and moves</b></a> ·
<a href="ultimates.md"><b>Ultimates</b></a> ·
<a href="combos.md"><b>360 combos</b></a> ·
<a href="levels.md"><b>Levels and bosses</b></a> ·
<a href="progress.md"><b>Progress</b></a> ·
<a href="tools.md"><b>Tools</b></a>
</p>

A cindervow is a promise sworn over the last coal of a dying fire. As long as the coal glows, the promise holds.

A great bell used to light every hearth in the land each evening. Then the king who guarded it swallowed its flame, the bell fell silent, and living ink began to pour out and drown the world. The last fire burns in a small tavern. Ten friends each take a coal from it and swear to carry the fire back to the bell.

Cindervow is a side-view action game that runs in your browser. Pick one of ten heroes, bring three friends along (the computer plays them), and fight through 20 levels in five lands, each with its own boss.

It's still being made. [See what's done and what's next](progress.md).

## Trailer
<!-- TRAILER: made by scripts/showcase/trailer.py. -->
<p align="center"><a href="https://michaelmnorth.github.io/cindervow-showcase/trailer/"><img src="img/scenes/trailer.jpg" width="720" alt="Play the trailer"></a></p>

## In motion
<table>
<tr>
<td align="center" valign="top" width="50%"><img src="img/ultimates/michelangelo.webp" alt="The barbell throw"><br>Michelangelo's ultimate</td>
<td align="center" valign="top" width="50%"><img src="img/ultimates/josh.webp" alt="Call of the Graybeard"><br>Elder Gray Cat's ultimate</td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><img src="img/ultimates/mattel.webp" alt="The Next Level of Calves"><br>Mattle's ultimate</td>
<td align="center" valign="top" width="50%"><img src="img/ultimates/josephine.webp" alt="Double Trouble"><br>Josephine's ultimate</td>
</tr>
</table>

## The heroes
<table>
<tr>
<td align="center" valign="top" width="20%"><a href="heroes.md#michelangelo"><img src="img/moves/walk-michelangelo.webp" height="150" alt="Michelangelo walking"></a><br><b>Michelangelo</b><br>Bell Knight</td>
<td align="center" valign="top" width="20%"><a href="heroes.md#josh"><img src="img/moves/walk-josh.webp" height="150" alt="Elder Gray Cat walking"></a><br><b>Elder Gray Cat</b><br>Astral Sage</td>
<td align="center" valign="top" width="20%"><a href="heroes.md#katie"><img src="img/moves/walk-katie.webp" height="150" alt="Katie walking"></a><br><b>Katie</b><br>Grove Librarian</td>
<td align="center" valign="top" width="20%"><a href="heroes.md#mattel"><img src="img/moves/walk-mattel.webp" height="150" alt="Mattle walking"></a><br><b>Mattle</b><br>Iron Warden</td>
<td align="center" valign="top" width="20%"><a href="heroes.md#ryan"><img src="img/moves/walk-ryan.webp" height="150" alt="Ryan walking"></a><br><b>Ryan</b><br>Blackwake Ranger</td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="heroes.md#bernadette"><img src="img/moves/walk-bernadette.webp" height="150" alt="Bernadette walking"></a><br><b>Bernadette</b><br>Cinder Marshal</td>
<td align="center" valign="top" width="20%"><a href="heroes.md#josephine"><img src="img/moves/walk-josephine.webp" height="150" alt="Josephine walking"></a><br><b>Josephine</b><br>Lantern Witch</td>
<td align="center" valign="top" width="20%"><a href="heroes.md#adam"><img src="img/moves/walk-adam.webp" height="150" alt="Adam walking"></a><br><b>Adam</b><br>Rune Engineer</td>
<td align="center" valign="top" width="20%"><a href="heroes.md#ariel"><img src="img/moves/walk-ariel.webp" height="150" alt="Arielle walking"></a><br><b>Arielle</b><br>Glass Dancer</td>
<td align="center" valign="top" width="20%"><a href="heroes.md#jason"><img src="img/moves/walk-jason.webp" height="150" alt="Jason walking"></a><br><b>Jason</b><br>Gravesong Bard</td>
</tr>
</table>

Click a hero to see every move.

## How it plays
| Key | What it does |
|---|---|
| **WASD** or arrows | move |
| **1 2 3 4** | attacks. Press them in the right order for a combo finisher |
| **Q** and **E** | your two big skills. Use one near enemies and a friend can answer it with a [combo](combos.md) |
| **F** | your [ultimate](ultimates.md), once it's full |
| hold **R** | Best Friends Club: the whole party strikes together |
| **Space** / **Shift** | jump / dash out of danger |

## A look inside
<table>
<tr>
<td align="center" valign="top" width="50%"><img src="img/scenes/ash-colossus.jpg" alt="The Ash Colossus"><br>The Ash Colossus</td>
<td align="center" valign="top" width="50%"><img src="img/scenes/steering-fall.jpg" alt="The steering fall"><br>The steering fall</td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><img src="img/scenes/kings-board.jpg" alt="The King's Board"><br>The King's Board</td>
<td align="center" valign="top" width="50%"><img src="img/scenes/dark-bridge.jpg" alt="The Dark Bridge"><br>The Dark Bridge</td>
</tr>
</table>

[All 20 levels and the bosses](levels.md)

## How we build it
Cindervow has no ready-made game engine behind it. It is our own code, running in a normal browser, and it is made with AI and free tools.

| Part | How it works |
|---|---|
| **Languages** | **JavaScript** for the game, with a little HTML and CSS for the page around it. **Python** for the art, music and film tools |
| **Picture** | The browser's Canvas draws the scene in layers. Drawn moves are played from sheets of finished drawings. WebGL, which uses the graphics card, handles the world map and the moves that do not have their own drawings yet |
| **Rules of the game** | The fight is calculated in 60 fixed steps a second, separate from the picture. The computer plays your three friends |
| **Sound** | The browser's Web Audio. Music is written as code and played by FluidSynth with free instruments. Effects are free samples plus sounds made in code |
| **Drawings** | A gray 3D figure sets the pose, the picture model Qwen-Image-Edit draws the hero, and the motion model Wan 2.2 draws the pictures in between |
| **Finishing** | Our own Python scripts cut the hero out, match the colors, add the edge light and restore the ink look |
| **Films** | The real game is filmed picture by picture in Chrome, then cut with Python and FFmpeg |
| **Checks** | Test programs show every move of all ten heroes and play all 20 levels while pressing keys at random. A separate Claude watches new moves and films with fresh eyes |
| **Working with Claude** | People decide what gets made and what is good enough. Claude writes the code, with one coordinator and separate threads for art, game, levels and films. They all follow the same rulebook |

[Every tool in a list](tools.md)

---
The game can't be played here yet; this page shows how it is coming along. All pictures belong to the makers of Cindervow, please ask before using them.
