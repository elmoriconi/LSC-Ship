FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN echo "LA CACCA PELOSA"

RUN npm ci

COPY . .

RUN npm run build

FROM nginx:1.29-alpine-slim
COPY --from=builder --chown=nginx:nginx /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

#docker build -t ship-frontend:local .
#docker run -it --rm --name ship-local -p 3000:80 ship-frontend:local

