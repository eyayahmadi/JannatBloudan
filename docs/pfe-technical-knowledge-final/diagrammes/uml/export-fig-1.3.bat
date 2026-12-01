@echo off
setlocal
cd /d "%~dp0"
set JAR=%~dp0plantuml.jar
set PUML=%~dp0use-case-global-fig-1.3.puml
set OUT=%~dp0export
if not exist "%JAR%" (
  echo Telechargement plantuml.jar ...
  powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://github.com/plantuml/plantuml/releases/download/v1.2024.8/plantuml-1.2024.8.jar' -OutFile '%JAR%' -UseBasicParsing"
)
if not exist "%OUT%" mkdir "%OUT%"
echo Export SVG et PNG vers %OUT%
java -jar "%JAR%" -tsvg -tpng -o "%OUT%" "%PUML%"
echo.
echo OK: %OUT%\use-case-global-fig-1.3.svg
echo OK: %OUT%\use-case-global-fig-1.3.png
echo Upload le PNG sur Overleaf dans figures/
pause