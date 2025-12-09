# syntax=docker/dockerfile:1

FROM node:20-alpine AS builder
WORKDIR /app

# Instala dependências
COPY package*.json ./
RUN npm install

# Copia código e builda versão de produção
COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS runner

# Configuração do Nginx para SPA com fallback do Vite
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

