#!/bin/bash

# WeatherStack Pro - Start Script
echo "=========================================="
echo "  WeatherStack Pro - Weather SaaS App"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo ""
    echo "To run this app, please install Node.js:"
    echo ""
    echo "Option 1 - Using Homebrew (recommended):"
    echo "  1. Install Homebrew:"
    echo "     /bin/bash -c \"\$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""
    echo ""
    echo "  2. Install Node.js:"
    echo "     brew install node"
    echo ""
    echo "Option 2 - Download from nodejs.org:"
    echo "  1. Visit: https://nodejs.org/"
    echo "  2. Download the LTS version for macOS"
    echo "  3. Run the installer"
    echo ""
    echo "Option 3 - Using nvm:"
    echo "  1. Install nvm:"
    echo "     curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash"
    echo ""
    echo "  2. Install Node.js:"
    echo "     nvm install 20"
    echo ""
    exit 1
fi

echo "✅ Node.js found: \$(node --version)"
echo "✅ npm found: \$(npm --version)"
echo ""

# Navigate to app directory
cd "\$(dirname "\$0")"

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    if [ \$? -ne 0 ]; then
        echo "❌ Failed to install dependencies"
        exit 1
    fi
    echo "✅ Dependencies installed"
    echo ""
fi

# Start the development server
echo "🚀 Starting WeatherStack Pro..."
echo ""
echo "Once started, open your browser and go to:"
echo "  ➜  http://localhost:5173"
echo ""
npm run dev
