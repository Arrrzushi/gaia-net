# GaiaNet Backend Dockerfile
# FastAPI server for receiving and serving environmental data

FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY main.py .

# Expose port
EXPOSE 8000

# Environment variables
ENV PORT=8000
ENV CORS_ORIGINS="*"

# Run the server
CMD ["python", "main.py"]

