# Claude + Three.js starter room

The living room from the video "Claude + Three.js: Make INSANE 3D Worlds AND Videos", plus every prompt that built it.

- `PROMPTS.md`: the exact prompts, in order. Start here if you want to build it yourself.
- `room/`: the finished room (green sofa version), ready to walk around in and film.

## What you need

- Node.js 20 or newer (https://nodejs.org)
- Python 3 (already on most Macs), for the local web server
- Google Chrome, to render the film
- To build it yourself with the prompts: Claude Code in the Claude desktop app, on a paid Claude plan

## Walk around in it

```
cd room
npm install
npm start
```

Open http://localhost:5173 and click into the page.
WASD to walk, mouse to look. You can't walk through the furniture.

## Film it

The film is three slow shots, 15 seconds, 1080p at 30 fps, ending on a pull-back through the door.

1. In one terminal, from `room/`: `node film-server.js frames`
2. Open http://127.0.0.1:5174/film.html in Chrome (headless works too). It renders every frame into `frames/`, then the server stops.
3. Turn the frames into a video:

```
ffmpeg -framerate 30 -i frames/frame-%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 17 living-room.mp4
```

To preview single frames only, add `?frames=75,225,330` to the film URL.

## Change it

Easiest: open the `room` folder in Claude Code and ask, for example "make the sofa dark green, then render the film again".

- Room layout and furniture: `room.js`
- Camera shots: `shots.js`
- Baked bounce light: `bounce.bin`. Run `npm run bake` after you move walls or big furniture.
- Checks: `npm test` makes sure you can't walk through furniture and the camera never passes through anything.

## Credits

Textures are CC0 scans from Poly Haven (https://polyhaven.com). They're free for any use, including paid work.
The room code was written by Claude (Anthropic) in Claude Code. You're free to use and change it.

## Want the full house?

The full house, with every room and the film camera already set up, is in the vault inside AI Agents That Work:
https://skool.com/ai-incubator-pro/
