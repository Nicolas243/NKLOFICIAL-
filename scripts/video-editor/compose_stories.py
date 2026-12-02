import argparse
import json
import subprocess
from pathlib import Path
from PIL import Image

FFMPEG_EXE = r"C:\Program Files\Kdenlive\bin\ffmpeg.exe"
FFPROBE_EXE = r"C:\Program Files\Kdenlive\bin\ffprobe.exe"


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            FFPROBE_EXE,
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def build_encoder_args() -> list[str]:
    enc_list = subprocess.check_output([FFMPEG_EXE, "-hide_banner", "-encoders"], text=True)
    if "h264_nvenc" in enc_list:
        return ["-c:v", "h264_nvenc", "-preset", "p5", "-cq", "18"]
    return ["-c:v", "libx264", "-crf", "18", "-preset", "medium"]


def render_scroll_clip(
    png_path: Path,
    duration: float,
    out_mp4: Path,
    max_scroll_px: int,
    start_y: int = 0,
    blur: bool = False,
) -> None:
    """Animate smooth cosine vertical scroll over a full-page 1080px Retina PNG."""
    with Image.open(png_path) as im:
        img_w, img_h = im.size

    if img_w != 1080:
        raise ValueError(f"Expected 1080px wide Retina PNG, got {img_w} in {png_path}")

    avail_scroll = max(0, img_h - 1920 - start_y)
    scroll = min(max_scroll_px, avail_scroll)
    y_expr = f"{start_y}+{scroll}*(0.5-0.5*cos(PI*t/{duration:.3f}))"

    vf_parts = [f"crop=1080:1920:0:'{y_expr}'"]
    if blur:
        vf_parts.append("gblur=sigma=12,eq=brightness=-0.16:contrast=1.04")
    vf_parts.append("format=yuv420p")

    cmd = [
        FFMPEG_EXE,
        "-y",
        "-v",
        "error",
        "-loop",
        "1",
        "-r",
        "30",
        "-t",
        f"{duration:.3f}",
        "-i",
        str(png_path),
        "-vf",
        ",".join(vf_parts),
        "-r",
        "30",
        *build_encoder_args(),
        "-pix_fmt",
        "yuv420p",
        str(out_mp4),
    ]
    subprocess.run(cmd, check=True)


def prepare_background_timeline_v4(work: Path, total_dur: float) -> Path:
    retina = work / "retina"
    bg_out = work / "bg_timeline_v4_1080x1920.mp4"

    # Clean, speech-synced scene durations (no ghosting xfade)
    d1 = 5.20
    d2 = 22.60
    d3 = 8.00
    d4 = 8.85
    d5 = 13.15
    d6 = max(12.0, total_dur - (d1 + d2 + d3 + d4 + d5) + 0.15)

    specs = [
        (retina / "page_home.png", d1, work / "bg_01_home.mp4", 650, 0, False),
        (retina / "page_programas.png", d2, work / "bg_02_programas.mp4", 3200, 0, False),
        (retina / "page_celular.png", d3, work / "bg_03_celular.mp4", 1400, 0, False),
        (retina / "page_detail.png", d4, work / "bg_04_detail.mp4", 1800, 0, False),
        (retina / "page_programas.png", d5, work / "bg_05_proof.mp4", 500, 400, True),
        (retina / "page_home.png", d6, work / "bg_06_outro.mp4", 1100, 200, False),
    ]

    clip_inputs = []
    concat_labels = []
    for idx, (png, dur, clip_path, scroll_px, start_y, blur) in enumerate(specs):
        print(f"Rendering Retina scroll clip {idx + 1}/6: {clip_path.name} ({dur:.2f}s)...", flush=True)
        render_scroll_clip(png, dur, clip_path, scroll_px, start_y=start_y, blur=blur)
        clip_inputs.extend(["-i", str(clip_path)])
        concat_labels.append(f"[{idx}:v]")

    overlays = [
        (work / "card_analytics_compact.png", "between(t,0.6,4.2)"),
        (work / "pill_home.png", "between(t,4.2,5.2)"),
        (work / "pill_57.png", "between(t,5.2,35.8)"),
        (work / "pill_step.png", "between(t,35.8,44.65)"),
        (work / "card_analytics_hero.png", "between(t,44.65,57.8)"),
        (work / "card_cta_top.png", f"between(t,62.5,{total_dur:.3f})"),
    ]

    ov_inputs = []
    for ov_path, _ in overlays:
        ov_inputs.extend(["-loop", "1", "-t", f"{total_dur:.3f}", "-i", str(ov_path)])

    filters = [
        f"{''.join(concat_labels)}concat=n={len(specs)}:v=1:a=0,trim=duration={total_dur:.3f},setpts=PTS-STARTPTS[base]"
    ]
    cur = "base"
    base_idx = len(specs)
    for j, (_, cond) in enumerate(overlays):
        nxt = f"ov{j + 1}" if j < len(overlays) - 1 else "bg_final"
        filters.append(f"[{cur}][{base_idx + j}:v]overlay=0:0:enable='{cond}':shortest=1[{nxt}]")
        cur = nxt

    cmd = [
        FFMPEG_EXE,
        "-y",
        "-v",
        "error",
        *clip_inputs,
        *ov_inputs,
        "-filter_complex",
        ";".join(filters),
        "-map",
        "[bg_final]",
        "-t",
        f"{total_dur:.3f}",
        *build_encoder_args(),
        "-pix_fmt",
        "yuv420p",
        str(bg_out),
    ]
    subprocess.run(cmd, check=True)
    return bg_out


