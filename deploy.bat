@echo off
echo SENTINEL AI - Deployment Script
echo ================================

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Docker is not installed. Please install Docker Desktop first.
    echo Download from: https://www.docker.com/products/docker-desktop
    pause
    exit /b 1
)

REM Check if .env exists
if not exist .env (
    echo ERROR: .env file not found. Please copy .env.example to .env and configure your environment variables.
    echo.
    echo Required variables:
    echo - DATABASE_URL
    echo - OPENAI_API_KEY
    echo - ANTHROPIC_API_KEY
    echo - JWT_SECRET
    pause
    exit /b 1
)

echo Starting SENTINEL AI deployment...
echo.

REM Build and start containers
docker-compose up --build -d

if errorlevel 1 (
    echo ERROR: Failed to start containers. Check the logs above.
    pause
    exit /b 1
)

echo.
echo SUCCESS: SENTINEL AI is now running!
echo.
echo Frontend: http://localhost:4173
echo Backend API: http://localhost:3000/api
echo.
echo To view logs: docker-compose logs -f
echo To stop: docker-compose down
echo.
pause