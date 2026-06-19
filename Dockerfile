FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY scripts ./scripts
CMD ["npm", "run", "check:pool"]
