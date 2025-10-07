# GaiaNet Node Dockerfile
# This container runs a data collector node that can be deployed on NodeOps

FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy node script
COPY node.py .

# Environment variables (override these in deployment)
ENV NODE_ID=node_1
ENV LOCATION="New York"
ENV LATITUDE=40.7128
ENV LONGITUDE=-74.0060
ENV BACKEND_URL=http://backend:8000
ENV UPDATE_INTERVAL=15
ENV BLOCKCHAIN_ENABLED=false

# Run the node
CMD ["python", "-u", "node.py"]

