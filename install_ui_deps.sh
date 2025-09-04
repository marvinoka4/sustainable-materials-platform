#!/bin/bash

# Install UI Dependencies Script
# Adds Tailwind CSS and modern UI components

set -e

echo "🎨 Installing modern UI dependencies..."

cd frontend

# Install Tailwind CSS and dependencies
npm install -D tailwindcss@^3.3.5 autoprefixer@^10.4.16 postcss@^8.4.31

# Install UI component libraries
npm install @headlessui/react@^1.7.17 @heroicons/react@^2.0.18 framer-motion@^10.16.4

echo "✅ UI dependencies installed!"
echo ""
echo "🚀 Ready to start with modern UI:"
echo "   ./start_demo.sh"