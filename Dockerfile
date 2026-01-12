FROM node:20-alpine AS build

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN corepack enable && corepack prepare pnpm@10.6.4 --activate
RUN pnpm install --frozen-lockfile

COPY . .

ARG VITE_BASE=/
ENV VITE_BASE=$VITE_BASE
RUN pnpm run build

FROM nginx:1.27-alpine

COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80
