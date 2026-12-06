FROM node:26.14.0-alpine3.25 AS build
WORKDIR /app
# pnpm version pinned by "packageManager" in package.json
RUN npm install -g pnpm@12.15.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
# Make every file readable by the unprivileged nginx user, whatever its local permissions
RUN pnpm build && chmod -R a+rX dist

FROM nginx/nginx-unprivileged:1.31.10-alpine3.24 AS runtime

USER root
# Pull the Alpine security fixes released since the base image was built
RUN apk upgrade --no-cache
USER nginx

COPY ./nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