def compose_final(
    bg_path: Path,
    speaker_path: Path,
    alpha_path: Path,
    audio_path: Path,
    edge_mask_path: Path,
    scrim_path: Path,
    ass_filename: str,
    work_dir: Path,
    out_path: Path,
    start_sec: float = 0.0,
    duration_sec: float | None = None,
    continue_badge: Path | None = None,
) -> None:
    enc_args = build_encoder_args()
    trim_args = []
    if start_sec > 0:
        trim_args.extend(["-ss", f"{start_sec:.3f}"])
    if duration_sec is not None:
        trim_args.extend(["-t", f"{duration_sec:.3f}"])

    # Inputs:
    # 0: bg_timeline_v4 (trimmed)
    # 1: speaker_trimmed (trimmed)
    # 2: speaker_alpha (trimmed)
    # 3: audio_master (trimmed)
    # 4: speaker_edge_mask.png (520x655 gray)
    # 5: subtitle_scrim.png (1080x1920 RGBA)
    # 6: optional continue_badge
    inputs = [
        *trim_args, "-i", str(bg_path),
        *trim_args, "-i", str(speaker_path),
        *trim_args, "-i", str(alpha_path),
        *trim_args, "-i", str(audio_path),
        "-loop", "1", "-i", str(edge_mask_path),
        "-loop", "1", "-i", str(scrim_path),
    ]

    # Compact bottom-right presenter PiP (520x655 at x=560, y=1265 -> >75% of screen stays free for site!)
    fg_w, fg_h = 520, 655
    fg_x, fg_y = 1080 - fg_w, 1920 - fg_h

    filters = [
        "[0:v][5:v]overlay=0:0:shortest=1[bg_scrim]",
        f"[1:v]crop=1080:1360:0:560,scale={fg_w}:{fg_h}:flags=lanczos,format=rgba[fg_rgb]",
        f"[2:v]crop=1080:1360:0:560,scale={fg_w}:{fg_h}:flags=lanczos,format=gray[raw_a]",
        "[4:v]format=gray[edge_m]",
        "[raw_a][edge_m]blend=all_mode=multiply,split=2[fg_a][fg_a_sh]",
        "[fg_rgb][fg_a]alphamerge[fg_rgba]",
        f"color=c=black:s={fg_w}x{fg_h}:r=30,format=rgba[sh_base]",
        "[fg_a_sh]gblur=sigma=12[sh_a]",
        "[sh_base][sh_a]alphamerge,colorchannelmixer=aa=0.38[shadow_rgba]",
        f"[bg_scrim][shadow_rgba]overlay={fg_x - 8}:{fg_y + 8}:shortest=1[with_sh]",
        f"[with_sh][fg_rgba]overlay={fg_x}:{fg_y}:shortest=1[comp]",
    ]
    last_v = "comp"

    if continue_badge is not None and duration_sec is not None:
        c_start = max(0.0, duration_sec - 2.8)
        inputs.extend(["-loop", "1", "-t", f"{duration_sec:.3f}", "-i", str(continue_badge)])
        filters.append(f"[{last_v}][6:v]overlay=0:0:enable='gte(t,{c_start:.3f})':shortest=1[with_cont]")
        last_v = "with_cont"

    filters.append(f"[{last_v}]ass={ass_filename}[vout]")

    cmd = [
        FFMPEG_EXE,
        "-y",
        "-v",
        "error",
        *inputs,
        "-filter_complex",
        ";".join(filters),
        "-map",
        "[vout]",
        "-map",
        "3:a",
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
        str(out_path),
    ]
    subprocess.run(cmd, cwd=str(work_dir), check=True)


