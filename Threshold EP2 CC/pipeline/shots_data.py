"""THRESHOLD EP2 'TETHER' - per-shot data for the hyper-real generation pass.

Source of truth for timing/cameras: threshold_ep2_tether_previs.blend (timeline markers +
EP2_Blocking.py notes + EP2_README review pass 1). Run build_prompts.py to regenerate
shots.json and shot_prompts.md from this file.

Each shot: action (what happens), still (what the first frame shows), line (dialogue as
written in the previs markers; "..." = shortened in the blend, full line still needed),
sfx (diegetic sound), refs (which reference sheets to attach).
"""

FORMAT = "16:9, 1920x1080 full frame, no letterbox, no black bars, 24 fps"

# ----------------------------------------------------------------- character / prop locks
MILES = ("Miles: East Asian man, late 20s, lean build, messy jet-black hair (#2B1F17), dark brown eyes, "
         "light warm skin (#D6A98C) with natural pores and a few days of stubble; brass-rimmed welding goggles "
         "with a bright orange strap (#FF6A00) pushed up on his forehead; dark green-and-black plaid flannel shirt (#2F4F3E) "
         "open over a heather-grey crew-neck tee (#9A9A9A), sleeves rolled to the forearm; worn faded blue jeans (#6B84A3) "
         "with a brown leather belt; scuffed tan leather work boots")
MILES_GEAR = ("black nylon climbing harness belt with a black anodized key-lock carabiner at the hip, "
              "small black unbranded action camera on a black elastic chest-harness mount, "
              "matching action camera on a black telescoping selfie stick in his right hand, "
              "a brass key on a black cord around his neck, a small black field notebook in his chest pocket")
DUFFEL = "olive canvas duffel bag slung across his back"
CREATURE = ("tall gaunt insectoid humanoid, about 2.3 m: charcoal-black chitin shell (#1C1A24), overlapping matte violet "
            "armour plates on chest, shoulders and abdomen (#3A2E52) with thin steel-blue edge sheen (#2F6FA6), "
            "glowing pale-cyan crystal growths (#7FD6EA) studding the shoulders and running down the spine, "
            "dusty taupe membrane at the joints (#6E6457), huge glossy black compound eyes (#0B0A0F), two long antennae, "
            "a second pair of small folded arms under the chest, digitigrade legs with hooked claws")
BABY = ("palm-sized baby of the same insect species: oversized round violet head, enormous glossy dark-brown eyes, "
        "two short stubby antennae, small soft violet-and-taupe segmented body, tiny pale-cyan crystal nubs on the shoulders "
        "and back, thin dark blue-violet legs with little hooked feet; curious, not scary")
ROPE = "bright orange kernmantle climbing rope with a tan diamond weave, yellow heat-shrink at the eye splice"
PADLOCK = "heavy brass-and-steel padlock"

# ----------------------------------------------------------------- environments
WORKSHOP = ("Miles' garage workshop at night: corrugated galvanised tin walls, bare concrete floor, warm tungsten practical bulbs and a hanging "
            "overhead bulb giving amber pools of light with deep shadows, pegboard with tools, steel drawer cabinet, cardboard boxes and crates, "
            "a corkboard with pinned prints of alien skies and handwritten notes on the right wall, coiled cables, a small side table with an old laptop beside the door; "
            "along the left wall (usually out of view) a long wooden workbench with a desk lamp, a pegboard of tools and shelves of paint cans; at the far wall the portal door: a plain oak interior door fitted with homemade coil boxes attached to its frame - small dark steel enclosures on both jambs and at the top corners, with analog meter faces and little green indicator LEDs, copper windings inside, a cable running down the left jamb to a heavy wall switch; when it is off, nothing glows; "
            "a stainless pad-eye plate bolted to the left door jamb anchors the orange tether rope with a black carabiner; "
            "a black prosumer camcorder on a tripod faces the door")
