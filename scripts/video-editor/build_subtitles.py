import argparse
import json
from pathlib import Path


def fmt_srt_ts(sec: float) -> str:
    s = max(0.0, sec)
    h = int(s // 3600)
    m = int((s % 3600) // 60)
    sc = int(s % 60)
    ms = int(round((s - int(s)) * 1000))
    if ms == 1000:
        ms = 999
    return f"{h:02d}:{m:02d}:{sc:02d},{ms:03d}"


def fmt_ass_ts(sec: float) -> str:
    s = max(0.0, sec)
    h = int(s // 3600)
    m = int((s % 3600) // 60)
    sc = int(s % 60)
    cs = int(round((s - int(s)) * 100))
    if cs == 100:
        cs = 99
    return f"{h:d}:{m:02d}:{sc:02d}.{cs:02d}"


def collect_words(data: dict, t_start: float, t_end: float) -> list[dict]:
    words = []
    for seg in data["segments"]:
        for w in seg.get("words", []):
            ws = float(w["start"])
            we = float(w["end"])
            if we <= t_start or ws >= t_end:
                continue
            txt = w["word"].strip()
            if not txt:
                continue
            words.append(
                {
                    "start": max(0.0, ws - t_start),
                    "end": max(0.05, min(t_end, we) - t_start),
                    "text": txt,
                }
            )
    return words


def group_words(words: list[dict], max_words: int = 3, max_chars: int = 18) -> list[dict]:
    groups = []
    cur = []
    cur_len = 0
    for w in words:
        wlen = len(w["text"])
        gap = (w["start"] - cur[-1]["end"]) if cur else 0.0
        if cur and (len(cur) >= max_words or cur_len + 1 + wlen > max_chars or gap > 0.45):
            groups.append({"start": cur[0]["start"], "end": cur[-1]["end"], "words": cur})
            cur = []
            cur_len = 0
        cur.append(w)
        cur_len += wlen + (1 if cur_len else 0)
        if w["text"].endswith((".", "!", "?", ",")) and len(cur) >= 2:
            groups.append({"start": cur[0]["start"], "end": cur[-1]["end"], "words": cur})
            cur = []
            cur_len = 0
    if cur:
        groups.append({"start": cur[0]["start"], "end": cur[-1]["end"], "words": cur})

    for i in range(len(groups)):
        if i + 1 < len(groups):
            nxt = groups[i + 1]["start"]
            groups[i]["end"] = min(max(groups[i]["end"], groups[i]["start"] + 0.32), nxt - 0.02)
        else:
            groups[i]["end"] = max(groups[i]["end"], groups[i]["start"] + 0.5)
    return groups


def build_ass(groups: list[dict], out_path: Path) -> None:
    # Alignment=1 (bottom-left), MarginL=48, MarginR=540 keeps subtitles strictly in bottom-left safe zone
    header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: NKL,Arial,52,&H00FFFFFF,&H0022C55E,&H00080B12,&H90000000,-1,0,0,0,100,100,0,0,1,5,2,1,48,540,235,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lines = [header]
    for g in groups:
        words = g["words"]
        for idx, active_w in enumerate(words):
            ev_start = active_w["start"] if idx > 0 else g["start"]
            ev_end = words[idx + 1]["start"] if idx + 1 < len(words) else g["end"]
            if ev_end <= ev_start:
                ev_end = ev_start + 0.08
            parts = []
            for j, w in enumerate(words):
                clean = w["text"].upper().replace("{", "").replace("}", "")
                if j == idx:
                    parts.append(r"{\c&H005EE522&\fscx106\fscy106}" + clean + r"{\c&H00FFFFFF&\fscx100\fscy100}")
                else:
                    parts.append(clean)
            text_line = " ".join(parts)
            lines.append(f"Dialogue: 0,{fmt_ass_ts(ev_start)},{fmt_ass_ts(ev_end)},NKL,,0,0,0,,{text_line}\n")
    out_path.write_text("".join(lines), encoding="utf-8")


def build_srt(groups: list[dict], out_path: Path) -> None:
    blocks = []
    for i, g in enumerate(groups, 1):
        txt = " ".join(w["text"] for w in g["words"])
        blocks.append(f"{i}\n{fmt_srt_ts(g['start'])} --> {fmt_srt_ts(g['end'])}\n{txt}\n")
    out_path.write_text("\n".join(blocks), encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate bottom-left SRT and kinetic ASS subtitles for Portal NKL Stories.")
    parser.add_argument("--transcript", required=True, help="Path to transcript_clean.json")
    parser.add_argument("--work-dir", required=True, help="Work directory")
    parser.add_argument("--out-dir", required=True, help="Output directory for SRT")
    args = parser.parse_args()

    data = json.loads(Path(args.transcript).read_text(encoding="utf-8"))
    t0 = float(data["trim_start"])
    t1 = float(data["trim_end"])
    split_trimmed = float(data["split_time_trimmed"])
    split_abs = t0 + split_trimmed

    work = Path(args.work_dir).resolve()
    out_dir = Path(args.out_dir).resolve()
    work.mkdir(parents=True, exist_ok=True)
    out_dir.mkdir(parents=True, exist_ok=True)

    full_groups = group_words(collect_words(data, t0, t1))
    p1_groups = group_words(collect_words(data, t0, split_abs))
    p2_groups = group_words(collect_words(data, split_abs, t1))

    build_srt(full_groups, out_dir / "nkl-stories-legendas.srt")
    build_ass(full_groups, work / "subtitles_full.ass")
    build_ass(p1_groups, work / "subtitles_part1.ass")
    build_ass(p2_groups, work / "subtitles_part2.ass")
    print(f"Generated v4 subtitles: full={len(full_groups)}, part1={len(p1_groups)}, part2={len(p2_groups)} cues")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
