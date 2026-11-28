#!/usr/bin/env python3
"""
Fabrica automatizada de videos verticais 9:16 (1080x1920) para Portal NKL.
Usa 9router local (NKL-OPERARIOS) para roteiros PT-BR + edge-tts (pt-BR-AntonioNeural)
+ PIL para layout editorial de alta legibilidade + FFmpeg (-14 LUFS) para MP4 pronto.
"""

from __future__ import annotations

import asyncio
import json
import os
import re
import subprocess
import sys
import urllib.request
from pathlib import Path
from typing import Any

import edge_tts
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "nkl-video" / "factory"
LOGO_PATH = ROOT / "public" / "nkl.png"

NINE_ROUTER_BASE = os.environ.get("NINE_ROUTER_BASE_URL", "http://127.0.0.1:20128/v1").rstrip("/")
NINE_ROUTER_KEY = os.environ.get("NINE_ROUTER_API_KEY", "")
NINE_ROUTER_MODEL = os.environ.get("NINE_ROUTER_FACTORY_MODEL", "cerebras/llama-3.3-70b")
VOICE = "pt-BR-AntonioNeural"

TOPICS: list[dict[str, str]] = [
    {
        "slug": "01-clipping-sem-aparecer",
        "eyebrow": "RENDA EXTRA SEM APARECER",
        "headline": "Empresas pagam por views para voce clipar videos",
        "url_cta": "nkloficial.com.br/programas/clipping-videos-remunerado",
        "brief": (
            "Explique de forma simples e sem promessa falsa como funciona o modelo de Clipping "
            "(Content Rewards): marcas e podcasters pagam por cada 1.000 visualizacoes para voce recortar "
            "momentos virais e postar no TikTok, Reels e Shorts sem precisar aparecer. Cite Whop e OpusClip."
        ),
        "fallback_script": (
            "Voce sabia que marcas e podcasts pagam por visualizacao para voce recortar videos sem aparecer? "
            "Esse modelo se chama clipping. Voce entra em campanhas abertas em plataformas como a Whop, "
            "pega videos autorizados, usa ferramentas como OpusClip ou CapCut para gerar cortes rapidos e posta em contas tematicas. "
            "Nao precisa mostrar o rosto nem investir dinheiro para comecar. "
            "No Portal NKL deixamos o passo a passo completo e gratuito. Acesse nkloficial.com.br barra programas."
        ),
        "bullets": [
            "Sem mostrar o rosto e sem investir R$ 0",
            "Campanhas pagas por 1.000 views (Whop / Clipped)",
            "Passo a passo gratuito em nkloficial.com.br/programas",
        ],
    },
    {
        "slug": "02-mercor-projetos-dolar",
        "eyebrow": "TRABALHO REMOTO EM DOLAR",
        "headline": "Mercor: projetos em dolar treinando IA de casa",
        "url_cta": "nkloficial.com.br/programas/mercor",
        "brief": (
            "Explique de forma clara e realista como funciona a Mercor: plataforma que conecta pessoas "
            "a projetos remotos em dolar (US$ 20 a US$ 120 por hora) para avaliar respostas de IA, gravar audios "
            "ou revisar textos e codigo. Deixe claro que exige entrevista inicial por IA e nao ha ganho garantido."
        ),
        "fallback_script": (
            "Se voce quer trabalhar remoto ganhando em dolar sem cair em golpe, vale conhecer a Mercor. "
            "Ela conecta profissionais e generalistas a laboratorios de inteligencia artificial que pagam por hora "
            "para avaliar respostas, gravar audios ou revisar textos tecnicos. "
            "O cadastro pede curriculo e uma entrevista curta conduzida por IA. "
            "A aprovacao depende da demanda, mas tudo e transparente. "
            "Veja os detalhes e o link oficial no Portal NKL em nkloficial.com.br barra programas."
        ),
        "bullets": [
            "Projetos remotos em dolar (US$ 20 a US$ 120/h)",
            "Areas: geral, audio, textos, codigo e especialistas",
            "Guia e link oficial em nkloficial.com.br/programas",
        ],
    },
    {
        "slug": "03-guia-ia-renda-extra",
        "eyebrow": "GUIA GRATUITO DE IA",
        "headline": "Qual IA usar para criar sites e fazer renda extra",
        "url_cta": "nkloficial.com.br/ia/guia-ferramentas",
        "brief": (
            "Apresente o novo Guia de Ferramentas de IA gratuito do Portal NKL, separado por objetivo real: "
            "Claude e ChatGPT para o dia a dia, Lovable e Bolt para criar sites sem programar, Manus como agente "
            "autonomo e OpusClip para cortes. Convide a acessar sem medo e testar no plano gratuito."
        ),
        "fallback_script": (
            "Muita gente trava com inteligencia artificial porque acha que precisa aprender cinquenta ferramentas ao mesmo tempo. "
            "No novo Guia de IA do Portal NKL, separamos tudo por objetivo real: Claude e ChatGPT para o dia a dia, "
            "Lovable e Bolt para criar sites sem programar, Manus para tarefas autonomas e OpusClip para cortes rapidos. "
            "Cada ferramenta mostra se tem plano gratis e como usar para gerar renda extra de verdade. "
            "Acesse gratuitamente em nkloficial.com.br barra ia barra guia traço ferramentas."
        ),
        "bullets": [
            "Dia a dia: Claude, ChatGPT, Gemini e Perplexity",
            "Criar sites sem programar: Lovable, Bolt e Cursor",
            "Mapa gratuito em nkloficial.com.br/ia/guia-ferramentas",
        ],
    },
]


