# Use slim Debian image (not alpine)
FROM node:20-slim

WORKDIR /app

# Copy package.json first for caching
COPY package*.json ./

# Install dependencies
RUN npm install --frozen-lockfile

# Copy all project files
COPY . .

# Build Next.js (creates .next/)
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]


#build
# docker compose up --build -d

# docker compose down

# docker compose build --no-cache
# docker compose up -d

# docker compose logs -f
