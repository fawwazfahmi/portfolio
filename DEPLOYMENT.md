# IONOS VPS Docker Deployment Guide

Deploy your portfolio and multiple websites using Docker Compose with Traefik reverse proxy.

## Server Details

- **IP**: 74.208.68.159
- **OS**: Ubuntu 24.04.3 LTS

---

## Table of Contents

1. [Initial Server Setup](#1-initial-server-setup)
2. [Install Docker](#2-install-docker)
3. [Project Structure](#3-project-structure)
4. [Set Up Traefik](#4-set-up-traefik)
5. [Deploy Your Portfolio](#5-deploy-your-portfolio)
6. [Add More Sites](#6-add-more-sites)
7. [Useful Commands](#7-useful-commands)
8. [Troubleshooting](#8-troubleshooting)

---

## How Multi-Site Routing Works

```
Internet Request: https://portfolio.com
                        │
                        ▼
              ┌─────────────────┐
              │    Traefik      │  Checks Host header
              │   (port 443)    │  Routes to correct container
              └────────┬────────┘
                       │
    ┌──────────────────┼──────────────────┐
    │                  │                  │
    ▼                  ▼                  ▼
┌────────────┐   ┌────────────┐   ┌────────────┐
│ portfolio  │   │   blog     │   │  client    │
│ internal   │   │ internal   │   │ internal   │
│ port 3000  │   │ port 80    │   │ port 8080  │
└────────────┘   └────────────┘   └────────────┘

Each container is ISOLATED - ports don't conflict!
Traefik knows which internal port to use via labels.
NO ports exposed to host (except Traefik 80/443).
```

---

## 1. Initial Server Setup

### Connect to your server

```bash
ssh root@74.208.68.159
```

### Update system packages

```bash
apt update && apt upgrade -y
```

### Create a deploy user

```bash
adduser deploy
usermod -aG sudo deploy
```

### Set up firewall

```bash
ufw allow OpenSSH
ufw allow 80
ufw allow 443
ufw enable
```

---

## 2. Install Docker

```bash
# Install dependencies
apt install -y ca-certificates curl gnupg

# Add Docker GPG key
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg

# Add Docker repository
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  tee /etc/apt/sources.list.d/docker.list > /dev/null

# Install Docker
apt update
apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# Add deploy user to docker group
usermod -aG docker deploy

# Verify installation
docker --version
docker compose version
```

---

## 3. Project Structure

Create this structure on your VPS:

```
/home/deploy/
├── traefik/
│   ├── docker-compose.yml
│   ├── traefik.yml
│   └── acme.json
└── sites/
    ├── portfolio/        # yourdomain.com
    ├── site2/            # blog.yourdomain.com
    └── site3/            # clientsite.com
```

```bash
# Create directories
su - deploy
mkdir -p ~/traefik ~/sites
```

---

## 4. Set Up Traefik

Traefik is the reverse proxy that routes traffic to your containers based on domain.

### Create Traefik directory

```bash
cd ~/traefik
```

### Create `docker-compose.yml`

```bash
nano docker-compose.yml
```

```yaml
services:
  traefik:
    image: traefik:v3.0
    container_name: traefik
    restart: always
    security_opt:
      - no-new-privileges:true
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - /etc/localtime:/etc/localtime:ro
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - ./traefik.yml:/traefik.yml:ro
      - ./acme.json:/acme.json
    networks:
      - web

networks:
  web:
    name: web
    driver: bridge
```

### Create `traefik.yml`

```bash
nano traefik.yml
```

```yaml
api:
  dashboard: false

entryPoints:
  web:
    address: ":80"
    http:
      redirections:
        entryPoint:
          to: websecure
          scheme: https
  websecure:
    address: ":443"

providers:
  docker:
    endpoint: "unix:///var/run/docker.sock"
    exposedByDefault: false
    network: web

certificatesResolvers:
  letsencrypt:
    acme:
      email: fwzfhmy@gmail.com # <-- Change this!
      storage: acme.json
      httpChallenge:
        entryPoint: web
```

### Create certificate storage file

```bash
touch acme.json
chmod 600 acme.json
```

### Start Traefik

```bash
docker compose up -d
```

### Verify Traefik is running

```bash
docker ps
# Should show traefik container running
```

---

## 5. Deploy Your Portfolio

### Copy your project to the server

From your **local machine**, run the build and then sync the files:

```bash
# 1. Build locally
npm run build

# 2. Sync to server
rsync -avz --exclude 'node_modules' --exclude '.git' \
  ./ deploy@74.208.68.159:~/sites/portfolio/
```

### Update your docker-compose.yml

On the **server**, edit `~/sites/portfolio/docker-compose.yml`:

```bash
cd ~/sites/portfolio
nano docker-compose.yml
```

```yaml
services:
  portfolio:
    build: .
    container_name: portfolio
    restart: always
    environment:
      - NODE_ENV=production
      - RESEND_API_KEY=${RESEND_API_KEY}
      - VITE_GA4_ID=${VITE_GA4_ID}
    networks:
      - web
    labels:
      - "traefik.enable=true"
      # Route these domains to this container
      - "traefik.http.routers.portfolio.rule=Host(`fawwaz.fun`) || Host(`www.fawwaz.fun`)"
      - "traefik.http.routers.portfolio.entrypoints=websecure"
      - "traefik.http.routers.portfolio.tls.certresolver=letsencrypt"
      # Tell Traefik the container's internal port (standard for TanStack Start is 3000)
      - "traefik.http.services.portfolio.loadbalancer.server.port=3000"

networks:
  web:
    external: true
```

**Note:** No `ports:` section needed! Traefik connects directly via Docker network.

### Create `.env` file

```bash
nano .env
```

```env
RESEND_API_KEY=your_resend_api_key_here
VITE_GA4_ID=G-XXXXXXXXXX
```

### Build and start

```bash
docker compose up -d --build
```

### Verify it's running

```bash
docker ps
docker logs portfolio
```

---

## 6. Add More Sites

### Example A: Static site (Nginx) on subdomain

Create `~/sites/blog/docker-compose.yml`:

```yaml
services:
  blog:
    image: nginx:alpine
    container_name: blog
    restart: always
    volumes:
      - ./public:/usr/share/nginx/html:ro
    networks:
      - web
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.blog.rule=Host(`blog.yourdomain.com`)"
      - "traefik.http.routers.blog.entrypoints=websecure"
      - "traefik.http.routers.blog.tls.certresolver=letsencrypt"
      - "traefik.http.services.blog.loadbalancer.server.port=80"

networks:
  web:
    external: true
```

```bash
mkdir -p ~/sites/blog/public
echo "<h1>My Blog</h1>" > ~/sites/blog/public/index.html
cd ~/sites/blog && docker compose up -d
```

### Example B: Another Node.js app on different domain

Create `~/sites/clientsite/Dockerfile`:

```dockerfile
FROM node:20-slim
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 8080
CMD ["npm", "start"]
```

Create `~/sites/clientsite/docker-compose.yml`:

```yaml
services:
  clientsite:
    build: .
    container_name: clientsite
    restart: always
    environment:
      - NODE_ENV=production
      - PORT=8080
    networks:
      - web
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.clientsite.rule=Host(`clientsite.com`) || Host(`www.clientsite.com`)"
      - "traefik.http.routers.clientsite.entrypoints=websecure"
      - "traefik.http.routers.clientsite.tls.certresolver=letsencrypt"
      - "traefik.http.services.clientsite.loadbalancer.server.port=8080"

networks:
  web:
    external: true
```

### Example C: PHP/Laravel app

```yaml
services:
  laravel:
    image: php:8.2-apache
    container_name: laravel
    restart: always
    volumes:
      - ./:/var/www/html
    networks:
      - web
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.laravel.rule=Host(`app.yourdomain.com`)"
      - "traefik.http.routers.laravel.entrypoints=websecure"
      - "traefik.http.routers.laravel.tls.certresolver=letsencrypt"
      - "traefik.http.services.laravel.loadbalancer.server.port=80"

networks:
  web:
    external: true
```

### Starting each site

```bash
cd ~/sites/blog && docker compose up -d
cd ~/sites/clientsite && docker compose up -d --build
```

---

## 7. Useful Commands

### Docker Commands

```bash
# View all running containers
docker ps

# View logs for a container
docker logs -f portfolio

# Restart a container
docker restart portfolio

# Stop and remove containers for a site
cd ~/sites/portfolio && docker compose down

# Rebuild and restart (after code changes)
cd ~/sites/portfolio && docker compose up -d --build

# Remove unused images (cleanup disk space)
docker image prune -a

# View resource usage
docker stats
```

### Traefik Commands

```bash
# View Traefik logs (see routing decisions)
docker logs -f traefik

# Restart Traefik
cd ~/traefik && docker compose restart
```

### Quick Deploy Script

Create `~/sites/portfolio/deploy.sh`:

```bash
#!/bin/bash
set -e

cd ~/sites/portfolio

echo "Pulling latest changes..."
git pull origin main

echo "Building and restarting..."
docker compose up -d --build

echo "Cleaning up old images..."
docker image prune -f

echo "Done!"
docker ps | grep portfolio
```

```bash
chmod +x deploy.sh
./deploy.sh
```

---

## 8. Troubleshooting

### Check if container is running

```bash
docker ps -a
# STATUS should be "Up", not "Exited"
```

### View container logs

```bash
docker logs portfolio
docker logs traefik
```

### SSL certificate not working

1. Check DNS is pointing to server:

   ```bash
   dig yourdomain.com +short
   # Should return: 74.208.68.159
   ```

2. Check Traefik logs for ACME errors:

   ```bash
   docker logs traefik 2>&1 | grep -i acme
   ```

3. Verify acme.json permissions:
   ```bash
   ls -la ~/traefik/acme.json
   # Should be: -rw------- (600)
   ```

### 502 Bad Gateway

1. Container not running: `docker ps`
2. Wrong port in labels - verify `loadbalancer.server.port` matches app's port
3. Container not on `web` network - check `networks:` in compose file

### Container keeps restarting

```bash
docker logs portfolio --tail 50
# Look for startup errors
```

### Out of memory

Add swap space:

```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

---

## DNS Configuration

For each domain/subdomain, add A records pointing to your VPS:

| Domain         | Type | Name | Value         |
| -------------- | ---- | ---- | ------------- |
| yourdomain.com | A    | @    | 74.208.68.159 |
| yourdomain.com | A    | www  | 74.208.68.159 |
| yourdomain.com | A    | blog | 74.208.68.159 |
| clientsite.com | A    | @    | 74.208.68.159 |
| clientsite.com | A    | www  | 74.208.68.159 |

Wait 5-10 minutes for DNS propagation before expecting SSL to work.

---

## Summary: Adding a New Site

1. Create folder: `mkdir ~/sites/newsite`
2. Add your code/Dockerfile
3. Create `docker-compose.yml` with:
   - `networks: web` (external: true)
   - Traefik labels with your domain
   - Correct `loadbalancer.server.port`
4. Run: `docker compose up -d --build`
5. Add DNS A record pointing to 74.208.68.159
6. SSL auto-generated by Traefik

---

## Security Checklist

- [ ] Created non-root deploy user
- [ ] Enabled UFW firewall (only 22, 80, 443 open)
- [ ] Set acme.json to chmod 600
- [ ] Using HTTPS (auto via Traefik)
- [ ] No ports exposed except through Traefik

---

## TanStack Start Deployment Tips

TanStack Start requires a custom server wrapper (`server-start.js`) because the build output in `dist/server/server.js` is only a fetch handler.

The standard `Dockerfile.prod` for this project:

1. Copies `dist/` (built locally)
2. Copies `public/`
3. Copies `server-start.js`
4. Runs `node server-start.js`

### Routine Deployment Workflow (What you need to do in the future)

Whenever you make changes to your code, follow these steps:

**On your Local Machine:**

1.  **Build the project:**
    ```bash
    npm run build
    ```
2.  **Sync files to the VPS:**
    ```bash
    rsync -avz --exclude 'node_modules' --exclude '.git' ./ deploy@74.208.68.159:~/sites/portfolio/
    ```

**On the VPS (SSH into it):** 3. **Go to the project folder:**
`bash
    cd ~/sites/portfolio
    ` 4. **Restart the container with the new build:**
`bash
    docker compose down
    docker compose up -d --build
    ` 5. **Verify it's working:**
`bash
    docker logs -f portfolio
    `

### Enable automatic security updates

```bash
sudo apt install -y unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades
```
