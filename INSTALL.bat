@echo off
echo ============================================
echo  Simplify3x HR Portal - Installation
echo ============================================
echo.

echo [1/3] Checking Node.js installation...
node --version
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js found!
echo.

echo [2/3] Installing dependencies...
echo This may take a few minutes...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Installation failed!
    pause
    exit /b 1
)
echo.

echo [3/3] Installation complete!
echo.
echo ============================================
echo  Setup Complete! 
echo ============================================
echo.
echo To start the application, run:
echo   npm start
echo.
echo The app will open at http://localhost:3000
echo.
echo Press any key to start the application now...
pause > nul

echo.
echo Starting development server...
npm start
