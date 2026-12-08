@echo off
setlocal
cd /d "%~dp0" || goto error
if not exist "node_modules\vite\package.json" goto online
where node.exe >nul 2>&1 || goto online
node.exe tools\play-local.mjs
if errorlevel 1 goto error
exit /b 0

:online
echo Opening Magnanimous on GitHub Pages. Local play needs Node.js and npm ci.
start "" "https://belzuncessousa-rgb.github.io/project_magnanimous/"
exit /b 0

:error
echo Could not start Magnanimous. You can play at https://belzuncessousa-rgb.github.io/project_magnanimous/
pause
exit /b 1
