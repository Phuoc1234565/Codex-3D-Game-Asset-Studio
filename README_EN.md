# Codex 3D Game Asset Studio

[Tiếng Việt](README.md) · [English](README_EN.md) · Windows x64 · [Python 3.11](https://www.python.org/downloads/windows/) · [Blender 5.3.x](https://www.blender.org/download/) · 4.5.0-rc.2

Generate editable Blender scenes and GLB models locally. QuickStart builds a coastal beacon entirely from geometry. Badge prints your image on a model. Other workflows use a JSON recipe and a reference image. They do not infer arbitrary geometry from pixels.

<p align="center"><img src="Media/beacon.png" width="300" alt="QuickStart · Coastal beacon"> <img src="Media/compass.png" width="300" alt="Badge · Compass"></p>

## QuickStart

Extract into a new writable directory. Open PowerShell there and run each command separately. Setup needs internet access for Pillow 12.3.0 or a local wheel. Stop on errors. QuickStart needs no image, optional pack or Codex.

~~~powershell
.\Setup.bat
.\Doctor.bat
.\QuickStart.bat
~~~

Open the preview, source.blend and model.glb in the folder below. Start.bat watches Input. Generate.bat runs a single scan. Only use images you have permission to process and share.

**Output/Items/coastal_beacon/v001/**

[Full guide](Documentation/Guide_EN.md) · [JSON](capabilities.json) · [CLI](Documentation/Architecture.md) · [FAQ](Documentation/Troubleshooting.md) · [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md) · [Dependencies](Documentation/Dependencies.md)
