FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

# expose port phải khớp với code + docker-compose
EXPOSE 4000

CMD ["npm", "run", "dev"]
