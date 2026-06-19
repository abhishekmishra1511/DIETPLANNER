@echo off
echo.
echo ========================================
echo   NutriVital - Clean Restart
echo ========================================
echo.
echo Stopping any running processes...
taskkill /F /IM node.exe 2>nul

echo.
echo Checking environment configuration...
call npm run check-env
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Environment configuration failed!
    pause
    exit /b 1
)

echo.
echo Clearing Vite cache...
if exist node_modules\.vite rmdir /s /q node_modules\.vite

echo.
echo Starting development server...
echo.
echo ========================================
echo   Press Ctrl+C to stop the server
echo ========================================
echo.
npm run dev
