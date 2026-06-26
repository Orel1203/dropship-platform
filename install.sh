#!/bin/bash

echo "🚀 Drop Shipping Platform - Replit Setup"
echo "========================================="

# Install dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo "✅ Installation complete!"
echo ""
echo "📌 To start the application:"
echo "  Backend: npm run dev:backend"
echo "  Frontend: npm run dev:frontend"
echo ""
echo "Or run both in one command:"
echo "  npm run dev"
