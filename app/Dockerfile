FROM node:18-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

FROM node:18-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app /app

RUN chown -R node:node /app
USER node

EXPOSE 8080
ENV PORT=8080

CMD ["node", "app.js"]
