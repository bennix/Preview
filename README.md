# 最后一个问题 · THE LAST QUESTION

**Landing page → https://bennix.github.io/Preview/**

A 60-second wordless film drawn entirely in JavaScript and mathematics: a singularity, a spiral of dust, a mind made of memory, the last star, and the question that remains.

一部由 JavaScript 与数学绘制的 60 秒无口播短片：奇点、尘埃、记忆之网、最后一颗恒星，以及留下来的问题。

## Films 影片

All files: 60 s · 24 fps · H.264 + AAC 48 kHz stereo · subtitles burned in.

| Version 版本 | 16:9 · 1920×1080 | 9:16 · 1080×1920 | SRT |
|---|---|---|---|
| 中英双语 Bilingual | [landscape_bi](films/the_last_question_landscape_bi.mp4) | [portrait_bi](films/the_last_question_portrait_bi.mp4) | [bi.srt](subtitles/bi.srt) |
| English | [landscape_en](films/the_last_question_landscape_en.mp4) | [portrait_en](films/the_last_question_portrait_en.mp4) | [en.srt](subtitles/en.srt) |
| 中文 | [landscape_zh](films/the_last_question_landscape_zh.mp4) | [portrait_zh](films/the_last_question_portrait_zh.mp4) | [zh.srt](subtitles/zh.srt) |

Original score: [audio/original_score.m4a](audio/original_score.m4a) · Contact sheet: [stills/contact_sheet.jpg](stills/contact_sheet.jpg) · Checksums: [films/validation.json](films/validation.json)

## Repository 仓库

- `index.html`: landing page. The hero animation runs the film's own `src/scene.js` live in the browser.
- `src/scene.js`: Canvas 2D drawing for every frame (harmonic contours, logarithmic spirals, Fibonacci-sphere network, accretion ellipses).
- `src/audio.py`: additive synthesis for the original score.
- `src/render.cjs`, `src/package.py`, `src/verify.py`: offline frame rendering with headless Chrome, encoding with ffmpeg, and verification. These scripts use absolute macOS paths from the original production machine; adjust them to rebuild elsewhere.

## Notes 说明

A mathematical visual poem, not a scientific simulation; made with AI assistance. The title is shared with Isaac Asimov's short story, but the film uses none of its characters, dialogue or plot and is not affiliated with or endorsed by its rights holders. System fonts (Songti SC, Didot) were used for rendering only and are not distributed. No guarantee is made regarding platform acceptance, distribution reach or awards.

数学视觉诗，非科学模拟；制作使用 AI 辅助。片名与阿西莫夫小说相同，但未使用其人物、对白或情节，与原作权利人无关联。

[MITNC-1.0](LICENSE) · [Independent work by bennix only / 仅限 bennix 可独立授权的原创内容](LICENSING.md)
