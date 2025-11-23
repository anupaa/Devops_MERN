FROM node:20.18.3-alpine

WORKDIR /client

COPY package*.json .

RUN npm install

COPY . .

EXPOSE 3000

CMD [ "npm", "run", "dev" ]