CAVERN = ("vast crystal cavern on the other side of the door: dark basalt rock dome, glassy black floor dusted with grit, "
          "forests of bioluminescent crystal clusters in cyan-tipped (#7FD6EA), deep blue, indigo and violet, "
          "slowly drifting glowing spore motes, low volumetric haze catching the crystal light, "
          "the way home: the same oak door embedded flush in a rough, jagged basalt rock wall - no house, no wall around it, just the door set into raw stone; its cavern face shows the knob and deadbolt on the LEFT and, beside them, a hinged steel hasp latch that swings over a stainless steel U-shaped loop (pad-eye plate) bolted into the rock-side frame; the padlock goes through that metal loop")

# ----------------------------------------------------------------- camera looks
CAM = {
    "selfie": ("shot on a small action camera on a selfie stick: 14 mm ultra-wide, mild barrel distortion, deep focus, "
               "handheld arm-length wobble, auto-exposure breathing, slightly crushed shadows, natural sensor noise"),
    "chest":  ("shot on a chest-mounted action camera, first-person POV from sternum height: 14 mm ultra-wide, mild barrel distortion, "
               "his own hands and forearms entering frame from the bottom, body-motion bob with each step, rolling-shutter wobble on fast moves"),
    "tripod": ("shot on a locked-off prosumer camcorder on a tripod: 30 mm equivalent, softer consumer-video image with light noise, Rec.709, slight edge sharpening, "
               "fixed exposure, deep focus, static frame"),
    "offrig": ("cinematic film camera, large-format sensor, shallow depth of field, gentle film grain, anamorphic-free spherical lens"),
}

STYLE = ("hyper-realistic live-action footage, photoreal skin, fabric and material detail, physically accurate light, "
         "true-to-life scale and gravity, no CGI or cartoon look, no on-screen text, no subtitles, no logos, no watermarks, "
         "no letterbox bars")

# refs keys -> files in ../references
R_MILES, R_CRE, R_BABY = "CHAR_Miles_Sheet.webp", "CHAR_InsectCreature_Sheet.webp", "CHAR_BabyCreature_Sheet.webp"
R_CAM, R_HARN, R_CARA = "REF_ActionCam_ChestSelfie.webp", "REF_ChestHarness_Mount.png", "REF_Carabiner_BlackKeylock.png"
R_PAD, R_ROPE, R_ROPE2 = "REF_PadEye_Plate.png", "REF_Rope_Orange_Coil.png", "REF_Rope_Orange_CarabinerEnd.png"
R_CC = "REF_Camcorder_ThreeQuarter.png"

def s(shot, look, env, action, still, line="", sfx="", refs=(R_MILES,)):
    return dict(shot=shot, look=look, env=env, action=action, still=still, line=line, sfx=sfx, refs=list(refs))

