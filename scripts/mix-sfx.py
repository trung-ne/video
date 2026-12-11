#!/usr/bin/env python3
"""Mix procedural whoosh/pop sound effects under a narration track.

  python scripts/mix-sfx.py --voice voice.wav --cues cues.json --output voice.sfx.wav
      --ffmpeg <path> [--fps 30] [--whoosh-db -8] [--pop-db -9]

cues.json: [{"frame": 123, "kind": "whoosh"|"pop"}, ...] (from src/audio/sfxCues.ts).

The effects are synthesized here (seeded, deterministic) at the voice's sample
rate, so there are no audio asset files or licences to track. Levels are
relative to the narration: an effect's RMS sits <kind>-db dB below the voice's
integrated loudness, so a quiet raw TTS track and a loud one get the same
balance. Output length equals the voice length exactly; mastering runs after.
"""

import argparse
import json
import math
import os
import random
import re
import struct
import subprocess
import sys
import tempfile
import wave


def voice_lufs(ffmpeg, path):
    result = subprocess.run(
        [ffmpeg, "-hide_banner", "-nostats", "-i", path,
         "-filter_complex", "ebur128", "-f", "null", "-"],
        capture_output=True, text=True, encoding="utf-8", errors="replace",
    )
    found = re.findall(r"I:\s*(-?\d+(?:\.\d+)?)\s*LUFS", result.stderr or "")
    if result.returncode != 0 or not found:
        raise RuntimeError(f"could not measure loudness of {path}")
    return float(found[-1])


def whoosh(rate):
    """Filtered noise swelling into the cut: the cutoff sweeps up, then down."""
    rng = random.Random(7)
    n = int(0.38 * rate)
    peak_at = 0.38
    out = []
    lp = hp_prev_in = hp_prev_out = 0.0
    for i in range(n):
        t = i / n
        env = (t / peak_at) ** 2 if t < peak_at else (1 - (t - peak_at) / (1 - peak_at)) ** 2.5
        cutoff = 350 + 3600 * (math.sin(math.pi * min(1.0, t / 0.75)) ** 1.5)
        a = 1 - math.exp(-2 * math.pi * cutoff / rate)
        lp += a * (rng.uniform(-1, 1) - lp)
        # gentle high-pass (~150 Hz) keeps the low end out of the narration
        hp = 0.98 * (hp_prev_out + lp - hp_prev_in)
        hp_prev_in, hp_prev_out = lp, hp
        out.append(hp * env)
    return out


def pop(rate):
    """Short pitched blip: fast downward glide with an exponential decay."""
    n = int(0.12 * rate)
    out = []
    phase = 0.0
    rng = random.Random(11)
    for i in range(n):
        t = i / rate
        freq = 480 + 900 * math.exp(-t / 0.018)
        phase += 2 * math.pi * freq / rate
        attack = min(1.0, t / 0.003)
        env = attack * math.exp(-t / 0.028)
        click = rng.uniform(-1, 1) * 0.3 if t < 0.002 else 0.0
        out.append((math.sin(phase) + click) * env)
    return out


def scaled(samples, target_rms_db):
    rms = math.sqrt(sum(s * s for s in samples) / len(samples)) or 1e-9
    gain = (10 ** (target_rms_db / 20)) / rms
    return [s * gain for s in samples]


def to_pcm16(samples):
    clipped = (max(-1.0, min(1.0, s)) for s in samples)
    return struct.pack(f"<{len(samples)}h", *(int(round(s * 32767)) for s in clipped))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", required=True)
    ap.add_argument("--cues", required=True)
    ap.add_argument("--output", required=True)
    ap.add_argument("--ffmpeg", default="ffmpeg")
    ap.add_argument("--fps", type=float, default=30.0)
    ap.add_argument("--whoosh-db", type=float, default=-8.0,
                    help="whoosh RMS relative to the voice's integrated loudness")
    ap.add_argument("--pop-db", type=float, default=-9.0,
                    help="pop RMS relative to the voice's integrated loudness")
    args = ap.parse_args()

    with wave.open(args.voice, "rb") as w:
        rate, total = w.getframerate(), w.getnframes()
    with open(args.cues, encoding="utf-8") as f:
        cues = json.load(f)

    lufs = voice_lufs(args.ffmpeg, args.voice)
    clips = {
        "whoosh": to_pcm16(scaled(whoosh(rate), lufs + args.whoosh_db)),
        "pop": to_pcm16(scaled(pop(rate), lufs + args.pop_db)),
    }

    out_dir = os.path.dirname(os.path.abspath(args.output))
    fd, track = tempfile.mkstemp(prefix="sfx-track-", suffix=".wav", dir=out_dir)
    os.close(fd)
    fd, mixed = tempfile.mkstemp(prefix="sfx-mix-", suffix=".wav", dir=out_dir)
    os.close(fd)
    try:
        # Effects never overlap (cues are >= 0.4 s apart and each clip is
        # shorter), so the track is silence + clip, written in one pass.
        placed = 0
        with wave.open(track, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(rate)
            cursor = 0
            for cue in sorted(cues, key=lambda c: c["frame"]):
                start = int(round(cue["frame"] / args.fps * rate))
                clip = clips.get(cue["kind"])
                if clip is None or start < cursor or start >= total:
                    continue
                w.writeframes(b"\x00\x00" * (start - cursor))
                clip = clip[: (total - start) * 2]
                w.writeframes(clip)
                cursor = start + len(clip) // 2
                placed += 1
            w.writeframes(b"\x00\x00" * (total - cursor))

        subprocess.run([
            args.ffmpeg, "-y", "-v", "error", "-i", args.voice, "-i", track,
            "-filter_complex",
            "[0:a]aformat=channel_layouts=mono[v];[1:a]aformat=channel_layouts=mono[s];"
            "[v][s]amerge=inputs=2,pan=mono|c0=c0+c1[m]",
            "-map", "[m]", "-ar", str(rate), "-c:a", "pcm_s16le", mixed,
        ], check=True)
        os.replace(mixed, args.output)
    finally:
        for path in (track, mixed):
            if os.path.exists(path):
                os.remove(path)
    print(f"sfx: {placed}/{len(cues)} cues mixed under {args.voice} "
          f"(voice {lufs:.1f} LUFS, whoosh {args.whoosh_db:+.0f} dB, pop {args.pop_db:+.0f} dB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