def load_env_key() -> str:
    if NINE_ROUTER_KEY:
        return NINE_ROUTER_KEY
    env_file = ROOT / ".env.local"
    if env_file.exists():
        for line in env_file.read_text(encoding="utf-8", errors="ignore").splitlines():
            if line.startswith("NINE_ROUTER_API_KEY="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    return ""


def generate_script_via_9router(topic: dict[str, Any]) -> tuple[str, str]:
    api_key = load_env_key()
    prompt = (
        "Escreva um roteiro curto de narracao para Instagram Reels / TikTok em portugues do Brasil "
        "(entre 55 e 75 palavras, leitura fluida em cerca de 28 segundos). "
        "Regras obrigatorias: zero emojis, zero markdown, zero promessas de dinheiro facil, tom humano e direto, "
        "termine convidando para acessar nkloficial.com.br.\n\n"
        f"Tema: {topic['headline']}\n"
        f"Contexto: {topic['brief']}\n"
        "Retorne apenas o texto falado da narracao."
    )
    payload = json.dumps(
        {
            "model": NINE_ROUTER_MODEL,
            "temperature": 0.5,
            "max_tokens": 260,
            "messages": [
                {"role": "system", "content": "Voce e roteirista senior do Portal NKL. Escreva apenas portugues falado limpo, sem emojis nem asteriscos."},
                {"role": "user", "content": prompt},
            ],
        }
    ).encode("utf-8")
    headers = {"Content-Type": "application/json"}
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"

    try:
        req = urllib.request.Request(f"{NINE_ROUTER_BASE}/chat/completions", data=payload, headers=headers, method="POST")
        with urllib.request.urlopen(req, timeout=25) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        text = (data.get("choices") or [{}])[0].get("message", {}).get("content", "").strip()
        text = re.sub(r"[*_#`]+", "", text)
        text = re.sub(r"\s+", " ", text).strip()
        if len(text.split()) >= 30:
            return text, f"9router:{NINE_ROUTER_MODEL}"
    except Exception as exc:
        print(f"[factory] 9router fallback em {topic['slug']}: {exc}")

    return topic["fallback_script"], "fallback"


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: Any, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        trial = f"{current} {word}".strip()
        bbox = draw.textbbox((0, 0), trial, font=font)
        if bbox[2] - bbox[0] <= max_width or not current:
            current = trial
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def build_background_frame(topic: dict[str, Any], out_png: Path) -> None:
    w, h = 1080, 1920
    img = Image.new("RGBA", (w, h), (9, 15, 28, 255))
    draw = ImageDraw.Draw(img)

    # Gradiente vertical limpo
    for y in range(h):
        ratio = y / h
        r = int(11 + 14 * (1 - ratio))
        g = int(20 + 22 * (1 - ratio))
        b = int(38 + 30 * (1 - ratio))
        draw.line([(0, y), (w, y)], fill=(r, g, b, 255))

    # Moldura editorial superior
    draw.rounded_rectangle([(64, 120), (w - 64, 1780)], radius=42, fill=(17, 30, 51, 228), outline=(56, 189, 248, 120), width=3)

    # Logo NKL
    if LOGO_PATH.exists():
        logo = Image.open(LOGO_PATH).convert("RGBA").resize((120, 120), Image.Resampling.LANCZOS)
        img.paste(logo, (110, 170), logo)

    font_brand = load_font(34, bold=True)
    font_eyebrow = load_font(28, bold=True)
    font_title = load_font(62, bold=True)
    font_bullet = load_font(36, bold=False)
    font_cta = load_font(32, bold=True)

    draw.text((255, 195), "PORTAL NKL", fill=(248, 250, 252, 255), font=font_brand)
    draw.text((255, 240), topic["eyebrow"], fill=(249, 115, 22, 255), font=font_eyebrow)

    # Titulo principal
    y_cursor = 345
    for line in wrap_text(draw, topic["headline"], font_title, w - 220):
        draw.text((110, y_cursor), line, fill=(248, 250, 252, 255), font=font_title)
        y_cursor += 78

    # Linha divisoria
    y_cursor += 20
    draw.rounded_rectangle([(110, y_cursor), (420, y_cursor + 8)], radius=4, fill=(249, 115, 22, 255))
    y_cursor += 50

    # Cartoes de destaque
    for bullet in topic["bullets"]:
        lines = wrap_text(draw, bullet, font_bullet, w - 280)
        box_h = 34 + len(lines) * 48
        draw.rounded_rectangle(
            [(110, y_cursor), (w - 110, y_cursor + box_h)],
            radius=22,
            fill=(11, 21, 38, 235),
            outline=(56, 189, 248, 90),
            width=2,
        )
        draw.rounded_rectangle([(134, y_cursor + 24), (146, y_cursor + box_h - 24)], radius=6, fill=(56, 189, 248, 255))
        ty = y_cursor + 18
        for bline in lines:
            draw.text((170, ty), bline, fill=(226, 232, 240, 255), font=font_bullet)
            ty += 48
        y_cursor += box_h + 24

    # CTA inferior acima da area segura
    cta_y = 1610
    draw.rounded_rectangle([(110, cta_y), (w - 110, cta_y + 104)], radius=24, fill=(249, 115, 22, 255))
    cta_text = topic["url_cta"]
    tb = draw.textbbox((0, 0), cta_text, font=font_cta)
    tx = (w - (tb[2] - tb[0])) // 2
    draw.text((tx, cta_y + 32), cta_text, fill=(9, 11, 16, 255), font=font_cta)

    img.convert("RGB").save(out_png, quality=95)


def format_ass_time(seconds: float) -> str:
    h = int(seconds // 3600)
    m = int((seconds % 3600) // 60)
    s = seconds % 60
    return f"{h}:{m:02d}:{s:05.2f}"


async def synthesize_voice_and_ass(script: str, audio_mp3: Path, ass_path: Path) -> None:
    communicate = edge_tts.Communicate(script, VOICE, rate="+6%")
    boundaries: list[tuple[float, float, str]] = []
    with open(audio_mp3, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start = chunk["offset"] / 10_000_000.0
                dur = chunk["duration"] / 10_000_000.0
                boundaries.append((start, start + dur, chunk["text"]))

    header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Segoe UI,52,&H00FFFFFF,&H0038BDF8,&H00090B10,&H80090B10,1,0,0,0,100,100,0,0,1,4,0,2,90,90,360,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    events: list[str] = []
    chunk_size = 5
    for i in range(0, len(boundaries), chunk_size):
        group = boundaries[i : i + chunk_size]
        if not group:
            continue
        start_t = group[0][0]
        end_t = max(group[-1][1], start_t + 0.4)
        line = " ".join(item[2] for item in group).replace("\n", " ").strip()
        events.append(f"Dialogue: 0,{format_ass_time(start_t)},{format_ass_time(end_t)},Default,,0,0,0,,{line}")

    ass_path.write_text(header + "\n".join(events) + "\n", encoding="utf-8")


def render_mp4(bg_png: Path, audio_mp3: Path, ass_path: Path, out_mp4: Path) -> None:
    ass_escaped = str(ass_path).replace("\\", "/").replace(":", "\\:")
    cmd = [
        "ffmpeg",
        "-y",
        "-loop",
        "1",
        "-i",
        str(bg_png),
        "-i",
        str(audio_mp3),
        "-vf",
        f"scale=1080:1920,ass='{ass_escaped}'",
        "-af",
        "loudnorm=I=-14:TP=-1.5:LRA=11",
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        "21",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-shortest",
        "-movflags",
        "+faststart",
        str(out_mp4),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


async def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    captions_md = ["# Lote Fabrica de Videos Portal NKL (9:16 Reels / TikTok / Shorts)\n"]

    for topic in TOPICS:
        slug = topic["slug"]
        work_dir = OUT_DIR / slug
        work_dir.mkdir(parents=True, exist_ok=True)

        script, source = generate_script_via_9router(topic)
        bg_png = work_dir / "bg.png"
        audio_mp3 = work_dir / "voice.mp3"
        ass_path = work_dir / "captions.ass"
        out_mp4 = OUT_DIR / f"{slug}-1080x1920.mp4"

        build_background_frame(topic, bg_png)
        await synthesize_voice_and_ass(script, audio_mp3, ass_path)
        render_mp4(bg_png, audio_mp3, ass_path, out_mp4)

        size_mb = out_mp4.stat().st_size / (1024 * 1024)
        print(f"OK {out_mp4.name} ({size_mb:.2f} MB) | fonte roteiro: {source}")
        captions_md.append(
            f"## {slug}\n"
            f"- Arquivo: `{out_mp4.name}` ({size_mb:.2f} MB)\n"
            f"- Fonte do roteiro: `{source}`\n"
            f"- Roteiro falado: {script}\n"
            f"- Legenda pronta: {topic['headline']}. Confira o guia completo e gratuito em https://{topic['url_cta']} #rendaextra #inteligenciaartificial #trabalhoremoto #portalnkl\n"
        )

    (OUT_DIR / "LEGENDA-E-HASHTAGS.md").write_text("\n".join(captions_md), encoding="utf-8")
    print(f"LOTE CONCLUIDO EM: {OUT_DIR}")


if __name__ == "__main__":
    asyncio.run(main())
