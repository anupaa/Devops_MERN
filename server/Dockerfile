# Use an official Node.js image
FROM node:20.18.3-alpine

# Set working directory in the container
WORKDIR /server

# Copy package files first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the code
COPY . .

# Expose the port your app runs on
EXPOSE 8585

# Start the app
CMD ["node", "index.js"]
