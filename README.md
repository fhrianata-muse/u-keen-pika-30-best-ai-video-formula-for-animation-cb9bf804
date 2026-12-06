# Best AI Video Formula for Animation — run304

[![make.fun](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/fhrianata-muse/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/fhrianata-muse/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable AI animation video formula (966 chars) that locks character, sound and quality across every scene — applied scene by scene to "Milo the Orange Cat and the Rain Lantern":

> FORMULA: LOCK-3 ANIMATION. (1) Prompt: "[Milo: small orange tabby, big green eyes, blue knitted scarf] [ACTION] in [PLACE], Pixar-style 3D, soft warm light, [CAMERA] --seed 71402 --cref [sheet]". (2) Workflow: character sheet>keyframe S1-S3>image-to-video>voice+SFX+music>edit+grade. (3) Tools: Midjourney v6.1+Kling 1.6 Pro+ElevenLabs+Suno+CapCut; 1080x1920 9:16, seed 71402, 24fps, 5s/scene. (4) Character lock: 3-angle sheet + fixed seed 71402 + same reference image --cref --cw 100 in every scene. (5) Sound lock: one voice per character (ElevenLabs ID fixed, stability 0.72); rain SFX + gentle piano 78 BPM, major after S2. (6) Quality lock: one Pixar 3D style, motion CFG 0.5, creativity 0.35, slow pan. (7) Milo: S1 walks alone in gentle rain, lantern unlit; S2 lantern lights warm gold, rain turns to sparkles; S3 shares the light with friends under one big umbrella. (8) Consistency: last frame of S1 starts S2, last of S2 starts S3; one Teal-Amber LUT 35%.

Program `main.ts` writes the formula to `/output/entry.txt` (gate: UTF-8, 1–1000 chars).
