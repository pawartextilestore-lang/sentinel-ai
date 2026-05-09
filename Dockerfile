FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json .
COPY postcss.config.js tailwind.config.js vite.config.js index.html .
COPY src ./src

RUN npm ci
RUN npm run build

EXPOSE 4173

CMD ["npx", "vite", "preview", "--host", "0.0.0.0", "--port", "4173"]
