import argparse
import os
import subprocess
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageFilter

FFMPEG_EXE = r"C:\Program Files\Kdenlive\bin\ffmpeg.exe"
FFPROBE_EXE = r"C:\Program Files\Kdenlive\bin\ffprobe.exe"


def probe_video(video_path: Path) -> tuple[int, int, float]:
    out = subprocess.check_output(
        [
            FFPROBE_EXE,
            "-v",
            "error",
            "-select_streams",
            "v:0",
            "-show_entries",
            "stream=width,height,r_frame_rate",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(video_path),
        ],
        text=True,
    ).strip().splitlines()
    w, h = int(out[0]), int(out[1])
    num, den = out[2].split("/")
    fps = float(num) / float(den)
    return w, h, fps


def build_encoder_args() -> list[str]:
    enc_list = subprocess.check_output([FFMPEG_EXE, "-hide_banner", "-encoders"], text=True)
    if "h264_nvenc" in enc_list:
        return ["-c:v", "h264_nvenc", "-preset", "p5", "-cq", "18"]
    return ["-c:v", "libx264", "-crf", "16", "-preset", "medium"]


def refine_alpha(pha_small: np.ndarray, out_w: int, out_h: int) -> np.ndarray:
    """Apply soft threshold cleanup, slight edge trim, and Lanczos upscale."""
    alpha = pha_small[0, 0]
    alpha = np.clip((alpha - 0.08) / 0.88, 0.0, 1.0)
    img = Image.fromarray((alpha * 255.0).astype(np.uint8), mode="L")
    img = img.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    img = img.resize((out_w, out_h), Image.Resampling.LANCZOS)
    return np.asarray(img, dtype=np.uint8)


