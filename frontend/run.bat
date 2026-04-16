#!/bin/bash
<!-- SnapGrade Frontend - Windows Quick Start -->

@echo off
REM SnapGrade Frontend Setup for Windows

echo.
echo ╔════════════════════════════════════════╗
echo ║     SnapGrade - Windows Quick Start    ║
echo ╚════════════════════════════════════════╝
echo.

REM Check if we're in the right directory
if not exist "index.html" (
    echo ❌ Error: index.html not found!
    echo Please run this script from the frontend directory:
    echo   cd snapgrade_clean\frontend
    pause
    exit /b 1
)

echo ✓ Frontend files found
echo.

REM Try to find Python
where python >nul 2>nul
if %errorlevel% equ 0 (
    echo ✓ Python found
    echo.
    echo Starting local server...
    echo ────────────────────────────────────────
    echo.
    echo 📍 Access the application at:
    echo    http://localhost:8000
    echo.
    echo Press Ctrl+C to stop the server
    echo ────────────────────────────────────────
    echo.
    
    python -m http.server 8000
    
) else (
    echo ⚠️  Python not found. You can still open index.html directly!
    echo.
    echo To run with a local server:
    echo   1. Install Python from: https://python.org
    echo   2. Run this script again
    echo.
    echo To start right now:
    echo   1. Open folder: snapgrade_clean\frontend
    echo   2. Double-click: index.html
    echo   3. Browser opens and app runs!
    echo.
    pause
)
