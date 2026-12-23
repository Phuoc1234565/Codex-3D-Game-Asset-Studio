"""Read-only check of a generated compass card or an explicitly chosen image."""
import argparse
from pathlib import Path
from legacy import R
from scan import find_image, image_format


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path)
    parser.add_argument("--input")
    parser.add_argument("--manifest")
    parser.add_argument("--name")
    args = parser.parse_args()
    base = R / (args.root or ("." if args.input or args.manifest else "Input" if args.name else "Examples/Cards"))
    path = find_image(base, args.input, args.manifest, args.name)
    print(image_format(path), path)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, TypeError, KeyError, ImportError) as error:
        raise SystemExit(str(error)) from error
