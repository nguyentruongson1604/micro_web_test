# Dockerfile for NestJS api-server
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
WORKDIR /app/apps/api-server
RUN npm install --legacy-peer-deps || true
RUN npm run build
CMD ["npm", "run", "start:prod"]
