import argparse
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1080, 1920
FONT_BOLD = r"C:\Windows\Fonts\arialbd.ttf"


def load_font(size: int) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(FONT_BOLD, size)
    except OSError:
        return ImageFont.truetype(r"C:\Windows\Fonts\segoeuib.ttf", size)


def draw_rounded_box(draw: ImageDraw.ImageDraw, xy, radius: int, fill, outline=None, width=2):
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)


def build_analytics_card(analytics_img_path: Path, out_path: Path, compact: bool) -> None:
    canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    if compact:
        card_x0, card_y0, card_x1, card_y1 = 56, 130, 1024, 610
        inner_max_h = 305
        f_tag = load_font(22)
        f_chip = load_font(21)
    else:
        card_x0, card_y0, card_x1, card_y1 = 44, 210, 1036, 940
        inner_max_h = 520
        f_tag = load_font(26)
        f_chip = load_font(25)

    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((card_x0, card_y0 + 10, card_x1, card_y1 + 14), radius=32, fill=(0, 0, 0, 195))
    canvas.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(18)))

    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    draw_rounded_box(
        d,
        (card_x0, card_y0, card_x1, card_y1),
        radius=30,
        fill=(10, 15, 26, 244),
        outline=(16, 185, 129, 235),
        width=4,
    )

    tag_text = "CRESCIMENTO REAL • PORTAL NKL" if compact else "RESULTADOS REAIS • PORTAL NKL (GOOGLE ANALYTICS)"
    tag_w = int(d.textlength(tag_text, font=f_tag))
    draw_rounded_box(
        d,
        (card_x0 + 24, card_y0 + 18, card_x0 + 24 + tag_w + 36, card_y0 + 60),
        radius=13,
        fill=(16, 185, 129, 45),
        outline=(16, 185, 129, 200),
        width=2,
    )
    d.text((card_x0 + 42, card_y0 + 27), tag_text, font=f_tag, fill=(110, 231, 183, 255))

    shot = Image.open(analytics_img_path).convert("RGBA")
    inner_w = (card_x1 - card_x0) - 48
    inner_h = min(inner_max_h, int(inner_w * (shot.height / shot.width)))
    shot_resized = shot.resize((inner_w, inner_h), Image.Resampling.LANCZOS)

    img_x = card_x0 + 24
    img_y = card_y0 + 74
    mask = Image.new("L", (inner_w, inner_h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, inner_w, inner_h), radius=16, fill=255)
    shot_rounded = Image.new("RGBA", (inner_w, inner_h), (255, 255, 255, 255))
    shot_rounded.paste(shot_resized, (0, 0), shot_resized)
    layer.paste(shot_rounded, (img_x, img_y), mask)

    chips = [
        ("998 NOVOS (+6.553%)", (59, 130, 246)),
        ("+8.500% VISUALIZACOES", (16, 185, 129)),
        ("1 MIL ATIVOS", (245, 158, 11)),
    ]
    chip_y = img_y + inner_h + 18
    cx = card_x0 + 24
    for text, (r, g, b) in chips:
        tw = int(d.textlength(text, font=f_chip))
        cw = tw + 30
        if cx + cw > card_x1 - 20:
            break
        draw_rounded_box(d, (cx, chip_y, cx + cw, chip_y + 42), radius=12, fill=(r, g, b, 40), outline=(r, g, b, 210), width=2)
        d.text((cx + 15, chip_y + 9), text, font=f_chip, fill=(248, 250, 252, 255))
        cx += cw + 12

    canvas.alpha_composite(layer)
    canvas.save(out_path)


