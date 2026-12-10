# THRESHOLD — Episode 2 "Tether" (CC working folder)

A hyper-realistic short, 16:9 at 1920×1080, 24 fps, full frame with no letterbox. It runs **53 shots / 3:27**. Timing and cameras come from `threshold_ep2_tether_previs.blend`.

## Story beats
1. **Workshop (S01–S15).** Miles records a log on his action cams. He sets the camcorder on its tripod, anchors the orange tether rope to the pad-eye on the door jamb, clips it to his harness and shows off the new padlock. Then he pulls his goggles down, throws the power switch and opens the portal door.
2. **Cavern (S16–S35).** He enters the bioluminescent crystal cavern and padlocks the door behind him. A crystal reacts to his touch, and he sits down to sketch it. Something rumbles. The tall insect creature watches him from the crystals. A baby creature climbs into his pocket without him noticing. A spire cracks and crashes down, and he hauls himself back along the rope.
3. **Escape (S36–S43).** The door shudders in the empty workshop. In the dust he fumbles the key, wrenches the padlock off, bursts back through, slams the door and throws the deadbolt.
4. **Aftermath (S44–S52).** He laughs on the floor, then logs the results into the camcorder: "Recommend going back tomorrow." The camcorder clicks off. Smash cut: the baby peeks out of his pocket and chirps.

## Folder
| Path | What |
|---|---|
| `previs_frames/` | One layout render per shot from the previs blend (Cycles), plus `shot_table.json` with frames, cameras, lenses and cue lines |
| `references/` | Character sheets (Miles, insect creature, baby) and prop refs (action cam, chest mount, camcorder, carabiner, pad-eye, rope) |
| `pipeline/shots_data.py` | Per-shot action, first frame, dialogue, SFX and refs, plus the character, environment and camera "locks" |
| `pipeline/build_prompts.py` | Builds `shots.json` and `shot_prompts.md` from the data and the previs timing |
| `shots.json` / `shot_prompts.md` | A **keyframe** prompt and a **motion** prompt for every shot |

## Pipeline
1. **Layout.** Render each previs shot (done) so the AI pass keeps your blocking, framing and lenses.
2. **Hyper-real keyframes.** An image-edit model takes the previs frame and the character/prop sheets and returns a photoreal still, one per shot. These are cheap, so the look and Miles' face get locked here before any video money is spent.
3. **Motion.** Image-to-video (Seedance 2.5) runs from each approved still with the motion prompt. It generates native audio for dialogue and SFX, and music is suppressed.
4. **Edit.** Trim each clip to its previs length, conform to the previs timeline and add the camcorder OSD and notebook handwriting in post. The model can't render that text reliably. Then score, mix and export a 1080p master.

Three camera looks are kept consistent:
- **Action cam** (chest/selfie): 14 mm ultra-wide with body or arm wobble.
- **Prosumer camcorder** (tripod): 30 mm, Rec.709 video look, locked off.
- **Cinematic off-rig** (85–135 mm creature/baby shots and the 50 mm over-the-camcorder shot): shallow depth of field.

## Cost estimate (Seedance 2.5 on fal, token-priced)
The clip minimum is 4 s, so generating all shots totals about **252 s** of video.

| Pass | Approx. |
|---|---|
| Keyframes (53 × ~$0.15) | ~$8 |
| Video at 720p (~$0.46/s) | ~$117 |
| Video at 1080p (~$1.04/s) | ~$262 |
| Retakes (budget +30–50 %) | +$35–130 |

## Sources
- `docs/Threshold_Episode_2_Tether_V3.docx` (script, plain-text copy in `docs/script_V3.txt`) supplies the full dialogue.
- `docs/Threshold_Ep_2_Tether_V5_Shot_List.xlsx` supplies the per-shot lighting and camera notes.
- The previs blend's review pass 1 (Dec 9) supplies the shot structure. It is newer than V5: S45 is merged into S44, S47 is split into S47A (tripod CU) and S47B (notepad insert), S49 is cut, S50 is shot from behind the camcorder, S35 is a chest cam shot, S22 is a selfie CU and S17 is voice only.
- The rope is **orange** to match your reference images and the blend's rope material. The script says safety-yellow paracord.

## Open items
- **Camcorder OSD.** Should a REC dot or timecode appear on the tripod shots? The V5 sheet marks it optional. If wanted, it goes in during post.
