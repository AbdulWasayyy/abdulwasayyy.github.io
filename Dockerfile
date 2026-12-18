# Optional: run the portfolio as a container (e.g. on a VPS or locally).
# GitHub Pages does NOT need this — it uses .github/workflows/deploy.yml.

# 1) Build the static site
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# 2) Serve the static files with Nginx (no Node.js at runtime)
FROM nginx:1.27-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK CMD wget -q -O /dev/null http://localhost/ || exit 1
