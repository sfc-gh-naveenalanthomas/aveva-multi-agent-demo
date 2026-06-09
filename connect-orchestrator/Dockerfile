# Stage 1: Build frontend
FROM node:22-alpine AS frontend-build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Production
FROM node:22-alpine AS production
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev
COPY server/ ./server/
COPY --from=frontend-build /app/dist ./dist
COPY public/ ./public/
EXPOSE 3001
CMD ["npx", "tsx", "server/index.ts"]
