FROM node:22-alpine AS api
WORKDIR /app
COPY api/package.json api/package-lock.json ./
RUN npm ci --omit=dev
COPY api/server.js ./

FROM nginx:alpine
RUN apk add --no-cache nodejs
COPY --from=api /app /app
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY 40-start-api.sh /docker-entrypoint.d/40-start-api.sh
RUN chmod +x /docker-entrypoint.d/40-start-api.sh
COPY out/ /usr/share/nginx/html/
EXPOSE 80
