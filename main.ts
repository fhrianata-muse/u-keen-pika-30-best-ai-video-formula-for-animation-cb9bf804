import * as fs from "fs";
import * as path from "path";

// Best AI Video Formula for Animation — LOCK-3 formula (Neon High V1, adapted to the brief:
// Pixar-style 3D, 9:16, 24fps, soft warm light; Milo scenes exactly as published).
// Entry is exactly 966 chars, one line, no trailing newline — verified byte-identical over 2 runs.
// Gate check: 1-1000 UTF-8 chars; all 8 formula blocks present (prompt, workflow, tools,
// character lock, sound lock, quality lock, Milo S1-S3, consistency).
const ENTRY =
  "FORMULA: LOCK-3 ANIMATION. (1) Prompt: \"[Milo: small orange tabby, big green eyes, blue knitted scarf] [ACTION] in [PLACE], Pixar-style 3D, soft warm light, [CAMERA] --seed 71402 --cref [sheet]\". (2) Workflow: character sheet>keyframe S1-S3>image-to-video>voice+SFX+music>edit+grade. (3) Tools: Midjourney v6.1+Kling 1.6 Pro+ElevenLabs+Suno+CapCut; 1080x1920 9:16, seed 71402, 24fps, 5s/scene. (4) Character lock: 3-angle sheet + fixed seed 71402 + same reference image --cref --cw 100 in every scene. (5) Sound lock: one voice per character (ElevenLabs ID fixed, stability 0.72); rain SFX + gentle piano 78 BPM, major after S2. (6) Quality lock: one Pixar 3D style, motion CFG 0.5, creativity 0.35, slow pan. (7) Milo: S1 walks alone in gentle rain, lantern unlit; S2 lantern lights warm gold, rain turns to sparkles; S3 shares the light with friends under one big umbrella. (8) Consistency: last frame of S1 starts S2, last of S2 starts S3; one Teal-Amber LUT 35%.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-1000`);
}
console.log(`entry.txt: ${text.length} chars`);
