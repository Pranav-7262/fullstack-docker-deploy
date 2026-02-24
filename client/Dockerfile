# BUILD STAGE
FROM node:22-alpine as build 

WORKDIR /app
COPY package*.json ./
 RUN npm install
 COPY . .
 RUN npm run build
#npm run build command will create a dist folder in the root directory of the project which will contain the production ready files of the react application
 # PRODUCTION STAGE


 FROM node:22-alpine 
 WORKDIR /app 
 RUN  npm i -g serve 
ENV PATH=/app/node_modules/.bin:$PATH
 COPY --from=build /app/dist ./dist
 #Above line is for copying the build files from the build stage to the production stage ,where {build} is name of build stage
EXPOSE 4000
#The serve command will serve the files in the dist folder on port 4000
CMD ["serve", "-s", "dist", "-l", "4000"]


