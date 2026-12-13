# Every prompt from the video, in order

This is the exact sequence that built the room in `room/`. Paste these into Claude Code in the Claude desktop app (the Code tab), each one in the same session, so Claude keeps the context.

Start in an empty folder.

## 1. Setup

```
download three.js
```

## 2. The one-sentence room

```
use three.js and build me a living room I can walk around in. WASD to walk, mouse to look, and don't let me walk through the furniture.
```

This is the "one sentence" version from the video. It works, but it looks flat. The next three prompts are the three fixes.

## 3. Fix 1: light

```
The light looks flat. Work out how daylight bounces around this room once, save it, and load it with the page. Keep the direct sun live so the shadows stay sharp.
```

## 4. Fix 2: real surfaces

```
Find free CC0 scanned textures for the sofa, floor, walls and table. Show me the list with sizes and licences before you download anything.
```

Read the list it gives you, then:

```
Go with your picks at 1K.
```

## 5. Fix 3: make it check its own work

```
Walk through the room, take screenshots from five spots, and tell me the three things that look most fake. Then fix those.
```

If Claude can't take screenshots on your machine, take five yourself (eye height, around the room), save them in the project as `screenshots/spot-1.jpg` to `spot-5.jpg`, and send:

```
I took five screenshots from around the room for you: screenshots/spot-1.jpg to spot-5.jpg. Look at them, tell me the three things that look most fake, then fix those.
```

After the fixes, take the same five shots again into `screenshots/round2/` and send:

```
Here are the same five spots after your fixes: screenshots/round2/spot-1.jpg to spot-5.jpg. Check them against the first set and fix anything that's still wrong.
```

## 6. Film it

```
Keep this room exactly as it is. Now film it: 15 seconds, 1080p, 30 frames a second, three slow shots, and end on a pull-back through the door. Show me one still from each shot before you render, and check the camera never passes through anything.
```

In the video, the room had no door, so Claude stopped and asked. I picked "add a doorway":

```
(a): add the doorway with a short hallway and re-bake. Show me the three stills first, then wait for me before rendering.
```

The last frame came out mostly black, so:

```
Shots 1 to 3 look good. Fix the hairlines (overlap the walls), and add a dim warm light in the hallway so the last frame isn't mostly black. Re-check the stills yourself, then render it.
```

## 7. Change one thing, film again

```
Make the sofa dark green, then render the film again.
```

That took about a minute. That's the point: once you have the place, every change is one sentence.

## What to expect

- Your room won't match mine exactly. Claude makes different choices each run. The prompts are what matter.
- Claude works for a while on prompts 2, 3 and 6. In the video the whole build was about 30 minutes of Claude working.
- Anything Claude asks you, answer it. It asked first about the missing door, which saved a bad render.
