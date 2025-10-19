# Use an official Node.js runtime as the base image
FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to the container
COPY package*.json ./

# Install application dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the TypeScript code
# RUN npm run build

# Expose the port the app runs on
EXPOSE 3000

# Command to run the application
# CMD ["node", "dist/server.js"]
CMD ["npm", "run", "dev"]