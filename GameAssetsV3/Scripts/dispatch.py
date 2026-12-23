"""Inspect the V3 contract or resolve a reference. Never start historical jobs."""
import argparse
import json
from pathlib import Path
from scan import find_image
from legacy import R, V, read


def contract():
    data = read(V / "Config/contracts/v3.json")
    if not data or data.get("version") != "3.0" or data.get("schema_version") != 3:
        raise ValueError("Expected V3 contract version 3.0")
    actions = data["actions"]
    if not actions or not all(isinstance(a, str) and a.isidentifier() for a in actions) or len(set(actions)) != len(actions):
        raise ValueError("Invalid or repeated Action")
    return data


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=R)
    parser.add_argument("--input")
    parser.add_argument("--manifest")
    parser.add_argument("--name")
    args = parser.parse_args()
    data = contract()
    print(json.dumps({"version": data["version"], "actions": data["actions"]}))
    if args.input or args.manifest or args.name:
        print(find_image(R / args.root, args.input, args.manifest, args.name))


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, TypeError, KeyError, ImportError) as error:
        raise SystemExit(str(error)) from error
