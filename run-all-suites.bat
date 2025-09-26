@echo off
setlocal enabledelayedexpansion

set "ENV=stage"
if not "%1"=="" set "ENV=%1"
echo Running in environment: %ENV%

if not exist suites.txt (
    echo suites.txt not found. Exiting.
    exit /b 1
)

for /f "delims=" %%A in (suites.txt) do (
    echo Running suite: %%A
    call npm run %%A -- %ENV% headless
    if !errorlevel! neq 0 (
        echo Suite %%A failed.
        exit /b 1
    )
)

echo All test suites have completed successfully.
exit /b 0