W, C = "workshop", "cavern"
SHOTS = [
 # ---------------------------------------------------------------- SCENE 1  WORKSHOP
 s("S01", "selfie", W, "Selfie cam sweeps across the dark workshop - corkboard, cabinet, the door with its coil boxes - and lands on Miles' face.",
   "ultra-wide view of the tin-walled workshop at night, corkboard with alien-sky prints on the right, the edge of Miles' face entering frame",
   sfx="electrical hum, night ambience"),
 s("S02", "selfie", W, "Miles talks to the selfie cam, log-entry style, half-smile, a little tired, the portal door behind him.",
   "medium close-up selfie of Miles, goggles on forehead, the oak door with its coil boxes over his shoulder",
   line="MILES: Okay. Log entry... whatever number this is. If you're wa[tching this...]  (full line needed)"),
 s("S03", "chest", W, "POV: his hands set the camcorder onto the tripod and aim it at the door, then the view lifts to the door.",
   "first-person view of his two hands seating a black camcorder on a tripod head, the oak door ahead",
   line="MILES (O.S.): -second, it's the rope. Always follow the rope.", refs=(R_MILES, R_CC)),
 s("S04", "chest", W, "POV looking down: hands pull the orange rope spool out of the olive duffel on the floor.",
   "looking down at an open olive duffel on concrete, his hands gripping a coil of orange climbing rope",
   refs=(R_ROPE, R_MILES)),
 s("S05", "chest", W, "POV: he clips the rope's black carabiner onto the pad-eye plate on the left door jamb; screw gate twists locked.",
   "close first-person view of the left door jamb, a stainless pad-eye plate, his fingers snapping a black carabiner onto it",
   sfx="carabiner snap", refs=(R_PAD, R_CARA, R_ROPE2)),
 s("S06", "chest", W, "POV looking down at his waist: clips the other rope end onto the harness carabiner at his hip.",
   "looking down at his black harness belt and jeans, orange rope and black carabiner in his hands",
   sfx="clip", refs=(R_CARA, R_ROPE2, R_MILES)),
 s("S07", "selfie", W, "Medium selfie: back to the door, Miles leans his weight back against the taut rope to test it, talking.",
   "medium selfie of Miles leaning back, the orange rope taut from his hip to the jamb, door behind him",
   line="MILES: Doesn't matter what's on the other side... (full line needed)", refs=(R_MILES, R_ROPE)),
 s("S08", "selfie", W, "Close selfie: he holds a heavy padlock up to the lens, proud of it.",
   "close-up selfie, a brass padlock held near the lens, Miles' grin behind it",
   line="MILES: And this - this is new... (full line needed)"),
 s("S09", "chest", W, "POV looking up: his hands lift the key-on-cord over his head.",
   "upward first-person view, his forearms raised, a brass key on a black cord passing overhead"),
 s("S10", "selfie", W, "MCU selfie: he explains the bracket on the far side of the door.",
   "medium close-up selfie of Miles talking, door behind",
   line="MILES: There's a bracket on the far side of the door... (full line needed)"),
 s("S11", "chest", W, "POV down: he tucks the black notebook into his chest pocket, then grips the selfie stick.",
   "looking down at his flannel chest pocket, his hand sliding a small black notebook in"),
 s("S12", "selfie", W, "MCU selfie: he pulls the goggles down over his eyes, grins.",
   "medium close-up selfie, his hand on the orange goggle strap pulling the goggles down",
   line="MILES: Alright. Let's go see what we got today."),
 s("S13", "chest", W, "POV: his hand throws a heavy knife-switch lever beside the door.",
   "close first-person view of his hand on a big industrial power lever on the tin wall by the door",
   sfx="heavy switch clunk"),
 s("S14", "chest", W, "POV: the coil boxes on the door frame hum to life, their meter needles jump; a thin line of cold blue light flares in the gap between the door and its frame, traces all the way around the edge, then fades out and vanishes, leaving the door looking ordinary again.",
   "first-person view of the closed oak door with the coil boxes on its frame, a thin line of blue light glowing in the gap between door and frame",
   sfx="rising electric whine"),
 s("S15", "tripod", W, "Tripod wide: Miles opens the door inward - impossible blue crystal light floods the workshop - and steps through, rope trailing.",
   "locked wide of the workshop from behind the camcorder, Miles at the door with his hand on the knob, orange rope from jamb to hip",
   sfx="latch, air-pressure shift; camcorder starts REC", refs=(R_MILES, R_ROPE)),
 # ---------------------------------------------------------------- SCENE 2  CAVERN
 s("S16", "chest", C, "POV walking through the doorway into the crystal cavern; glowing crystal forest opens up ahead.",
   "first-person view stepping into a vast cavern of glowing cyan, blue and violet crystals, spores drifting",
   sfx="low tonal drone, faint crystal chimes", refs=()),
 s("S17", "selfie", C, "Selfie cam pans across the cavern only (lens never turns to his face); his excited voice over it.",
   "ultra-wide sweep over the crystal cavern, haze and spores, no person in frame",
   line="MILES (O.S.): Oh, come on. Come ON. Nobody's gonna believe this-", refs=()),
 s("S18", "tripod", W, "Tripod from the workshop through the open door: Miles in the cavern turns back and pulls the door shut; the cavern light disappears.",
   "locked wide from the workshop through the open doorway, crystal-lit cavern beyond, Miles turning back toward the door",
   refs=(R_MILES, R_ROPE)),
 s("S19", "chest", C, "POV: he swings the steel hasp latch over the metal loop on the frame, hooks the padlock through the loop and snaps it shut; the hasp is clearly readable.",
   "close first-person view of the oak door set into the rock wall, the steel hasp latch closed over a stainless U-shaped metal loop, his hands closing a padlock through the loop",
   sfx="crisp metallic padlock snap"),
 s("S20", "selfie", C, "MCU selfie: Miles pats the lock, satisfied.",
   "medium close-up selfie, Miles beside the closed door, his hand on the padlock, crystal light on his face",
   line="MILES: And... locked. Nobody's walking through that behind me."),
 s("S21", "selfie", C, "Selfie aimed at his hand sliding along a tall crystal - the crystal brightens under his touch.",
   "his open hand approaching a tall glowing cyan crystal, the light intensifying",
   sfx="soft rising hum"),
 s("S22", "selfie", C, "Close selfie held toward himself: fingertips on the crystal in the foreground, his awed face behind.",
   "close-up, fingertips on glowing crystal in the soft foreground, Miles' face lit cyan behind"),
 s("S23", "selfie", C, "Selfie CU lit by the crystal, excited, fumbling for notes.",
   "close-up selfie of Miles bathed in cyan crystal light, goggles reflecting",
   line="MILES: It's reactive. It's - okay, notes, notes-"),
 s("S24", "chest", C, "POV down: sitting/crouched, he sketches the crystal in the notebook on his knee.",
   "looking down at a small black notebook on his denim knee, pencil sketching a crystal, cyan light on the page"),
 s("S25", "selfie", C, "Selfie stick wedged in the crystal bed: Miles sits facing it, dictating notes.",
   "low static frame from the wedged selfie stick, Miles sitting cross-legged writing, crystals around",
   line="MILES: Bioluminescent, reactive to touch... (full line needed)"),
 s("S26", "selfie", C, "Same wedged cam: sub-bass rumble shakes the frame, grit falls, Miles looks up.",
   "same low frame, Miles frozen mid-word, dust starting to fall",
   sfx="sub-bass rumble, falling grit"),
 s("S27", "chest", C, "POV: he freezes, slow look around the cavern (still sitting).",
   "first-person slow pan across the crystal field and dark rock, nothing moving"),
 s("S28", "offrig", C, "135 mm from behind the creature through crystals: tall insect creature peeks round a crystal cluster; Miles tiny in the distance.",
   "long-lens view past the creature's chitin shoulder and cyan crystal growths, Miles small and out of focus far away",
   sfx="faint clicking, creature breath", refs=(R_CRE,)),
 s("S29", "offrig", C, "135 mm ECU of the creature: compound eye, antenna twitch, mandibles.",
   "extreme close-up of the creature's glossy black compound eye and antenna, crystal bokeh", refs=(R_CRE,)),
 s("S29A", "selfie", C, "Wedged selfie WS: a baby creature skitters toward Miles, who sits turned away; it looks into the lens, then goes to him as he stands.",
   "low wide from the wedged cam, the baby creature in the foreground on the black floor, Miles sitting turned away behind",
   sfx="tiny clicking skitter", refs=(R_BABY, R_MILES)),
 s("S29B", "offrig", C, "100 mm macro: the baby climbs his boot and jeans and slips into his front pocket, unnoticed.",
   "macro close-up of a tan work boot and denim, the baby creature gripping the jeans",
   sfx="soft scratching, fabric rustle", refs=(R_BABY, R_MILES)),
 s("S30", "selfie", C, "Selfie CU: quiet, eyes scanning, uneasy.",
   "close-up selfie of Miles, eyes darting, crystal light", line="MILES: ...Okay. That's new."),
 s("S31", "selfie", C, "Selfie whips up to a huge crystal spire cracking overhead; Miles jumps back.",
   "ultra-wide tilt up to a giant crystal spire on the cavern ceiling, a crack racing through it",
   sfx="crack, deep stone groan"),
 s("S32", "chest", C, "POV: the spire crashes down mid-distance, shards and dust.",
   "first-person view of a huge crystal spire smashing into the floor, shards and dust", sfx="huge crash", refs=()),
 s("S33", "selfie", C, "Selfie MCU, already moving, stick swinging; two more ceiling crystals fall behind him.",
   "shaky medium close-up selfie of Miles running, crystals falling behind",
   line="MILES: Nope - nope, we're logging that as a 'later' problem-"),
 s("S34", "chest", C, "POV: he hauls himself along the orange rope hand over hand toward the door.",
   "first-person view of his hands gripping the taut orange rope leading into dust toward the door",
   sfx="rope friction, heavy breathing", refs=(R_ROPE, R_MILES)),
 s("S35", "chest", C, "POV: he stumbles through debris, lurching, a grunt.",
   "lurching first-person view, rock debris and dust, rope in hand", sfx="debris, a grunt", refs=(R_ROPE,)),
 s("S36", "tripod", W, "Tripod: the quiet, empty workshop; the locked door shudders in its frame.",
   "locked wide of the empty workshop, the closed oak door, rope running under it",
   sfx="muffled rumble through the door", refs=(R_ROPE,)),
 s("S37", "chest", C, "POV: the door resolves out of the dust, padlocked.",
   "first-person view through drifting dust, the oak door embedded in the rough rock wall, the hasp latched over the metal loop with the padlock hanging from it"),
 s("S38", "chest", C, "POV: shaking hands fumble the key out from under his collar.",
   "looking down, trembling hands pulling a brass key on a black cord from under the flannel collar",
   line="MILES: Come on - come ON-"),
 s("S39", "chest", C, "POV close: the key scrapes and finds the keyhole.",
   "extreme close first-person view of a brass key at the padlock keyhole", sfx="metal scraping, key slides in"),
 s("S40", "selfie", C, "Selfie CU, cam dangling from his wrist: leaning into the door he wrenches the padlock off and reaches for the knob.",
   "tilted close-up from a dangling camera, Miles' strained face pressed near the door",
   sfx="lock pops"),
 s("S41", "chest", C, "POV: he shoves through the door back into the workshop light.",
   "first-person view, the door swinging open onto the warm tungsten-lit workshop"),
 s("S42", "tripod", W, "Tripod WS: Miles bursts in, slams the door, throws the deadbolt; dust puffs in after him.",
   "locked wide of the workshop, the door flying open, dust and blue light behind Miles",
   sfx="door slam, deadbolt", refs=(R_MILES, R_ROPE)),
 s("S43", "chest", W, "POV close: his hand drives the deadbolt home.",
   "close first-person view of his hand on a brass deadbolt thumb-turn", sfx="deadbolt clack"),
 s("S44", "tripod", W, "Tripod: he drops rope and padlock, slides down the door to the floor; heavy breathing turns into laughter.",
   "locked wide, Miles sliding down the closed door to sit on the concrete, rope and padlock at his feet, duffel dropped",
   line="MILES: It worked. The rope worked. The lock worked... (full line needed)", sfx="heavy breathing into laughter",
   refs=(R_MILES, R_ROPE)),
 s("S46", "tripod", W, "Tripod: he scrambles up and writes in the notebook, dictating.",
   "locked wide, Miles standing by the door writing in a small black notebook",
   line="MILES: Log entry. Tether system: functional... (full line needed)"),
 s("S47A", "tripod", W, "Tripod CU: he walks right up to the camcorder and looks into it while writing.",
   "close-up from the camcorder, Miles leaning into lens, notebook in hand",
   line="MILES: -currently unconfirmed if related. Recommend... (full line needed)"),
 s("S47B", "chest", W, "POV insert: the notepad page - his handwriting matches the dialogue.",
   "looking down at the open notebook page, pencil handwriting (to be composited legibly in post)"),
 s("S48", "tripod", W, "Tripod MS: finishes writing, turns around to face the door, notepad in hand.",
   "medium shot of Miles turning away from camera toward the door"),
 s("S50", "offrig", W, "50 mm from behind the camcorder: he looks at the door, then back to the lens, and steps in.",
   "over-the-camcorder medium shot, the camcorder's black body soft in the foreground, Miles beyond it by the door",
   line="MILES: Recommend going back tomorrow.", refs=(R_MILES, R_CC)),
 s("S51", "tripod", W, "Tripod CU: his hand reaches in, grabs the camcorder - lurch - the image cuts out.",
   "close-up of his hand filling frame toward the lens", sfx="click; camcorder image cuts out"),
 s("S52", "offrig", W, "85 mm macro: as he walks off, the baby creature peeks out of his front jeans pocket and chirps. SMASH CUT TO BLACK.",
   "macro close-up of a denim front pocket, the baby creature's big glossy eyes peeking over the edge",
   sfx="tiny click-chirp; smash cut to black", refs=(R_BABY, R_MILES)),
]


