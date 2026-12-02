import json
from pathlib import Path

src = Path(r"C:\Users\Nicolas Santos\NKLOFICIAL--main\portal-nkl\nkl-video\work\transcript.json")
data = json.loads(src.read_text(encoding="utf-8"))


def set_words(seg: dict, new_words: list[str]) -> None:
    assert len(seg["words"]) == len(new_words), (seg["id"], len(seg["words"]), len(new_words))
    for w, nw in zip(seg["words"], new_words):
        w["word"] = nw
    seg["text"] = "".join(nw for nw in new_words).strip()


for seg in data["segments"]:
    sid = seg["id"]
    if sid == 0:
        seg["words"][1]["word"] = " pessoal,"
        seg["text"] = "".join(w["word"] for w in seg["words"]).strip()
    elif sid == 3:
        for w in seg["words"]:
            if w["word"].strip() == "gestante":
                w["word"] = " bastante"
            elif w["word"].strip() == "tensa":
                w["word"] = " tempo"
        seg["text"] = "".join(w["word"] for w in seg["words"]).strip()
    elif sid == 5:
        for w in seg["words"]:
            if w["word"].strip() == "ensina":
                w["word"] = " que ensina"
        seg["text"] = "".join(w["word"] for w in seg["words"]).strip()
    elif sid == 6:
        set_words(
            seg,
            [
                " o", " que", " fazer,", " vai", " direto", " para", " a",
                " plataforma,", " não", " precisa", " pagar", " nada,",
                " porque", " você", " não", " está", "",
            ],
        )
    elif sid == 7:
        set_words(seg, [" trabalhando,", " então", " não", " tem que", " pagar", " para", " trabalhar."])
    elif sid == 8:
        set_words(
            seg,
            [
                " E", " é", " totalmente", "", " gratuito,", " mostrei",
                " no", " começo,", " vou", " mostrar", " de", " volta,",
                " tem", " bastante", " gente", " que",
            ],
        )
    elif sid == 9:
        if seg["words"][4]["word"].strip() == "ela":
            seg["words"][4]["word"] = " e"
        seg["text"] = "".join(w["word"] for w in seg["words"]).strip()

data["trim_start"] = 4.00
data["trim_end"] = 74.60
data["split_time_trimmed"] = 44.65

out = Path(r"C:\Users\Nicolas Santos\NKLOFICIAL--main\portal-nkl\nkl-video\work\transcript_clean.json")
out.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
for s in data["segments"]:
    print(f"[{s['id']}] {s['text']}")
