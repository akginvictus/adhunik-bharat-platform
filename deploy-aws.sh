#!/usr/bin/env bash
# ==============================================================================
# Adhunik Bharat Platform - Automated AWS Ubuntu Deployment Script
# Provisions: Node.js 20 LTS, Git, PM2 Process Manager, Nginx Reverse Proxy,
# Let's Encrypt SSL Certbot, and launches the Platform & Super-App on Port 80/443.
# ==============================================================================

set -e

echo "========================================================"
echo "🇮🇳  Adhunik Bharat Platform - AWS Production Installer"
echo "========================================================"

# 1. Update OS packages
echo "📦 Updating system packages..."
sudo apt update -y && sudo apt upgrade -y
sudo apt install -y curl git ufw nginx certbot python3-certbot-nginx

# 2. Install Node.js 20 LTS (NodeSource)
echo "⚡ Installing Node.js 20 LTS..."
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt install -y nodejs
fi

echo "✓ Node.js version: $(node -v)"
echo "✓ NPM version: $(npm -v)"

# 3. Install PM2 Globally
echo "⚙️ Installing PM2 process manager..."
sudo npm install -g pm2

# 4. Clone or Pull Latest Repository
APP_DIR="/var/www/adhunik-bharat"
echo "📂 Setting up platform code in ${APP_DIR}..."

sudo mkdir -p /var/www
if [ -d "$APP_DIR" ]; then
    echo "Updating existing repository..."
    cd "$APP_DIR"
    sudo git fetch origin
    sudo git checkout superapp-platform
    sudo git pull origin superapp-platform
else
    echo "Cloning repository..."
    sudo git clone -b superapp-platform https://github.com/akginvictus/adhunik-bharat-platform.git "$APP_DIR"
    cd "$APP_DIR"
fi

sudo chown -R $USER:$USER "$APP_DIR"

# 5. Start / Restart App with PM2
echo "🚀 Launching Adhunik Bharat Platform with PM2..."
pm2 stop adhunik-platform 2>/dev/null || true
PORT=8000 pm2 start server.js --name "adhunik-platform" --time

# Ensure PM2 resurrects on reboot
pm2 save
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u $USER --hp $HOME || true

# 6. Configure Nginx as Reverse Proxy
echo "🌐 Configuring Nginx reverse proxy..."
sudo tee /etc/nginx/sites-available/adhunik-bharat > /dev/null << 'EOF'
server {
    listen 80;
    server_name adhunikbharatparty.com www.adhunikbharatparty.com;

    client_max_body_size 20M;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF

sudo ln -sf /etc/nginx/sites-available/adhunik-bharat /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl restart nginx

# 7. Configure Firewall
echo "🛡️ Configuring UFW firewall rules..."
sudo ufw allow OpenSSH || true
sudo ufw allow 'Nginx Full' || true
sudo ufw --force enable || true

echo "========================================================"
echo "✅  Adhunik Bharat Platform is LIVE on AWS!"
echo "🌐  Public IP / Domain: http://adhunikbharatparty.com"
echo "🇮🇳  JanVaani Super-App: http://adhunikbharatparty.com/feed"
echo "📊  Analytics Suite:    http://adhunikbharatparty.com/admin"
echo "========================================================"
echo ""
echo "👉 To activate Free HTTPS SSL, run:"
echo "   sudo certbot --nginx -d adhunikbharatparty.com -d www.adhunikbharatparty.com"
echo "========================================================"
