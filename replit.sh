#!/bin/bash

# Replit Run Configuration
# This script sets up and runs the Drop Shipping Platform on Replit

echo "🌍 Drop Shipping Platform - Replit Runner"
echo "=========================================="
echo ""

# Check if node_modules exists, if not install
if [ ! -d "node_modules" ]; then
  echo "📦 Installing root dependencies..."
  npm install
fi

if [ ! -d "backend/node_modules" ]; then
  echo "📦 Installing backend dependencies..."
  cd backend
  npm install
  cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
  echo "📦 Installing frontend dependencies..."
  cd frontend
  npm install
  cd ..
fi

echo ""
echo "✅ All dependencies installed!"
echo ""
echo "🚀 Starting services..."
echo ""
echo "📍 Frontend will be available at: https://[your-replit-url].replit.dev"
echo "📍 Backend API at: https://[your-replit-url].replit.dev:5000/api/v1"
echo ""

# Start both services
npm run dev
