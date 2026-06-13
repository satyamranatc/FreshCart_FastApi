@echo off
echo 🚀 Starting FreshCart Grocery App on Windows...

echo Starting backend FastAPI server...
start "FreshCart Backend" .venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8000

echo Starting frontend React development server...
start "FreshCart Frontend" npm run dev --prefix frontend

echo ----------------------------------------
echo FreshCart Store is running!
echo - Backend API: http://127.0.0.1:8000
echo - Backend Docs: http://127.0.0.1:8000/docs
echo - Frontend App: http://localhost:5173
echo Close the newly opened cmd windows to stop all services.
echo ----------------------------------------
pause
