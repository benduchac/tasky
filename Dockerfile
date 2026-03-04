FROM node:20-alpine
WORKDIR /app
COPY server.js index.html ./
RUN mkdir -p data
EXPOSE 3000
CMD ["node", "server.js"]
