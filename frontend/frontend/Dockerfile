FROM node:18-alpine

WORKDIR /app

# Copie apenas o package.json (NÃO copie o package-lock.json)
COPY package.json ./

# Instale dependências e gere o lockfile dentro do container
RUN npm install

# Agora copie o restante do código
COPY . .

CMD ["npm", "run", "dev", "--", "--host"]