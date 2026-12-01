"""Copy and re-encode the images the project page uses (run from any directory).

Sources: benchmark_release/data (aligned Before, real After, boxes), the Figure 1 Track 2 export
(editor outputs + official judge verdicts) and the pipeline-figure originals (alignment example).
Writes static/hero, static/demo, static/align and static/data.js. Images are WebP, metadata stripped."""
import json, os
from PIL import Image

REPO = "/home/luong.tran/urban-intervention-dataset-pipeline"
SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REL = f"{REPO}/benchmark_release/data"
T2X = f"{REPO}/analysis/paper_assets/teaser/track2_export/sample-us-039-96b21ae3aa50"
ALN = f"{REPO}/analysis/paper_assets/fig_pipeline_originals/2_image_preparation"

def save(src, dst, width):
    im = Image.open(src).convert("RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.save(dst, "WEBP", quality=84, method=6)
    return list(im.size)

S = {json.loads(l)["sample_id"]: json.loads(l) for l in open(f"{REL}/samples.jsonl")}
def words(k): return k.replace("_", " ")

# ---------- hero: four real projects, changed boxes linked to their objectives ----------
HERO = [
    ("sp", "sample-br-007-e675536f85da", "São Paulo, Brazil"),
    ("gr", "sample-fr-015-2f074df88892", "Grenoble, France"),
    ("bo", "sample-co-003-ce62761c5753", "Bogotá, Colombia"),
    ("hk", "sample-hk-005-23d5527f03d2", "Hong Kong"),
]
hero = []
for key, sid, place in HERO:
    s = S[sid]
    size = save(f"{REL}/images/{sid}/before.png", f"{SITE}/static/hero/{key}_before.webp", 1400)
    save(f"{REL}/images/{sid}/after.png", f"{SITE}/static/hero/{key}_after.webp", 1400)
    save(f"{REL}/images/{sid}/after.png", f"{SITE}/static/hero/{key}_thumb.webp", 360)
    hero.append({
        "key": key, "place": place, "size": size,
        "objectives": [{"id": k, "text": v} for k, v in s["objectives"].items()],
        "boxes": [{"name": words(k), "serves": b["serves"], "xyxy": b["after_xyxy"]}
                  for k, b in s["boxes"].items() if b["status"] == "changed"],
    })

# ---------- demo: Figure 1 sample (Alexandria), box numbers as in Figure 1 ----------
sid = "sample-us-039-96b21ae3aa50"; s = S[sid]
demo_size = save(f"{REL}/images/{sid}/before.png", f"{SITE}/static/demo/before.webp", 1400)
save(f"{REL}/images/{sid}/after.png", f"{SITE}/static/demo/after.webp", 1400)
NUM = {"1": "pedestrian_refuge", "2": "central_lanes", "3": "left_diamond_sign", "4": "crossing_warning_sign",
       "5": "right_sidewalk", "6": "painted_bike_buffer", "7": "right_curb", "8": "bike_delineators"}
boxes = [{"n": n, "name": words(k), "status": s["boxes"][k]["status"], "serves": s["boxes"][k]["serves"],
          "xyxy": s["boxes"][k]["after_xyxy"]} for n, k in NUM.items()]

t2 = json.load(open(f"{T2X}/track2.json"))
PAPER_EDITORS = ["GPT Image 2.6 Sunburst", "SenseNova-U1.5", "FLUX.2 klein 4B", "Qwen-Image 2.1 Turbo",
                 "Boogu-Image 0.1 Edit Turbo", "LongCat-Image-Edit", "Lance 3B", "OmniGen2", "BAGEL 7B MoT"]
tasks = {}
for t in t2["track2"]:
    tid = t["task_id"].split(":")[1]
    if tid not in ("G1", "G2-2"):          # G2-2 = the bike-safety objective shown in Figure 1
        continue
    key = "G1" if tid == "G1" else "G2"
    eds = []
    for e in PAPER_EDITORS:
        fn = e.replace(" ", "_")
        save(f"{T2X}/editors/{fn}__{tid}.png", f"{SITE}/static/demo/{key}_{fn}.webp", 900)
        eds.append({"name": e, "img": f"static/demo/{key}_{fn}.webp", "answers": t["verdicts"][e]})
    tasks[key] = {"prompt": t["prompt"], "checklist": [{"cid": q["cid"], "q": q["question"], "role": q["role"]}
                                                       for q in t["checklist"]], "editors": eds}

# ---------- alignment example (Figure 2, viewpoint alignment) ----------
align = {
    "published": save(f"{ALN}/real_Before__cz-006_real_before.jpg", f"{SITE}/static/align/published_before.webp", 900),
    "aligned": save(f"{ALN}/aligned_Before__cz-006_before.png", f"{SITE}/static/align/aligned_before.webp", 900),
    "after": save(f"{ALN}/After__cz-006_after.png", f"{SITE}/static/align/real_after.webp", 900),
}

data = {"hero": hero, "demo": {"size": demo_size, "objectives": s["objectives"], "setting": s["setting"],
                               "boxes": boxes, "tasks": tasks}, "align": align}
with open(f"{SITE}/static/data.js", "w") as f:
    f.write("window.SITE_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
print("ok", {h["key"]: len(h["boxes"]) for h in hero}, list(tasks), align)
