@echo off
setlocal DisableDelayedExpansion
pushd "%~dp0" || exit /b 1
call Setup.bat %*
set "rc=%errorlevel%"
if "%rc%"=="0" echo Ready - Run Studio.bat
popd
exit /b %rc%
