param([string]$Blender,[string]$Python='python',[string]$Wheelhouse)
$ErrorActionPreference='Stop'
if ($Blender) { $env:V3_BLENDER=(Resolve-Path -LiteralPath $Blender).Path }
if ($Wheelhouse) { $env:STUDIO_WHEELHOUSE=(Resolve-Path -LiteralPath $Wheelhouse).Path }
& $Python -B (Join-Path $PSScriptRoot 'launch45.py') setup --non-interactive
exit $LASTEXITCODE
