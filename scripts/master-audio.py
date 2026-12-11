#!/usr/bin/env python3
"""Normalize narration to the production loudness profile with ffmpeg.

Single-pass dynamic loudnorm misses the target on long, quiet, peaky narration
(e.g. a 30-minute Kokoro track at -27 LUFS / -3 dBTP landed at -17.7 LUFS /
-1.4 dBTP): the required gain would clip, so loudnorm falls back to dynamic
mode and its limiter eats the loudness. Instead:

  1. makeup gain toward the target + an oversampled peak limiter, so the
     peak-to-loudness ratio fits inside the profile;
  2. two-pass loudnorm in linear mode (measure, then apply exact gain).
"""

import argparse
import json
import os
import re
import subprocess
import sys
import tempfile

# Headroom between the limiter ceiling and the profile's true-peak ceiling,
# so the small linear correction in step 2 cannot push peaks over the limit.
LIMITER_MARGIN_DB = 1.0


def measure(ffmpeg, path, lufs, true_peak, lra):
    """Run loudnorm's analysis pass and return its JSON measurements."""
    result = subprocess.run(
        [ffmpeg, "-hide_banner", "-nostats", "-i", path,
         "-af", f"loudnorm=I={lufs}:TP={true_peak}:LRA={lra}:print_format=json",
         "-f", "null", "-"],
        capture_output=True, text=True, encoding="utf-8", errors="replace",
    )
    if result.returncode != 0:
        raise RuntimeError(f"loudnorm analysis failed for {path}:\n{result.stderr[-2000:]}")
    blocks = re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", result.stderr)
    if not blocks:
        raise RuntimeError(f"loudnorm printed no measurements for {path}")
    return json.loads(blocks[-1])


def run(command):
    subprocess.run(command, check=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--lufs", type=float, default=-17.0)
    parser.add_argument("--true-peak", type=float, default=-1.5)
    parser.add_argument("--lra", type=float, default=11.0)
    parser.add_argument("--ffmpeg", default="ffmpeg")
    args = parser.parse_args()

    if not os.path.isfile(args.input):
        print(f"audio input not found: {args.input}", file=sys.stderr)
        return 1

    output_dir = os.path.dirname(os.path.abspath(args.output))
    os.makedirs(output_dir, exist_ok=True)
    temps = []

    def temp_wav(prefix):
        fd, path = tempfile.mkstemp(prefix=prefix, suffix=".wav", dir=output_dir)
        os.close(fd)
        temps.append(path)
        return path

    try:
        # Step 1: makeup gain + true-peak-ish limiter (4x oversampled).
        source = measure(args.ffmpeg, args.input, args.lufs, args.true_peak, args.lra)
        gain_db = args.lufs - float(source["input_i"])
        ceiling = 10 ** ((args.true_peak - LIMITER_MARGIN_DB) / 20)
        limited = temp_wav("master-limit-")
        run([
            args.ffmpeg, "-y", "-v", "error", "-i", args.input,
            "-af", (
                f"volume={gain_db:.2f}dB,aresample=192000,"
                f"alimiter=limit={ceiling:.5f}:attack=5:release=50:level=false,"
                "aresample=48000"
            ),
            "-ac", "1", "-c:a", "pcm_f32le", limited,
        ])

        # Step 2: two-pass loudnorm, linear mode, exact gain to the target.
        m = measure(args.ffmpeg, limited, args.lufs, args.true_peak, args.lra)
        final = temp_wav("master-")
        result = subprocess.run([
            args.ffmpeg, "-y", "-hide_banner", "-nostats", "-i", limited,
            "-af", (
                f"loudnorm=I={args.lufs}:TP={args.true_peak}:LRA={args.lra}"
                f":measured_I={m['input_i']}:measured_TP={m['input_tp']}"
                f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}"
                f":offset={m['target_offset']}:linear=true:print_format=json"
            ),
            "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", final,
        ], capture_output=True, text=True, encoding="utf-8", errors="replace")
        if result.returncode != 0:
            print(result.stderr[-2000:], file=sys.stderr)
            return 1
        blocks = re.findall(r"\{[^{}]*\"normalization_type\"[^{}]*\}", result.stderr)
        mode = json.loads(blocks[-1])["normalization_type"] if blocks else "unknown"
        os.replace(final, args.output)
        temps.remove(final)
    finally:
        for path in temps:
            if os.path.exists(path):
                os.remove(path)
    print(
        f"mastered {args.input} -> {args.output} ({args.lufs} LUFS, {args.true_peak} dBTP; "
        f"source {source['input_i']} LUFS / {source['input_tp']} dBTP, "
        f"gain {gain_db:+.2f} dB, limited, final pass {mode})"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
