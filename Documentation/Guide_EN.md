# Local guide

[Home](../README_EN.md) · [Tiếng Việt](Guide.md)

Install Python 3.11 x64 and Blender 5.3.x. Set V3_BLENDER to the executable if necessary. For offline setup set STUDIO_WHEELHOUSE to a directory with the matching Pillow 12.3.0 wheel. Run Setup.bat, Doctor.bat and QuickStart.bat. Open Output/Items/coastal_beacon/v001. Keep edits in another folder.

## Two examples

In a fresh installation with Watch stopped, run each line once from PowerShell. Skip the first line if the card already exists.

~~~powershell
.\.venv\Scripts\python.exe -B Examples\samples.py
Copy-Item Examples/Cards/Compass.png Input/Items/Badge/
Copy-Item Examples/Cards/Compass.png Input/Weapons/practice.png
Copy-Item Examples/practice.json Input/Weapons/
.\Generate.bat
~~~

The printed compass under Output/Items uses the actual pixels. The practice sword in Output/Weapons uses the JSON dimensions and colors. The same image serves only as a reference there. Check current.json, then preview.png, source.blend, model.glb, qa.json and metadata.json in the selected version.

## Working with your files

Use PNG, JPEG or WebP up to 20 MiB and 24 million pixels. Name the UTF-8 JSON file after the image stem, up to 64 KiB. For several views use front.png, side.png and item.json in a separate subfolder per asset. Supply recipe and palette with 5 or 6 hex colors. Use prop with shape beacon, crate, potion or tree in Items or Environment, tile in Tiles and faceted_sword in Weapons. Characters and NPCs use humanoid with profession mage, healer, warrior, assassin, fighter, tank or lancer. Idle is the default clip. Sprites need GCC or Clang and 8 or 16 directions. Equipment and Monsters have no automatic recipe.

Run Start.bat to watch for changes. Missing recipes appear in Output/Requests. Stop with Ctrl+C or create Output/STOP.watch and rename it before restarting. Check Output/Errors and run Generate.bat --retry after correcting a failure. A busy worker exits with code 3. Keep backups before upgrading. No optional asset packs, legacy equipment commands or character examples are included. For CLI help use .venv/Scripts/python.exe -B GameAssetsV3/Scripts/main.py --help. Video encoding needs FFmpeg.
