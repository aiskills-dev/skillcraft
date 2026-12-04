"""Sentence-by-sentence narration with word timings (edge-tts). Writes tim.json + a/s{i}.mp3."""
import asyncio, json, subprocess, sys
from pathlib import Path
import edge_tts

def run(script, out):
    out = Path(out); (out / "a").mkdir(parents=True, exist_ok=True)
    gap, sgap = script.get("gap", 0.14), script.get("scene_gap", 0.5)
    S = script["sentences"]
    async def main():
        sent, t = [], 0.4
        for i, s in enumerate(S):
            c = edge_tts.Communicate(s["text"], script.get("voice", "pt-BR-AntonioNeural"),
                                     rate=script.get("rate", "+8%"), boundary="WordBoundary")
            ws = []
            with open(out / f"a/s{i}.mp3", "wb") as f:
                async for ch in c.stream():
                    if ch["type"] == "audio": f.write(ch["data"])
                    elif ch["type"] == "WordBoundary":
                        ws.append({"o": ch["offset"] / 1e7, "d": ch["duration"] / 1e7, "t": ch["text"]})
            d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                               "-of", "csv=p=0", str(out / f"a/s{i}.mp3")]))
            dur = min(d, ws[-1]["o"] + ws[-1]["d"] + 0.12)
            sent.append({"scene": s["scene"], "text": s["text"], "start": t, "dur": dur, "words": ws})
            nxt = S[i + 1]["scene"] if i + 1 < len(S) else None
            t += dur + (sgap if nxt != s["scene"] else gap)
        tim = {"sent": sent, "total": t + 0.8}
        (out / "tim.json").write_text(json.dumps(tim, ensure_ascii=False))
        return tim
    return asyncio.run(main())


def from_audio(script, out, audio_dir):
    """Uses ready-made voice files (one per sentence, alphabetical order 01, 02...) and estimates each word's timing."""
    import re
    out = Path(out); (out / "a").mkdir(parents=True, exist_ok=True)
    files = sorted(f for f in Path(audio_dir).iterdir() if f.suffix.lower() in (".wav", ".mp3", ".m4a", ".ogg", ".flac"))
    S = script["sentences"]
    if len(files) != len(S): raise SystemExit(f"{len(files)} voice files for {len(S)} sentences")
    gap, sgap = script.get("gap", 0.14), script.get("scene_gap", 0.5)
    sent, t = [], 0.4
    for i, (s, f) in enumerate(zip(S, files)):
        dst = out / f"a/s{i}.mp3"
        sil = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03"
        subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", str(f), "-af", f"{sil},areverse,{sil},areverse", str(dst)])
        d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(dst)]))
        words = s["text"].split()
        wt = [len(re.sub(r"\W", "", w)) + 2 + (3 if w[-1] in ",.?!:" else 0) for w in words]
        tot, o, ws = sum(wt), 0.0, []
        for w, x in zip(words, wt):
            dd = d * x / tot; ws.append({"o": o, "d": dd * (0.8 if w[-1] in ",.?!:" else 1.0), "t": w}); o += dd
        sent.append({"scene": s["scene"], "text": s["text"], "start": t, "dur": d, "words": ws})
        nxt = S[i + 1]["scene"] if i + 1 < len(S) else None
        t += d + (sgap if nxt != s["scene"] else gap)
    tim = {"sent": sent, "total": t + 0.8}
    (out / "tim.json").write_text(json.dumps(tim, ensure_ascii=False))
    return tim
