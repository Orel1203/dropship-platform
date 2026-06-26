#!/bin/bash

# Comprehensive Replit Setup Script

echo "════════════════════════════════════════════════════════"
echo "  🚀 Drop Shipping Platform - Replit Setup (Full)      "
echo "════════════════════════════════════════════════════════"
echo ""

# Step 1: Check Node.js
echo "📍 Checking Node.js installation..."
node --version
echo ""

# Step 2: Install root dependencies
echo "📍 Installing root dependencies..."
npm install
echo "✅ Root dependencies installed"
echo ""

# Step 3: Install backend dependencies
echo "📍 Installing backend dependencies..."
cd backend
npm install
cd ..
echo "✅ Backend dependencies installed"
echo ""

# Step 4: Install frontend dependencies  
echo "📍 Installing frontend dependencies..."
cd frontend
npm install
cd ..
echo "✅ Frontend dependencies installed"
echo ""

echo "════════════════════════════════════════════════════════"
echo "  ✅ Setup complete! Starting services...              "
echo "════════════════════════════════════════════════════════"
echo ""

# Start services with concurrently
npm run dev
