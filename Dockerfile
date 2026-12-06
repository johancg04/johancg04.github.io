# --- Etapa 1: build ---
FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
ARG VITE_FORMSPREE_ENDPOINT
ENV VITE_FORMSPREE_ENDPOINT=$VITE_FORMSPREE_ENDPOINT
ARG VITE_SITE_URL
ENV VITE_SITE_URL=$VITE_SITE_URL
RUN pnpm build

# --- Etapa 2: servir con nginx ---
FROM nginx:1.30.4-alpine3.24
COPY --from=build /app/dist /usr/share/nginx/html
RUN find /usr/share/nginx/html -type d -exec chmod 755 {} \; \
 && find /usr/share/nginx/html -type f -exec chmod 644 {} \;
EXPOSE 80