# ----------------------------------------------------------------- V3 script / V5 shot-list pass
# Full dialogue (Threshold_Episode_2_Tether_V3.docx) and per-shot lighting (V5 shot list, "Lighting / Color").
LINES = {
 "S02": "MILES: Okay. Log entry... whatever number this is. If you're watching this and I didn't come back - first of all, rude. Second-",
 "S03": "MILES (O.S.): -second, it's the rope. Always follow the rope.",
 "S07": "MILES: Doesn't matter what's on the other side. Doesn't matter if the world resets or the door moves or I get turned around in the dark. I follow this back to here. Every time.",
 "S08": "MILES: And this - this is new. Last time, I didn't exactly check if anything could just... let itself in while I was gone. Not happening again.",
 "S10": "MILES: There's a bracket on the far side of the door. Soon as I'm through, it gets locked behind me. Nobody follows me home.",
 "S25": "MILES: Bioluminescent, reactive to touch, structure's almost - geometric? Like it's growing in patterns, not random-",
 "S44": "MILES: It worked. The rope worked. The lock worked. My hands, however, did not want to cooperate.",
 "S46": "MILES: Log entry. Tether system: functional. Lock system: functional, assuming I ever stop shaking long enough to use a key properly. Crystal world: gorgeous, also trying to kill me-",
 "S47A": "MILES: -currently unconfirmed if related. Recommend better boots. Recommend a helmet. Recommend-",
}
LIGHT = {
 "S01": "warm tungsten practicals, the coil boxes quiet", "S02": "warm tungsten key on his face",
 "S03": "warm tungsten practicals", "S04": "warm overhead bulb", "S05": "warm tungsten practicals",
 "S06": "warm tungsten practicals", "S07": "the coil boxes on the door frame rim-lit behind him, warm practicals",
 "S08": "warm tungsten practicals", "S09": "warm tungsten practicals", "S10": "warm tungsten practicals",
 "S11": "warm tungsten practicals", "S12": "warm tungsten practicals", "S13": "warm tungsten practicals",
 "S14": "a brief cold blue glow in the gap between door and frame over the warm practicals, then gone",
 "S15": "hard blue-violet backlight pouring from the open portal, Miles in silhouette",
 "S16": "deep blue and violet crystal glow, volumetric haze, luminous motes", "S17": "crystal glow, haze, motes",
 "S18": "warm garage in the foreground, cool blue-violet cavern beyond the doorway",
 "S19": "crystal glow glinting on the steel hasp, loop and padlock", "S20": "blue-violet crystal glow on his face, haze",
 "S21": "the crystal brightens under his hand, lifting cyan light onto Miles", "S22": "light blooming from inside the crystal at the contact point",
 "S23": "bright crystal key light on his face", "S24": "crystal glow on the paper",
 "S25": "blue-violet crystal glow, haze", "S26": "the light drops sharply as the nearby crystals go dark",
 "S27": "low key, dimmed crystals, drifting dust", "S28": "creature mostly silhouette, edge-lit by crystal glow",
 "S29": "edge light only", "S29A": "low key, dimmed crystals, the baby's shoulder nubs glowing faint cyan",
 "S29B": "crystal glow raking across denim, the baby's crystal nubs glowing faint cyan",
 "S30": "low key, dimmed crystals", "S31": "dust catching the crystal light", "S32": "dust catching the crystal light",
 "S33": "haze rising, unstable light", "S34": "haze thickening, visibility dropping", "S35": "diffused, low visibility",
 "S36": "warm tungsten; no glow at the door, only dust puffing from its edges", "S37": "warm garage glow leaking around the door edges through dust",
 "S38": "diffused, low visibility", "S39": "diffused, low visibility", "S40": "diffused, low visibility",
 "S41": "warm light ahead, dust behind", "S42": "warm tungsten, the coil boxes quiet", "S43": "warm tungsten practicals",
}
for sh in SHOTS:
    if sh["shot"] in LINES: sh["line"] = LINES[sh["shot"]]
    sh["light"] = LIGHT.get(sh["shot"], "warm tungsten practicals")
