from pathlib import Path
import hashlib
import json
import shutil

root = Path(__file__).resolve().parent.parent
output = root / "_site"
if output.exists():
    shutil.rmtree(output)
output.mkdir()
for item in root.iterdir():
    if item.name in {".git", ".github", ".deployment", "_site"}:
        continue
    target = output / item.name
    if item.is_dir():
        shutil.copytree(item, target)
    else:
        shutil.copy2(item, target)
for entry in json.loads((root / ".deployment/manifest.json").read_text()):
    target = output / entry["path"]
    target.parent.mkdir(parents=True, exist_ok=True)
    digest = hashlib.sha256()
    with target.open("wb") as f:
        for name in entry["parts"]:
            data = (root / name).read_bytes()
            digest.update(data)
            f.write(data)
    if digest.hexdigest() != entry["sha256"]:
        raise ValueError(f"Checksum mismatch: {entry['path']}")
print("Verified and assembled all original assets.")
