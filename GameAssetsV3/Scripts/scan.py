"""Input grouping and deterministic, read-only reference discovery."""
from pathlib import Path
import hashlib
import json
import re
import unicodedata
from control import safe, under
from legacy import read, sha

IMAGES = {".jpg", ".jpeg", ".png", ".webp"}
MODELS = {".blend", ".glb", ".fbx"}
VIEWS = ("front", "side", "back", "3q", "detail")
SKIP = re.compile(r"^(?:[.~$]|thumb(?:nails?)?(?:[_. -]|$)|(?:renders?|outputs?|tmp|cache)$)|_(?:thumb|render)\.", re.I)


def digest(x):
    return hashlib.sha256(json.dumps(x, sort_keys=True).encode()).hexdigest()


def image_format(path):
    """Trust the decoder, not the suffix. Verify both structure and pixel data."""
    from PIL import Image
    with Image.open(path) as im:
        kind = im.format
        if kind not in {"PNG", "WEBP", "JPEG"}:
            raise ValueError(f"Unsupported format {kind} in {path.name}")
        im.verify()
    with Image.open(path) as im:
        im.load()
    return kind


def _stem(p):
    stem = p.stem
    while Path(stem).suffix.lower() in IMAGES:
        stem = Path(stem).stem
    return stem


def _view(p):
    name = _stem(p)
    if name.lower() in VIEWS:
        return p.parent.name, name.lower()
    base, _, tail = name.rpartition("_")
    if base and tail.lower() in VIEWS:
        return base, tail.lower()
    return name, ""


def _files(root):
    for p in sorted(root.rglob("*")):
        if any(SKIP.search(part) for part in p.relative_to(root).parts):
            continue
        if p.is_file() and p.suffix.lower() in IMAGES | MODELS:
            yield p


def _choice(files):
    if not files:
        raise FileNotFoundError("Không tìm thấy ảnh. Chỉ định --input đường/dẫn/ảnh.png")
    if len(files) != 1:
        raise ValueError("Nhiều ứng viên, chỉ định --input rõ ràng\n" + "\n".join(map(str, files)))
    p = files[0]
    image_format(p)
    return p


def find_image(root, explicit=None, manifest=None, name=None):
    """Paths are relative to root. A manifest's image is relative to its own folder."""
    root = Path(root).resolve(strict=True)
    if explicit is not None:
        return _choice([under(root, root / explicit)])
    if manifest is not None:
        m = under(root, root / manifest)
        if not m.is_file():
            raise FileNotFoundError(m)
        item = read(m)
        if "image" in item:
            return _choice([under(root, m.parent / item["image"])])
        name = name or item.get("id")
    candidates = []
    for p in _files(root):
        if p.suffix.lower() not in IMAGES:
            continue
        stem, view = _view(p)
        if not name or stem.casefold() == name.casefold():
            candidates.append(under(root, p))
    # A front view is canonical only within one group.
    if len({(p.parent, _view(p)[0]) for p in candidates}) == 1:
        fronts = [p for p in candidates if _view(p)[1] == "front"]
        if fronts and all(_view(p)[1] for p in candidates):
            candidates = fronts
    return _choice(candidates)


def _config(root, p, stem):
    opts = [p.parent / (stem + ".json"), p.parent / "item.json"]
    if len(p.relative_to(root).parts) > 2:
        opts.append(p.parent.with_name(p.parent.name + ".json"))
    opts.append(p.with_suffix(".json"))
    for candidate in opts:
        if candidate.is_file():
            cfg = read(under(root, candidate))
            if not isinstance(cfg, dict):
                raise ValueError(f"Expected JSON object in {candidate}")
            return cfg
    return {}


def scan(folder):
    folder = Path(folder).resolve()
    groups, seen, ids = {}, {}, {}
    for p in _files(folder):
        rel = p.relative_to(folder)
        if len(rel.parts) < 2:
            continue
        stem, view = _view(p)
        if len(rel.parts) == 2 and _stem(p).lower() in VIEWS:
            stem, view = _stem(p), ""
        asset = re.sub(r"[^\w-]+", "_", unicodedata.normalize("NFC", stem))
        g = groups.setdefault((p.parent, stem), dict(kind=rel.parts[0], paths=[], images={},
                               formats={}, views={}, config={}, id=asset))
        g["paths"].append(str(p))
        try:
            file = under(folder, p)
            if p.suffix.lower() in IMAGES:
                g["formats"][p.name] = image_format(file)
            g["images"][p.name] = sha(file)
            key = view or ("model" if p.suffix.lower() in MODELS else "main")
            if key in g["views"]:
                raise ValueError("Ảnh cùng góc, tách thư mục hoặc đặt tên _front, _side")
            g["views"][key] = p.name
            cfg = _config(folder, p, stem)
            if cfg and g["config"] and cfg != g["config"]:
                raise ValueError("Cấu hình nhiều góc không khớp")
            if cfg:
                g["config"] = cfg
            g["id"] = safe(g["config"].get("id", asset))
        except Exception as exc:
            g["error"] = f"{type(exc).__name__} {exc}"
    # Prefer an explicit recipe when the exact same image appears in two folders.
    for g in sorted(groups.values(), key=lambda item: not item["config"].get("recipe")):
        g["hash"] = digest(sorted(set(g["images"].values())))
        if "error" in g:
            g["error"] += "\n" + "\n".join(g["paths"])
            continue
        if g["hash"] in seen:
            g["duplicate"] = seen[g["hash"]]
            continue
        seen[g["hash"]] = g["paths"][0]
        ids.setdefault(g["id"].casefold(), []).append(g)
    for items in ids.values():
        if len(items) > 1:
            message = "Trùng ID, đặt id riêng trong JSON cạnh ảnh\n" + "\n".join(
                p for item in items for p in item["paths"])
            for item in items:
                item["error"] = message
    return list(groups.values())