_patch = {
 "S04": ("POV looking down: hands pull the orange rope coil out of the olive duffel on the floor, the padlock on its cord swinging.", None),
 "S17": (None, None),
 "S24": ("POV down: crouched, notebook on his knee, pencil sketching fast - crystal shapes, an arrow, a scribbled measurement.", None),
 "S28": ("135 mm through a cluster of crystals: a tall bipedal insect creature, mostly silhouette, watches Miles, who is small in the distance and unaware; slow rack focus to the creature.", None),
 "S29": ("Creature detail: compound eye and mandible partly hidden behind a crystal, antenna twitch.", None),
 "S29A": ("Low frame from the stick still wedged in the crystals: in the soft foreground at the bottom edge the tiny baby creature scuttles out from between crystals toward Miles, who sits turned away looking around the dark cavern; it glances into the lens, then goes to him as he stands.", None),
 "S29B": ("Floor-level macro: the baby climbs the side of Miles' boot and jeans and slips headfirst into his front jeans pocket, antennae disappearing last; slow tilt up with the climb. Miles never notices.", None),
 "S39": ("POV close: shaking hands, the key scrapes around the keyhole, misses, then finds it. Hold the tension.", None),
 "S44": ("Tripod: chest heaving, he drops the rope and the open padlock and slides down the door to the floor; a beat, then half-relief, half-disbelief laughter, and he talks to the camcorder from the floor.", None),
 "S46": ("Tripod: he scrambles up, grabs the notebook and writes fast while talking.", None),
 "S48": ("Tripod MS: he stops writing, looks at the door, then down at the rope and unlocked padlock coiled together on the floor, notepad in hand.", None),
 "S50": ("50 mm from behind the camcorder: quieter, genuinely thrilled, he looks back from the door to the lens and steps in, grinning.", None),
 "S51": ("Tripod CU: he grins, his hand reaches in and grabs the camcorder off the tripod - the image lurches - click - off.", None),
 "S52": ("Hip-height macro, slow handheld drift with his walk in the quiet garage: two short curled antennae poke out of his front jeans pocket, then the baby's round violet head and huge dark eyes peek over the edge, shoulder nubs glowing faint cyan; it looks around the garage, chirps, and ducks back down. SMASH CUT TO BLACK.", None),
}
for sh in SHOTS:
    a, st = _patch.get(sh["shot"], (None, None))
    if a: sh["action"] = a
    if st: sh["still"] = st

# cavern-side door: show the hasp + metal loop (pad-eye) reference wherever the door face is seen
for sh in SHOTS:
    if sh["shot"] in ("S19", "S20", "S28", "S37", "S38", "S39", "S40") and R_PAD not in sh["refs"]:
        sh["refs"].append(R_PAD)