def main() -> int:
    parser = argparse.ArgumentParser(description="Compose Portal NKL Stories v4 full-screen site videos.")
    parser.add_argument("--transcript", required=True, help="Path to transcript_clean.json")
    parser.add_argument("--work-dir", required=True, help="Work directory")
    parser.add_argument("--out-dir", required=True, help="Output directory")
    parser.add_argument("--rebuild-bg", action="store_true", help="Force rebuild bg_timeline_v4_1080x1920.mp4")
    args = parser.parse_args()

    work = Path(args.work_dir).resolve()
    out_dir = Path(args.out_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    data = json.loads(Path(args.transcript).read_text(encoding="utf-8"))
    split_t = float(data["split_time_trimmed"])

    speaker = work / "speaker_trimmed_1080x1920.mp4"
    alpha = work / "speaker_alpha_1080x1920.mp4"
    audio = work / "audio_master.m4a"
    edge_mask = work / "speaker_edge_mask.png"
    scrim = work / "subtitle_scrim.png"
    total_dur = probe_duration(speaker)

    bg_path = work / "bg_timeline_v4_1080x1920.mp4"
    if args.rebuild_bg or not bg_path.exists() or bg_path.stat().st_size < 1_000_000:
        print(f"Building v4 Retina background timeline ({total_dur:.2f}s)...", flush=True)
        bg_path = prepare_background_timeline_v4(work, total_dur)
    else:
        print(f"Reusing cached v4 background timeline: {bg_path}", flush=True)

    full_out = out_dir / "01-nkl-stories-completo-1080x1920.mp4"
    p1_out = out_dir / "02-nkl-story-parte1-1080x1920.mp4"
    p2_out = out_dir / "03-nkl-story-parte2-1080x1920.mp4"

    print("Rendering 01-nkl-stories-completo-1080x1920.mp4...", flush=True)
    compose_final(bg_path, speaker, alpha, audio, edge_mask, scrim, "subtitles_full.ass", work, full_out)

    print(f"Rendering 02-nkl-story-parte1-1080x1920.mp4 (0 -> {split_t:.2f}s)...", flush=True)
    compose_final(
        bg_path,
        speaker,
        alpha,
        audio,
        edge_mask,
        scrim,
        "subtitles_part1.ass",
        work,
        p1_out,
        start_sec=0.0,
        duration_sec=split_t,
        continue_badge=work / "badge_continue_p1.png",
    )

    p2_dur = max(1.0, total_dur - split_t)
    print(f"Rendering 03-nkl-story-parte2-1080x1920.mp4 ({split_t:.2f}s -> {total_dur:.2f}s)...", flush=True)
    compose_final(
        bg_path,
        speaker,
        alpha,
        audio,
        edge_mask,
        scrim,
        "subtitles_part2.ass",
        work,
        p2_out,
        start_sec=split_t,
        duration_sec=p2_dur,
    )
    print("All v4 Stories videos rendered successfully!")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
