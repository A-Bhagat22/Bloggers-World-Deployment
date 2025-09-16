# Frontend Dockerfile
FROM node:18

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the code
COPY . .

# Build production files
RUN npm run build

# Expose port 5173
EXPOSE 5173

# Run Vite preview explicitly on port 5173
CMD ["npm", "run", "preview", "--", "--host", "--port", "5173"]
