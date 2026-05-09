#!/bin/bash

echo "SENTINEL AI - Deployment Script"
echo "==============================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "ERROR: Docker is not installed. Please install Docker Desktop first."
    echo "Download from: https://www.docker.com/products/docker-desktop"
    exit 1
fi

# Check if .env exists
if [ ! -f .env ]; then
    echo "ERROR: .env file not found. Please copy .env.example to .env and configure your environment variables."
    echo ""
    echo "Required variables:"
    echo "- DATABASE_URL"
    echo "- OPENAI_API_KEY"
    echo "- ANTHROPIC_API_KEY"
    echo "- JWT_SECRET"
    exit 1
fi

echo "Starting SENTINEL AI deployment..."
echo ""

# Build and start containers
docker-compose up --build -d

if [ $? -ne 0 ]; then
    echo "ERROR: Failed to start containers. Check the logs above."
    exit 1
fi

echo ""
echo "SUCCESS: SENTINEL AI is now running!"
echo ""
echo "Frontend: http://localhost:4173"
echo "Backend API: http://localhost:3000/api"
echo ""
echo "To view logs: docker-compose logs -f"
echo "To stop: docker-compose down"
echo ""