#!/bin/bash

# Exit immediately if a command exits with a non-zero status.
set -e

echo "🚀 Starting FreshCart Grocery App..."

# Function to kill all background processes started by this script on exit
cleanup() {
    echo ""
    echo "Stopping services..."
    if [ -n "$BACKEND_PID" ]; then
        echo "Killing backend server (PID: $BACKEND_PID)..."
        kill $BACKEND_PID 2>/dev/null || true
    fi
    if [ -n "$FRONTEND_PID" ]; then
        echo "Killing frontend server (PID: $FRONTEND_PID)..."
        kill $FRONTEND_PID 2>/dev/null || true
    fi
    echo "✅ Services stopped successfully."
    exit 0
}

# Trap SIGINT (Ctrl+C) and call cleanup
trap cleanup SIGINT SIGTERM

# Start backend
echo "Starting backend FastAPI server..."
.venv/bin/python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 &
BACKEND_PID=$!
echo "Backend running under PID: $BACKEND_PID"

# Start frontend
echo "Starting frontend React development server..."
npm run dev --prefix frontend &
FRONTEND_PID=$!
echo "Frontend running under PID: $FRONTEND_PID"

echo "----------------------------------------"
echo " FreshCart Store is running!"
echo " - Backend API: http://127.0.0.1:8000"
echo " - Backend Docs: http://127.0.0.1:8000/docs"
echo " - Frontend App: http://localhost:5173"
echo " Press Ctrl+C to stop all services."
echo "----------------------------------------"

# Wait for both background processes
wait $BACKEND_PID $FRONTEND_PID
