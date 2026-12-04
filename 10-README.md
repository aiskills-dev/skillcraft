# skillcraft: vertical explainer video generator with word-synced captions

Open source tool and agent Skill that turns a script and a few scene blocks into a 9:16 MP4 (short-form video for Reels, Shorts, TikTok, Stories) with narration, word-by-word captions and a progress bar. Python + Chrome + ffmpeg, MIT.

![skillcraft demo: four example videos](docs/assets/demo.gif)

**15 sentences in, a 40-second video out.** Four real examples are included, each with real screenshots of the project it explains and numbers checked against the source:

| Video | Length | Sentences | Topic |
|---|---|---|---|
| [rewindcraft](docs/videos/rewindcraft.mp4) | 40 s | 15 | GitHub commit graph as a shareable card |
| [voxcraft](docs/videos/voxcraft.mp4) | 53 s | 14 | Read scripts aloud, one voice per character |
| [open source store](docs/videos/opensourcestore.mp4) | 45 s | 11 | 204 open source apps from GitHub Releases |
| [receita](docs/videos/receita.mp4) | 49 s | 11 | Four repos around the Brazilian tax reform calculators |

Landing page (local build in `docs/`): [docs/index.html](docs/index.html). Português no final.

## Scenes

<p>
<img src="docs/assets/gallery/rewind-hook.jpg" width="120"> <img src="docs/assets/gallery/rewind-stats.jpg" width="120"> <img src="docs/assets/gallery/vox-voices.jpg" width="120"> <img src="docs/assets/gallery/oss-search.jpg" width="120"> <img src="docs/assets/gallery/oss-install.jpg" width="120"> <img src="docs/assets/gallery/rec-copilot.jpg" width="120"> <img src="docs/assets/gallery/rec-law.jpg" width="120">
</p>

Frames come straight from the example videos (see `docs/assets/gallery/`).

## How it works

1. Write `examples/<project>/script.json`: one entry per sentence of narration, each tied to a scene.
2. Write `examples/<project>/scenes.js`: scene blocks (`scene()`, `beat()`, `card()`, `an()`). `S0(i)` and `WT(i, 'word')` give the exact time a sentence or word starts, so visuals land on the spoken word.
3. Run the engine. It renders HTML/CSS frame by frame in Chrome (30 fps, 720x1280), mixes the voice with short sound effects, and encodes the MP4 with ffmpeg.

```bash
pip install -r requirements.txt
python3 -m playwright install chromium   # or pass --chrome /path/to/chrome; ffmpeg must be on PATH
python3 make.py examples/voxcraft --theme lime
# out/voxcraft/voxcraft.mp4 + roteiro.txt
```

Bring your own voice with `--audio-dir folder/` (one file per sentence: 01, 02, ...). The engine trims silence and estimates word timings. Captions always show the correct spelling, even when the audio needs a phonetic one. Without `--audio-dir` it falls back to edge-tts.

## As an agent Skill

[SKILL.md](SKILL.md) defines the inputs (topic, audience, style, fact source), the outputs (MP4, narration script, post caption), the checks before delivery, and the rule that a human reviews the video before it is posted. The craft rules are in [docs/techniques.md](docs/techniques.md), including the audio pitfalls that real listeners reported ("han han", "pá pá pá", "uá uá uá").

## Repository layout

```
make.py            entry point
skillcraft/        engine: core.js, post.js, page.html, audio.py, frames.py, tts.py
examples/          4 working examples: script.json + scenes.js (+ screenshots)
docs/              landing page, techniques.md, gallery, example videos
scripts/           helper scripts
tests/             smoke tests for the example scripts
SKILL.md           agent Skill guide
```

## Privacy and limits

edge-tts sends the script text to Microsoft's voice service. Do not put secrets in a script. Scenes are JavaScript with no visual editor and no 3D hero objects. Example data from public profiles can go stale. Always listen to the full audio before delivery.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). License: MIT. Fonts: Plus Jakarta Sans and JetBrains Mono (OFL).

## PT-BR

Gerador de vídeo vertical de mini aula (9:16) com narração em português, legenda palavra a palavra e barra de progresso. Você escreve o roteiro (`script.json`) e as cenas (`scenes.js`); o motor renderiza no Chrome e gera o MP4. Quatro exemplos reais incluídos (rewindcraft, voxcraft, open source store, receita). Uso: `python3 make.py examples/voxcraft --theme lime`. O [SKILL.md](SKILL.md) tem entradas, saídas e checagens antes de entregar, com revisão humana antes de postar.
