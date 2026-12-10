"""Build shots.json + shot_prompts.md from shots_data.py and previs_frames/shot_table.json."""
import json, math, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import shots_data as D

table = {t["shot"]: t for t in json.load(open(os.path.join(ROOT, "previs_frames", "shot_table.json")))}
out = []
for sh in D.SHOTS:
    t = table[sh["shot"]]
    env = D.WORKSHOP if sh["env"] == "workshop" else D.CAVERN
    people = []
    txt = (sh["action"] + sh["still"]).lower()
    if "miles" in txt or "his " in txt or "hand" in txt: people.append(D.MILES + "; " + D.MILES_GEAR)
    if "creature" in txt and "baby" not in txt: people.append("The creature: " + D.CREATURE)
    if "baby" in txt: people.append("The baby creature: " + D.BABY)
    if "rope" in txt: people.append("Rope: " + D.ROPE)
    if "padlock" in txt: people.append("Padlock: " + D.PADLOCK)
    n = int(sh["shot"].lstrip("S").rstrip("AB"))
    if 7 <= n <= 43 and "miles" in txt: people.append("He wears an " + D.DUFFEL)
    cast = " ".join(p + "." for p in people)
    keyframe = (f"Turn this previs layout frame into a single hyper-realistic film still. Keep the exact camera position, "
                f"framing, lens and composition of the layout; replace every blockout with real materials. "
                f"Frame: {sh['still']}. Lighting: {sh['light']}. Setting: {env}. {cast} Match the attached character and prop sheets exactly. "
                f"{D.CAM[sh['look']]}. {D.STYLE}. {D.FORMAT}.")
    gen_s = max(4, math.ceil(t["seconds"]))
    audio = []
    if sh["line"]:
        audio.append("Dialogue, spoken once, exactly: \"" + sh["line"].split(": ", 1)[-1] + "\"")
    if sh["sfx"]: audio.append("Sound: " + sh["sfx"])
    audio.append("no music, no score")
    motion = (f"{sh['action']} Lighting: {sh['light']}. {D.CAM[sh['look']]}. Keep Miles' face, hair, clothes and gear identical to the first frame. "
              f"Real-world physics and weight. {D.STYLE}. Audio: " + "; ".join(audio) + ".")
    out.append(dict(shot=sh["shot"], title=t["title"], camera=t["camera"], lens_mm=t["lens"],
                    frames=[t["start"], t["end"]], seconds=t["seconds"], generate_seconds=gen_s,
                    previs_frame=f"previs_frames/{sh['shot']}.jpg", refs=sh["refs"], dialogue=sh["line"], sfx=sh["sfx"], light=sh["light"],
                    keyframe_prompt=keyframe, motion_prompt=motion))
json.dump(out, open(os.path.join(ROOT, "shots.json"), "w"), indent=1)

md = ["# THRESHOLD - Episode 2 \"Tether\" - Shot prompts", "",
      f"{len(out)} shots - {sum(o['seconds'] for o in out):.0f} s cut length - {D.FORMAT}.", "",
      "Each shot has two prompts: **Keyframe** (image edit: previs frame + reference sheets -> hyper-real still) and "
      "**Motion** (image-to-video from that still). Generated clips are trimmed to the cut length in the edit.", ""]
for o in out:
    md += [f"## {o['shot']} - {o['title'].split(' ',1)[1]}  ({o['seconds']} s, {o['camera']}, {o['lens_mm']:.0f} mm)", "",
           f"![{o['shot']} previs]({o['previs_frame']})", "",
           f"- Dialogue: {o['dialogue'] or '-'}", f"- Lighting: {o['light']}", f"- SFX: {o['sfx'] or '-'}", f"- Refs: {', '.join(o['refs']) or '-'}",
           f"- Generate: {o['generate_seconds']} s, trim to {o['seconds']} s", "",
           "**Keyframe**", "", "```text", o["keyframe_prompt"], "```", "", "**Motion**", "", "```text", o["motion_prompt"], "```", ""]
open(os.path.join(ROOT, "shot_prompts.md"), "w").write("\n".join(md))
print(len(out), "shots written")
