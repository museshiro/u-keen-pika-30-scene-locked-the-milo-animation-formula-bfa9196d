import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `MILO FORMULA — paste this lock atop EVERY scene prompt + scene line. CHAR LOCK: "Milo, ginger tabby kitten, short fur, 3 dark stripes on forehead, white chest + paws, amber round eyes, small pink nose, body 1.2 heads tall, tail 1 head, curled tip." Never change a word; re-paste verbatim per scene. SCENES: 1) Rain street: Milo under an awning, puddles ripple, cold blue dusk. 2) Lantern found: warm glow in alley, Milo steps in, whiskers lit. 3) Lantern glow: Milo curls by the lantern, light wraps him, rain softens. SOUND LOCK: rain -18dB steady all scenes; lantern hum 60Hz, +2dB once lit; piano+strings 72bpm, no drums; no dialogue, one soft mew S2. TOOLCHAIN: 1) Midjourney v6.1 --ar 16:9 --sref <Milo sheet> --cw 100 for keyframes. 2) Runway Gen-4, 24fps, camera lock, motion 3/10. 3) ElevenLabs rain loop+hum; Resolve grade: teal shadows, amber highlights, grain 12. VISUAL: cold blue → warm amber arc; low 24mm wides, slow push-in 0.5x; rim light on wet fur. Runs as-is, no questions.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
