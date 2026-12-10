# Trial pass: S02, S16, S28 (WaveSpeed)

**Cost:** $6.06 (WaveSpeed balance went from $24.02 to $17.95)

| Step | Model | Settings |
|---|---|---|
| Keyframes | `google/nano-banana-3/edit` | previs frame + reference sheets, 2K, 16:9 |
| Motion | `bytedance/seedance-2.5/image-to-video` | 720p, 24 fps, native audio, 8 s / 5 s / 5 s |

`Threshold_EP2_trial_reel.mp4` joins the three clips in order (18 s, 1280x720).

## Review
- **S02 (selfie log):** Miles matches the character sheet and stays consistent for the full 8 s. The workshop layout follows the previs and the light is warm tungsten. The audio has speech in the line's rhythm; the exact wording still needs a listen.
- **S16 (cavern reveal):** The scale, crystal glow and drifting motes work. The orange rope at the bottom of frame comes out as an upside-down V, like tripod legs. Fix: retake with "one single rope lying flat on the floor", or leave the rope out of this shot.
- **S28 (creature, 135 mm):** The creature design holds, with subtle breathing and antenna motion, and Miles is small by the door. The camera drifts slightly where it should be locked off. The creature reads a little "costume-like"; asking for "wet chitin, organic micro-detail" may help.

## Notes for the full run
- Upload every input through `create_upload`. Outputs come back on `d2h7xmz5gqybh9.cloudfront.net`, which is allowed in the `opus-video-prompts` environment.
- Name the role of each attached image in the prompt (image 1 = layout, image 2 = character sheet, ...). Without that, the model blends them.
- Say "the placeholder blockout shapes are to be replaced" in the prompt. Previs placeholders, such as the chest-gear box in S02, otherwise leak into the frame.

## Door design change (after the trial)
The portal door now has a **coil box bolted to the door**: a dark steel enclosure, with copper windings visible through its vents. It no longer has coils wrapped around the frame. When the switch is thrown (S14), a thin cold-blue glow appears in the gap between door and frame, runs around the edge, then vanishes. The S02 trial still shows the old wrapped-coil door, so redo it in the full run.

## Cavern-side door change
On the cavern side the oak door is **embedded flush in a rough basalt rock wall**. Its knob and deadbolt are on the left. Beside them a hinged steel hasp latch swings over a stainless U-shaped loop (pad-eye plate) bolted into the frame, and the padlock goes through that loop. `REF_PadEye_Plate.png` is now attached to S19, S20, S28 and S37–S40. The S28 trial still shows a free-standing door, so it needs redoing.

The blend links `REF_Door_And_Workshop.png` and `REF_Tether_Rope_Carabiner_PadEye.png` on the author's PC, but neither file is packed in the .blend. Upload them to `references/` to attach them as well.

## Full stills pass (53 shots, Nano Banana 3 on WaveSpeed)
All 53 keyframes generated at 2K, saved as 1920x1080 JPG in `keyframes/`; source URLs in `pipeline/still_results.tsv`.
Cost about $3.90 (balance 17.95 -> 14.05, includes two failed calls from mistyped reference links, re-run).
Flags to review before video: S11 (notebook rendered as a smartphone), S09 (fluorescent tubes instead of warm tungsten), S10/S12/S47A/S48 (chest-gear placeholder turned into a bulky steel rig), S13 (power lever reads as a plain latch), S27/S35 (cavern door looks like dark metal rather than oak).
