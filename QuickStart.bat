@echo off
setlocal DisableDelayedExpansion
set "PYTHONUTF8=1"
set "PYTHONPATH="
set "PYTHONHOME="
set "PYTHONDONTWRITEBYTECODE=1"
if /i "%~1"=="--non-interactive" set "STUDIO_NONINTERACTIVE=1"
pushd "%~dp0" || exit /b 1
if not exist ".venv\Scripts\python.exe" goto probe
".venv\Scripts\python.exe" -B -c "import sys;sys.exit(sys.version_info < (3,11))" >nul 2>&1
if errorlevel 1 goto probe
".venv\Scripts\python.exe" -B Setup\launch45.py quickstart %*
goto done
:probe
py -3.11 -B -c "import sys" >nul 2>&1
if errorlevel 1 goto fallback
py -3.11 -B Setup\launch45.py quickstart %*
goto done
:fallback
python -B -c "import sys;sys.exit(sys.version_info < (3,11))" >nul 2>&1
if errorlevel 1 goto missing
python -B Setup\launch45.py quickstart %*
goto done
:missing
echo Install Python 3.11 x64 from python.org with Add Python to PATH. Retry Setup.bat.
set "rc=1"
goto finish
:done
set "rc=%errorlevel%"
:finish
popd
if not "%STUDIO_NONINTERACTIVE%"=="1" if not "%rc%"=="0" pause
exit /b %rc%
