FROM node:22-alpine

WORKDIR /app
COPY package*.json ./
 RUN npm install
 COPY . .
 EXPOSE 3000
 CMD [ "npm" , "start" ]

 #avove code is for dockerizing the server application. It uses the official Node.js 22 image based on Alpine Linux, which is a lightweight distribution. The Dockerfile sets the working directory to /app, copies the package.json and package-lock.json files, installs the dependencies, copies the rest of the application code, exposes port 3000, and defines the command to start the server using npm.