FROM node:22

WORKDIR /app

COPY . .

RUN npm install --prefix backend && rm -rf frontend/node_modules frontend/package-lock.json && npm install --include=dev --prefix frontend && npm run build --prefix frontend

ENV NODE_ENV=production
ENV APP_PORT=3000

EXPOSE 3000

CMD ["npm", "start"]
