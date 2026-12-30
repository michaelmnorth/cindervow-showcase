# How it is made

[Front page](README.md) · [Heroes](heroes.md) · [Ultimates](ultimates.md) · [Art](art.md) · [Before and after](before-after.md) · [Combos](combos.md) · [Levels and bosses](levels.md) · [Progress](progress.md) · [Tools](tools.md)

Cindervow is made with AI and free tools: Claude writes the code, free picture models draw, and Python scripts finish every drawing.

## Drawing
| Step | Tool |
|---|---|
| Setting the pose | a gray 3D figure in [three.js](https://threejs.org), only as a guide |
| Key drawings | [Qwen-Image-Edit](https://huggingface.co/Qwen/Qwen-Image-Edit-2511), a free picture model |
| The drawings in between | [Wan 2.2](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B), a free model for motion |
| Icons and paintings | [Qwen-Image](https://huggingface.co/Qwen/Qwen-Image-2512) |
| Running these models | ComfyUI |
| Cutting out, colors, edge light, weapons, ink look | Python scripts with Pillow, NumPy, OpenCV and SciPy |
| Enlarging painted places | Real-ESRGAN |

## The game
| Part | Tool |
|---|---|
| Code | JavaScript in the browser, Python for the tools around it |
| Picture and sound | the browser's Canvas, WebGL and Web Audio |
| Music | written as code, played by FluidSynth with the free FluidR3 instruments |
| Sound effects | free samples from [Kenney](https://kenney.nl), plus sounds made in code |

## Films and checks
| Part | Tool |
|---|---|
| Trailer and clips | the real game, filmed picture by picture in Chrome with Puppeteer, put together with FFmpeg |
| Reviewing | a second Claude watches new moves and films with fresh eyes |
| Testing | a computer plays all 20 levels and presses keys at random |
| This page | GitHub and GitHub Pages |
