FROM node:22-alpine

WORKDIR /app

COPY backend/node-express/package.json backend/node-express/package-lock.json ./
RUN npm ci --omit=dev

COPY backend/node-express/src ./src

ENV NODE_ENV=production
EXPOSE 3001

USER node

CMD ["npm", "start"]