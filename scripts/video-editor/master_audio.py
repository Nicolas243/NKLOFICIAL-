import argparse
import json
import re
import shutil
import subprocess
from pathlib import Path

FFMPEG_EXE = r"C:\Program Files\Kdenlive\bin\ffmpeg.exe"


def build_studio_chain(model_filename: str) -> str:
    return ",".join(
        [
            "adeclip",
            "adeclick",
            "highpass=f=85:poles=2",
            f"arnndn=m={model_filename}:mix=0.68",
            "agate=threshold=0.016:ratio=2.2:attack=8:release=180:knee=6:range=0.25",
            "equalizer=f=135:t=q:w=1.1:g=2.4",
            "equalizer=f=320:t=q:w=1.4:g=-3.6",
            "equalizer=f=680:t=q:w=1.5:g=-1.6",
            "equalizer=f=2600:t=q:w=1.2:g=1.4",
            "treble=f=8500:g=2.2",
            "deesser=i=0.35:m=0.5:f=0.5:s=o",
            "acompressor=threshold=-16dB:ratio=1.7:attack=15:release=140:knee=4:makeup=1.0",
            "alimiter=limit=0.75:level=disabled:attack=3:release=40",
        ]
    )


def parse_loudnorm_json(stderr_text: str) -> dict:
    matches = re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", stderr_text, flags=re.DOTALL)
    if not matches:
        raise RuntimeError(f"Could not find loudnorm JSON in ffmpeg output:\n{stderr_text[-800:]}")
    return json.loads(matches[-1])


def main() -> int:
    parser = argparse.ArgumentParser(description="Studio podcast audio mastering with RNNoise + 2-pass linear loudnorm.")
    parser.add_argument("--input", required=True, help="Source video or audio file")
    parser.add_argument("--start", type=float, default=4.00, help="Trim start in seconds")
    parser.add_argument("--end", type=float, default=74.60, help="Trim end in seconds")
    parser.add_argument("--model", required=True, help="Path to bd.rnnn RNNoise model")
    parser.add_argument("--out", required=True, help="Output mastered .m4a path")
    parser.add_argument("--backup", default="", help="Optional backup .m4a path")
    parser.add_argument("--sample-mp3", default="", help="Optional 12s MP3 preview path")
    args = parser.parse_args()

    src_path = Path(args.input).resolve()
    model_path = Path(args.model).resolve()
    out_path = Path(args.out).resolve()
    out_path.parent.mkdir(parents=True, exist_ok=True)

    if not model_path.exists():
        raise FileNotFoundError(f"RNNoise model not found: {model_path}")

    pre_wav = out_path.parent / "_pre_chain_48k.wav"
    chain = build_studio_chain(model_path.name)

    # Render studio chain into lossless 48kHz float/PCM WAV first so pass 1 & pass 2 measure the exact post-chain signal
    subprocess.run(
        [
            FFMPEG_EXE,
            "-y",
            "-v",
            "error",
            "-ss",
            f"{args.start:.3f}",
            "-to",
            f"{args.end:.3f}",
            "-i",
            str(src_path),
            "-vn",
            "-ar",
            "48000",
            "-af",
            chain,
            "-c:a",
            "pcm_s24le",
            str(pre_wav),
        ],
        cwd=str(model_path.parent),
        check=True,
    )

    # Pass 1: measure loudnorm parameters
    p1 = subprocess.run(
        [
            FFMPEG_EXE,
            "-hide_banner",
            "-i",
            str(pre_wav),
            "-af",
            "loudnorm=I=-14.2:TP=-1.0:LRA=7:print_format=json",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    stats = parse_loudnorm_json(p1.stderr)
    print(
        f"Measured post-chain: I={stats['input_i']} LUFS, TP={stats['input_tp']} dBTP, "
        f"LRA={stats['input_lra']} LU, thresh={stats['input_thresh']}, offset={stats['target_offset']}",
        flush=True,
    )

    # Pass 2: linear EBU R128 loudnorm + clean lookahead limiter -> AAC 256kbps 48kHz
    ln2 = (
        f"loudnorm=I=-14.2:TP=-1.0:LRA=7:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true:print_format=summary,"
        "alimiter=limit=0.89:attack=3:release=40"
    )
    p2 = subprocess.run(
        [
            FFMPEG_EXE,
            "-y",
            "-hide_banner",
            "-i",
            str(pre_wav),
            "-af",
            ln2,
            "-ar",
            "48000",
            "-c:a",
            "aac",
            "-b:a",
            "256k",
            str(out_path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    for line in p2.stderr.splitlines():
        if any(k in line for k in ("Output Integrated", "Output True Peak", "Output LRA", "Normalization Type")):
            print(line.strip())

    if args.backup:
        backup_path = Path(args.backup).resolve()
        backup_path.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(out_path, backup_path)

    if args.sample_mp3:
        sample_path = Path(args.sample_mp3).resolve()
        sample_path.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            [
                FFMPEG_EXE,
                "-y",
                "-v",
                "error",
                "-ss",
                "0",
                "-t",
                "12",
                "-i",
                str(out_path),
                "-c:a",
                "libmp3lame",
                "-b:a",
                "192k",
                str(sample_path),
            ],
            check=True,
        )

    pre_wav.unlink(missing_ok=True)
    print(f"Mastered studio audio saved -> {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
