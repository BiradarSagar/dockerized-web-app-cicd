
# Base image
FROM node:24-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY server.js .

# Document application port
EXPOSE 3000

# Start application
CMD ["node", "server.js"]