def build_top_pill(text: str, accent_rgb: tuple[int, int, int], out_path: Path) -> None:
    canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(canvas)
    f = load_font(25)
    tw = int(d.textlength(text, font=f))
    bw = min(W - 80, tw + 52)
    bh = 50
    bx0 = (W - bw) // 2
    by0 = 78
    r, g, b = accent_rgb
    draw_rounded_box(d, (bx0, by0, bx0 + bw, by0 + bh), radius=25, fill=(9, 13, 24, 218), outline=(r, g, b, 235), width=2)
    d.text((bx0 + (bw - tw) // 2, by0 + 11), text, font=f, fill=(248, 250, 252, 255))
    canvas.save(out_path)


def build_cta_top(logo_path: Path, out_path: Path) -> None:
    canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    card_x0, card_y0, card_x1, card_y1 = 70, 125, 1010, 505

    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((card_x0, card_y0 + 10, card_x1, card_y1 + 14), radius=30, fill=(0, 0, 0, 195))
    canvas.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(16)))

    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    draw_rounded_box(d, (card_x0, card_y0, card_x1, card_y1), radius=28, fill=(9, 14, 25, 240), outline=(34, 197, 94, 240), width=4)

    if logo_path.exists():
        logo = Image.open(logo_path).convert("RGBA")
        px = logo.load()
        for yy in range(logo.height):
            for xx in range(logo.width):
                r, g, b, a = px[xx, yy]
                if a > 20 and r < 85 and g < 85 and b < 85:
                    px[xx, yy] = (248, 250, 252, a)
        logo.thumbnail((118, 118), Image.Resampling.LANCZOS)
        layer.alpha_composite(logo, ((W - logo.width) // 2, card_y0 + 20))

    f_title = load_font(40)
    f_sub = load_font(26)
    f_url = load_font(34)

    t1 = "PORTAL NKL • 100% GRATUITO"
    d.text(((W - int(d.textlength(t1, font=f_title))) // 2, card_y0 + 146), t1, font=f_title, fill=(255, 255, 255, 255))
    t2 = "57 OPORTUNIDADES + GRUPO NO WHATSAPP"
    d.text(((W - int(d.textlength(t2, font=f_sub))) // 2, card_y0 + 202), t2, font=f_sub, fill=(110, 231, 183, 255))

    pill_w, pill_h = 620, 74
    px0 = (W - pill_w) // 2
    py0 = card_y0 + 260
    draw_rounded_box(d, (px0, py0, px0 + pill_w, py0 + pill_h), radius=37, fill=(22, 163, 74, 255), outline=(187, 247, 208, 255), width=3)
    t3 = "ACESSE: NKLOFICIAL.COM.BR"
    d.text(((W - int(d.textlength(t3, font=f_url))) // 2, py0 + 18), t3, font=f_url, fill=(255, 255, 255, 255))

    canvas.alpha_composite(layer)
    canvas.save(out_path)


def build_continue_p1(out_path: Path) -> None:
    canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(canvas)
    f = load_font(24)
    text = "CONTINUA NO PROXIMO STORY ->"
    tw = int(d.textlength(text, font=f))
    bw, bh = tw + 40, 48
    bx0, by0 = 44, 1340
    draw_rounded_box(d, (bx0, by0, bx0 + bw, by0 + bh), radius=24, fill=(9, 13, 24, 230), outline=(250, 204, 21, 240), width=3)
    d.text((bx0 + 20, by0 + 11), text, font=f, fill=(250, 204, 21, 255))
    canvas.save(out_path)


def build_subtitle_scrim(out_path: Path) -> None:
    """Soft bottom-left radial/linear dark gradient solely behind the subtitle zone."""
    arr = np.zeros((H, W, 4), dtype=np.uint8)
    # Cover x: 0..640, y: 1320..1860 with smooth fade at edges
    yy = np.arange(H, dtype=np.float32)[:, None]
    xx = np.arange(W, dtype=np.float32)[None, :]
    vy = np.clip((yy - 1340.0) / 170.0, 0.0, 1.0) * np.clip((1890.0 - yy) / 140.0, 0.0, 1.0)
    vx = np.clip((630.0 - xx) / 180.0, 0.0, 1.0)
    alpha = (vy * vx * 145.0).astype(np.uint8)
    arr[..., 0] = 6
    arr[..., 1] = 10
    arr[..., 2] = 18
    arr[..., 3] = alpha
    Image.fromarray(arr, mode="RGBA").save(out_path)


def build_speaker_edge_mask(out_path: Path, w: int = 520, h: int = 655) -> None:
    """Soften only the lower-left clipped hoodie edge so presenter blends seamlessly in bottom-right corner."""
    mask = np.full((h, w), 255.0, dtype=np.float32)
    # Feather left edge (x=0..46) progressively stronger below y=290 (hoodie/shoulder area), keep face/hand untouched
    for y in range(h):
        if y > 280:
            strength = min(1.0, (y - 280) / 110.0)
            for x in range(48):
                ramp = x / 47.0
                val = 255.0 * (1.0 - strength * (1.0 - ramp))
                mask[y, x] = val
    Image.fromarray(np.clip(mask, 0, 255).astype(np.uint8), mode="L").save(out_path)


def main() -> int:
    parser = argparse.ArgumentParser(description="Build v4 Story overlays and edge masks.")
    parser.add_argument("--analytics", required=True, help="Analytics PNG path")
    parser.add_argument("--logo", required=True, help="Portal NKL logo path")
    parser.add_argument("--work-dir", required=True, help="Work directory")
    args = parser.parse_args()

    work = Path(args.work_dir).resolve()
    work.mkdir(parents=True, exist_ok=True)

    build_analytics_card(Path(args.analytics), work / "card_analytics_compact.png", compact=True)
    build_analytics_card(Path(args.analytics), work / "card_analytics_hero.png", compact=False)
    build_cta_top(Path(args.logo), work / "card_cta_top.png")
    build_top_pill("PORTAL NKL • 100% GRATUITO", (16, 185, 129), work / "pill_home.png")
    build_top_pill("57 OPORTUNIDADES DE RENDA EXTRA", (59, 130, 246), work / "pill_57.png")
    build_top_pill("PASSO A PASSO + ACESSO DIRETO", (168, 85, 247), work / "pill_step.png")
    build_continue_p1(work / "badge_continue_p1.png")
    build_subtitle_scrim(work / "subtitle_scrim.png")
    build_speaker_edge_mask(work / "speaker_edge_mask.png")
    print("Built v4 overlays and masks in", work)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
