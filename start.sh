#!/bin/bash

# Start Backend
echo "🔧 Starting Backend..."
cd backend
npm run dev &
BACKEND_PID=$!

echo "💻 Starting Frontend..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Both services started!"
echo "📍 Frontend: http://localhost:3000"
echo "📍 Backend: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop"

wait
