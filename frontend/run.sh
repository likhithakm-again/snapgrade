#!/bin/bash
# SnapGrade Frontend Setup Script

echo "╔════════════════════════════════════════╗"
echo "║     SnapGrade - Frontend Setup         ║"
echo "╚════════════════════════════════════════╝"
echo ""

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ Error: index.html not found!"
    echo "Please run this script from the frontend directory:"
    echo "  cd snapgrade_clean/frontend"
    exit 1
fi

echo "✓ Found frontend files"
echo ""

# Check for Python
if command -v python3 &> /dev/null; then
    PYTHON_CMD="python3"
    echo "✓ Python 3 found"
elif command -v python &> /dev/null; then
    PYTHON_CMD="python"
    echo "✓ Python 2 found"
else
    echo "⚠️  Python not found. You can still open index.html directly in your browser."
    echo ""
    echo "To run with a local server, install Python from: https://python.org"
    exit 0
fi

echo ""
echo "Starting local server..."
echo "────────────────────────────────────────"
echo ""
echo "📍 Access the application at:"
echo "   http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo "────────────────────────────────────────"
echo ""

$PYTHON_CMD -m http.server 8000