def main() -> int:
    parser = argparse.ArgumentParser(description="Run RobustVideoMatting ONNX matte and green screen export.")
    parser.add_argument("--input", required=True, help="Trimmed upright 1080x1920 MP4")
    parser.add_argument("--audio", required=True, help="Mastered audio file (.m4a)")
    parser.add_argument("--model", required=True, help="Path to rvm_mobilenetv3_fp32.onnx")
    parser.add_argument("--alpha-out", required=True, help="Output grayscale alpha MP4 (1080x1920)")
    parser.add_argument("--green-out", required=True, help="Output #00FF00 green screen MP4 (1080x1920)")
    parser.add_argument("--infer-w", type=int, default=540, help="Inference width (default: 540)")
    parser.add_argument("--infer-h", type=int, default=960, help="Inference height (default: 960)")
    parser.add_argument("--downsample-ratio", type=float, default=0.45, help="RVM downsample ratio")
    parser.add_argument("--test-frames", type=int, default=0, help="If >0, process only N frames and save sample PNGs")
    parser.add_argument("--sample-dir", default="", help="Optional directory to save sample green-screen PNGs")
    args = parser.parse_args()

    vid_path = Path(args.input).resolve()
    audio_path = Path(args.audio).resolve()
    model_path = Path(args.model).resolve()
    alpha_out = Path(args.alpha_out).resolve()
    green_out = Path(args.green_out).resolve()
    alpha_out.parent.mkdir(parents=True, exist_ok=True)
    green_out.parent.mkdir(parents=True, exist_ok=True)

    out_w, out_h, fps = probe_video(vid_path)
    in_w, in_h = args.infer_w, args.infer_h
    fps_str = f"{fps:.6f}".rstrip("0").rstrip(".")

    opts = ort.SessionOptions()
    opts.intra_op_num_threads = max(2, (os.cpu_count() or 4) - 1)
    opts.inter_op_num_threads = 1
    sess = ort.InferenceSession(str(model_path), sess_options=opts, providers=["CPUExecutionProvider"])

    rec = [np.zeros([1, 1, 1, 1], dtype=np.float32) for _ in range(4)]
    downsample = np.array([args.downsample_ratio], dtype=np.float32)

    dec_small = subprocess.Popen(
        [
            FFMPEG_EXE,
            "-v",
            "error",
            "-i",
            str(vid_path),
            "-vf",
            f"scale={in_w}:{in_h}:flags=bilinear",
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "pipe:1",
        ],
        stdout=subprocess.PIPE,
    )
    dec_full = subprocess.Popen(
        [
            FFMPEG_EXE,
            "-v",
            "error",
            "-i",
            str(vid_path),
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "pipe:1",
        ],
        stdout=subprocess.PIPE,
    )

    enc_args = build_encoder_args()
    alpha_proc = subprocess.Popen(
        [
            FFMPEG_EXE,
            "-y",
            "-v",
            "error",
            "-f",
            "rawvideo",
            "-pix_fmt",
            "gray",
            "-s",
            f"{out_w}x{out_h}",
            "-r",
            fps_str,
            "-i",
            "pipe:0",
            "-c:v",
            "libx264",
            "-crf",
            "10",
            "-preset",
            "fast",
            "-pix_fmt",
            "yuv420p",
            str(alpha_out),
        ],
        stdin=subprocess.PIPE,
    )
    green_proc = subprocess.Popen(
        [
            FFMPEG_EXE,
            "-y",
            "-v",
            "error",
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-s",
            f"{out_w}x{out_h}",
            "-r",
            fps_str,
            "-i",
            "pipe:0",
            "-i",
            str(audio_path),
            *enc_args,
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-shortest",
            "-movflags",
            "+faststart",
            str(green_out),
        ],
        stdin=subprocess.PIPE,
    )

    small_bytes = in_w * in_h * 3
    full_bytes = out_w * out_h * 3
    green_bg = np.array([0, 255, 0], dtype=np.float32).reshape(1, 1, 3)

    sample_dir = Path(args.sample_dir).resolve() if args.sample_dir else None
    if sample_dir:
        sample_dir.mkdir(parents=True, exist_ok=True)

    frame_idx = 0
    try:
        while True:
            if args.test_frames > 0 and frame_idx >= args.test_frames:
                break
            raw_small = dec_small.stdout.read(small_bytes)
            raw_full = dec_full.stdout.read(full_bytes)
            if not raw_small or len(raw_small) < small_bytes or not raw_full or len(raw_full) < full_bytes:
                break

            rgb_small = np.frombuffer(raw_small, dtype=np.uint8).reshape(in_h, in_w, 3)
            src = np.transpose(rgb_small.astype(np.float32) / 255.0, (2, 0, 1))[None, ...]

            _, pha, *rec = sess.run(
                None,
                {
                    "src": src,
                    "r1i": rec[0],
                    "r2i": rec[1],
                    "r3i": rec[2],
                    "r4i": rec[3],
                    "downsample_ratio": downsample,
                },
            )

            alpha_u8 = refine_alpha(pha, out_w, out_h)
            alpha_proc.stdin.write(alpha_u8.tobytes())

            rgb_full = np.frombuffer(raw_full, dtype=np.uint8).reshape(out_h, out_w, 3).astype(np.float32)
            a_f = alpha_u8[..., None].astype(np.float32) / 255.0
            green_comp = np.clip(rgb_full * a_f + green_bg * (1.0 - a_f), 0, 255).astype(np.uint8)
            green_proc.stdin.write(green_comp.tobytes())

            if sample_dir and frame_idx in (15, 45, 85, 300, 900, 1500):
                Image.fromarray(green_comp, mode="RGB").resize((540, 960), Image.Resampling.BILINEAR).save(
                    sample_dir / f"green_sample_{frame_idx:04d}.jpg",
                    quality=90,
                )

            frame_idx += 1
            if frame_idx % 150 == 0:
                print(f"Processed {frame_idx} frames...", flush=True)
    finally:
        for p in (dec_small.stdout, dec_full.stdout):
            if p:
                p.close()
        for p in (alpha_proc.stdin, green_proc.stdin):
            if p:
                p.close()
        dec_small.terminate()
        dec_full.terminate()
        alpha_proc.wait()
        green_proc.wait()

    print(f"Finished RVM matting: {frame_idx} frames -> alpha={alpha_out}, green={green_out}")
    return 0 if (alpha_proc.returncode == 0 and green_proc.returncode == 0) else 1


if __name__ == "__main__":
    raise SystemExit(main())
