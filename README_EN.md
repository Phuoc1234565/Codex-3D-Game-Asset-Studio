# Codex 3D Game Asset Studio

Start in **Detailed build** with Mage, Ranger or Elf Archer. Choose a profession and compatible weapon, customize the appearance, select clips and press **Create 3D**. Idle and Walk are selected by default. Run, Jump and three attacks are available. Use **Fantasy weapons** for standalone staff, greatsword or bow. Eyes stay open. **Reference with Codex** requires manual analysis and a compatible recipe. Read the [character walkthrough in Vietnamese](Documentation/Character.md).

## Windows Studio 4.6.0-rc.3

1. Install 64-bit Python 3.11 and Blender 5.3.x. Extract the entire ZIP into a new writable folder.
2. Run **Setup-Studio.bat** once. Internet is required to install Pillow 12.3.0 unless an offline wheel is provided.
3. Run **Studio.bat**, leave the console open, select VI to switch to English and choose **Build sample beacon**. Drag to orbit, download the GLB and find it again in Library.
4. Run **Stop-Studio.bat** to shut down. Runtime stays on your computer. No Node.js or account required.

For image badges, choose a PNG, JPEG or WebP up to 20 MiB and 24 MP. Characters require human or Codex analysis and a compatible recipe. There is no automatic character reconstruction or gear fitting. Keep the old installation separate to roll back. [Studio guide](Documentation/Studio.md) · [Core setup](Documentation/Installation.md)

## Standalone Core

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
