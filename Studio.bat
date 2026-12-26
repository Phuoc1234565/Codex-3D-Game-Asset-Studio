@echo off
setlocal DisableDelayedExpansion
set "PYTHONUTF8=1"
set "PYTHONPATH="
set "PYTHONHOME="
set "PYTHONNOUSERSITE=1"
pushd "%~dp0" || exit /b 1
if not exist ".venv\Scripts\python.exe" goto missing
".venv\Scripts\python.exe" -B -c "import PIL;assert PIL.__version__=='12.3.0'" >nul 2>&1
if errorlevel 1 goto missing
".venv\Scripts\python.exe" -B Studio\server\main.py %*
set "rc=%errorlevel%"
goto end
:missing
echo Run Setup-Studio.bat first. Install Python 3.11 x64 and Blender 5.3.x.
set "rc=1"
:end
popd
if not "%rc%"=="0" if not "%~1"=="--no-browser" pause
exit /b %rc%
