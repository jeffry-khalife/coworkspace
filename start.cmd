@echo off
cd /d "%~dp0"

echo [1/3] Base de donnees
docker compose up -d db
if errorlevel 1 (
  echo Docker ne repond pas : ouvrez Docker Desktop puis relancez start.cmd
  pause
  exit /b 1
)

if not exist "backend\node-express\.env" copy "backend\node-express\.env.example" "backend\node-express\.env" >nul

echo [2/3] API sur http://localhost:3001
start "API CoWorkSpace" /D "%~dp0backend\node-express" cmd /k "npm.cmd install --no-audit --no-fund && npm.cmd run dev"

echo [3/3] Site sur http://localhost:5173
start "Site CoWorkSpace" /D "%~dp0frontend" cmd /k "npm.cmd install --no-audit --no-fund && npm.cmd run dev"

timeout /t 8 /nobreak >nul
start "" http://localhost:5173
