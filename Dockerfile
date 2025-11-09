# ---- Stage 1: Build ----
FROM node:20-alpine AS builder
WORKDIR /app

# Dependency install (cached)
COPY package*.json ./
RUN npm ci

# Copy source
COPY . .

# Optional build-time API endpoints (picked up by Vite at build)
ARG VITE_API_URL=/api
ARG VITE_GRAPHQL_URL=/api/graphql
ENV VITE_API_URL=${VITE_API_URL}
ENV VITE_GRAPHQL_URL=${VITE_GRAPHQL_URL}

# Build production bundle
RUN npm run build

# ---- Stage 2: Runtime ----
FROM nginx:1.27-alpine AS runner

LABEL org.opencontainers.image.title="TanStack Query + Zustand SPA"
LABEL org.opencontainers.image.description="React 19 + TanStack Query v5 + Zustand v5 + Tailwind v4"
LABEL org.opencontainers.image.licenses="MIT"

COPY --from=builder /app/dist /usr/share/nginx/html

COPY ./nginx.conf /etc/nginx/conf.d/default.conf
COPY ./nginx-gzip.conf /etc/nginx/conf.d/gzip.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
