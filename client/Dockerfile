ARG NODE_VERSION=22.21.0
FROM node:${NODE_VERSION}-alpine AS build
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Vite puts this value into the files at build time
ARG VITE_API_URL
RUN npm run build

FROM caddy:2-alpine
COPY --from=build /usr/src/app/dist /srv
ENV PORT=3000
EXPOSE 3000
CMD caddy file-server --root /srv --listen :$PORT
