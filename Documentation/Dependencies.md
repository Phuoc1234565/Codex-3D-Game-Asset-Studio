# External tools

Install tools separately. This source tree contains no installers, wheels, bundled Python runtime or optional artwork packs. Keep upstream notices if redistributing dependencies. No third-party permissions are granted here.

| Component | Usage | Upstream terms |
|---|---|---|
| CPython 3.11 | Launchers and standard library | [PSF license and notices](https://docs.python.org/3.11/license.html) |
| Pillow 12.3.0 | Installed by pip into the local virtual environment | [MIT-CMU and component notices](https://github.com/python-pillow/Pillow/blob/main/LICENSE) |
| Blender 5.3 and bpy | Geometry, export and validation | [GPL and Blender licensing guidance](https://www.blender.org/about/license/) |
| NumPy | Inside Blender | [BSD and bundled components](https://numpy.org/doc/stable/license.html) |
| GCC or Clang | Optional CPU rendering | [GCC](https://gcc.gnu.org/onlinedocs/gcc/Copying.html) and [LLVM](https://llvm.org/docs/DeveloperPolicy.html) |
| FFmpeg and ffprobe | Optional video | [Build-specific LGPL or GPL terms](https://ffmpeg.org/legal.html) |

Check Blender compatibility and licensing for scripts importing bpy before distribution. Rights in source images and generated content must be reviewed separately.
