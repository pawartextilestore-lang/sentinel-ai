FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json .
COPY prisma ./prisma
COPY src ./src

RUN npm ci

EXPOSE 3000

CMD ["node", "src/server.js"]
