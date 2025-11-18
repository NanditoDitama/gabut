FROM node:14

# Set the working directory for the backend
WORKDIR /usr/src/app/backend

# Copy backend package.json and install dependencies
COPY backend/package.json ./
RUN npm install

# Copy backend source files
COPY backend/src ./src

# Set the working directory for the frontend
WORKDIR /usr/src/app/frontend

# Copy frontend package.json and install dependencies
COPY frontend/package.json ./
RUN npm install

# Copy frontend source files
COPY frontend/public ./public
COPY frontend/src ./src

# Expose the ports for backend and frontend
EXPOSE 3000 3001

# Command to run the backend server
CMD ["npm", "start"]