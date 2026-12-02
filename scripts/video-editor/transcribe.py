import argparse
import json
import os
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

FFMPEG_EXE = r"C:\Program Files\Kdenlive\bin\ffmpeg.exe"
DEFAULT_PROMPT = (
    "Fala pessoal, vim divulgar o Portal NKL, um projeto totalmente gratuito "
    "com 57 oportunidades de renda extra para trabalhar de casa pelo celular "
    "ou computador, com passo a passo e grupo no WhatsApp."
)


def extract_wav(video_path: Path, wav_path: Path) -> None:
    wav_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        FFMPEG_EXE,
        "-y",
        "-v",
        "error",
        "-i",
        str(video_path),
        "-vn",
        "-ac",
        "1",
        "-ar",
        "16000",
        "-f",
        "wav",
        str(wav_path),
    ]
    subprocess.run(cmd, check=True)


def load_wav_float32(wav_path: Path) -> np.ndarray:
    with wave.open(str(wav_path), "rb") as wf:
        raw = wf.readframes(wf.getnframes())
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


def main() -> int:
    parser = argparse.ArgumentParser(description="Transcribe Portuguese video audio with word timestamps.")
    parser.add_argument("--input", required=True, help="Input MP4 path")
    parser.add_argument("--work-dir", required=True, help="Working directory for wav and transcript JSON")
    parser.add_argument("--model", default="small", help="faster_whisper model size (default: small)")
    parser.add_argument("--prompt", default=DEFAULT_PROMPT, help="Initial prompt for PT-BR vocabulary")
    args = parser.parse_args()

    video_path = Path(args.input).resolve()
    work_dir = Path(args.work_dir).resolve()
    wav_path = work_dir / "audio_16k.wav"
    out_json = work_dir / "transcript.json"

    extract_wav(video_path, wav_path)
    audio = load_wav_float32(wav_path)

    os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
    model_name = args.model
    try:
        model = WhisperModel(model_name, device="cpu", compute_type="int8")
    except Exception as exc:
        print(f"WARN: Failed loading model '{model_name}' ({exc}); falling back to 'base'.", file=sys.stderr)
        model_name = "base"
        model = WhisperModel(model_name, device="cpu", compute_type="int8")

    segments_iter, info = model.transcribe(
        audio,
        language="pt",
        vad_filter=True,
        word_timestamps=True,
        initial_prompt=args.prompt,
    )

    segments = []
    for idx, seg in enumerate(segments_iter):
        words = []
        for w in seg.words or []:
            words.append(
                {
                    "start": round(float(w.start), 3),
                    "end": round(float(w.end), 3),
                    "word": w.word,
                    "probability": round(float(w.probability), 3),
                }
            )
        segments.append(
            {
                "id": idx,
                "start": round(float(seg.start), 3),
                "end": round(float(seg.end), 3),
                "text": seg.text.strip(),
                "words": words,
            }
        )

    payload = {
        "source": str(video_path),
        "model": model_name,
        "language": info.language,
        "language_probability": round(float(info.language_probability), 4),
        "duration": round(float(info.duration), 3),
        "segments": segments,
    }
    out_json.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Saved transcript ({len(segments)} segments, {payload['duration']}s) -> {out_json}")
    for s in segments:
        print(f"[{s['start']:6.2f} -> {s['end']:6.2f}] {s['text']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

