# Coming Soon Page - Serenity WebCrafts

A beautiful, modern "Coming Soon" page with animated particles, countdown timer, and email notification functionality. Built with pure HTML, CSS, and Vanilla JavaScript - no frameworks required!

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

![Landing Page Preview](./landing_page.png)

## ✨ Features

- 🎨 **Modern Design** - Beautiful gradient background with glassmorphism effects
- ✨ **Particle Animation** - Interactive particle system with mouse interaction
- ⏱️ **Countdown Timer** - Dynamic countdown to launch date
- 📧 **Email Notifications** - Collect visitor emails (stored in localStorage)
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🚀 **Zero Dependencies** - Pure vanilla JavaScript, no frameworks needed
- ⚡ **Lightweight** - Fast loading times
- 🎭 **Smooth Animations** - CSS and JS animations for engaging UX
- 🎁 **Easter Egg** - Hidden Konami code surprise!

## 📁 Project Structure

```
coming_soon/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🚀 Quick Start

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code, Sublime Text, etc.)
- Basic knowledge of HTML/CSS/JavaScript (for customization)

### Running Locally

#### Method 1: Direct File Opening

1. **Clone or download this repository:**
   ```bash
   git clone <your-repo-url>
   cd coming_soon
   ```

2. **Open the page:**
   - Simply double-click `index.html`
   - OR right-click → "Open with" → Choose your browser

#### Method 2: Using Python HTTP Server

1. **Navigate to the project directory:**
   ```bash
   cd coming_soon
   ```

2. **Start a local server:**
   
   **Python 3:**
   ```bash
   python -m http.server 8000
   ```
   
   **Python 2:**
   ```bash
   python -m SimpleHTTPServer 8000
   ```

3. **Open your browser and visit:**
   ```
   http://localhost:8000
   ```

#### Method 3: Using Node.js http-server

1. **Install http-server globally (first time only):**
   ```bash
   npm install -g http-server
   ```

2. **Navigate to project directory and start server:**
   ```bash
   cd coming_soon
   http-server -p 8000
   ```

3. **Open your browser and visit:**
   ```
   http://localhost:8000
   ```

#### Method 4: Using PHP Built-in Server

1. **Navigate to project directory:**
   ```bash
   cd coming_soon
   ```

2. **Start PHP server:**
   ```bash
   php -S localhost:8000
   ```

3. **Open your browser and visit:**
   ```
   http://localhost:8000
   ```

#### Method 5: Using VS Code Live Server Extension

1. **Install "Live Server" extension** in VS Code
2. **Right-click on `index.html`**
3. **Select "Open with Live Server"**
4. **Page will automatically open in your default browser**

## 🎨 Customization

### Changing the Countdown Target Date

Edit `script.js` around line 300:

```javascript
// Set countdown target date (30 days from now as example)
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 30); // Change 30 to your desired days

// OR set a specific date:
const targetDate = new Date('2026-12-31T23:59:59');
```

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #6366f1;      /* Main brand color */
    --secondary-color: #8b5cf6;    /* Secondary color */
    --accent-color: #ec4899;       /* Accent color */
    --bg-dark: #0f172a;            /* Dark background */
    --bg-darker: #020617;          /* Darker background */
    /* ... */
}
```

### Changing Text Content

Edit the text directly in `index.html`:

```html
<h1 class="logo-text">Your Company Name</h1>
<h2 class="main-message">Your Custom Message</h2>
<p class="sub-message">Your Subtitle</p>
```

### Adjusting Particle Count

Edit `script.js` around line 7:

```javascript
this.particleCount = 80; // Increase for more particles, decrease for better performance
```

## 🌐 Deployment Guide

### Deploying to Vultr VPS

#### Option A: Manual Deployment (Direct with Nginx)

##### Step 1: Prepare Your VPS

1. **SSH into your Vultr VPS:**
   ```bash
   ssh root@your-vps-ip-address
   ```

2. **Update system packages:**
   ```bash
   apt update && apt upgrade -y
   ```

3. **Install Nginx:**
   ```bash
   apt install nginx -y
   ```

4. **Install Git (if not already installed):**
   ```bash
   apt install git -y
   ```

##### Step 2: Configure Firewall

1. **Allow HTTP and HTTPS traffic:**
   ```bash
   ufw allow 'Nginx Full'
   ufw allow OpenSSH
   ufw enable
   ```

2. **Check firewall status:**
   ```bash
   ufw status
   ```

##### Step 3: Upload Your Files

**Method A: Using Git**

1. **Clone your repository:**
   ```bash
   cd /var/www
   git clone <your-repo-url> coming_soon
   ```

**Method B: Using SCP from your local machine**

```bash
# From your local machine
scp -r /path/to/coming_soon root@your-vps-ip:/var/www/
```

**Method C: Using SFTP**

Use an SFTP client like FileZilla to upload files to `/var/www/coming_soon`

##### Step 4: Set Proper Permissions

```bash
chown -R www-data:www-data /var/www/coming_soon
chmod -R 755 /var/www/coming_soon
```

##### Step 5: Configure Nginx

1. **Create a new Nginx configuration file:**
   ```bash
   nano /etc/nginx/sites-available/coming_soon
   ```

2. **Add the following configuration:**
   ```nginx
   server {
       listen 80;
       listen [::]:80;
       
       server_name your-domain.com www.your-domain.com;
       # OR use your IP: server_name your-vps-ip;
       
       root /var/www/coming_soon;
       index index.html;
       
       location / {
           try_files $uri $uri/ =404;
       }
       
       # Gzip compression
       gzip on;
       gzip_vary on;
       gzip_min_length 1024;
       gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
       
       # Cache static assets
       location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg)$ {
           expires 7d;
           add_header Cache-Control "public, immutable";
       }
   }
   ```

3. **Save and exit** (Ctrl + X, then Y, then Enter)

##### Step 6: Enable the Site

1. **Create symbolic link:**
   ```bash
   ln -s /etc/nginx/sites-available/coming_soon /etc/nginx/sites-enabled/
   ```

2. **Test Nginx configuration:**
   ```bash
   nginx -t
   ```

3. **Reload Nginx:**
   ```bash
   systemctl reload nginx
   ```

##### Step 7: Configure SSL with Let's Encrypt (Optional but Recommended)

1. **Install Certbot:**
   ```bash
   apt install certbot python3-certbot-nginx -y
   ```

2. **Obtain SSL certificate:**
   ```bash
   certbot --nginx -d your-domain.com -d www.your-domain.com
   ```

3. **Follow the prompts** and Certbot will automatically configure SSL

4. **Test auto-renewal:**
   ```bash
   certbot renew --dry-run
   ```

##### Step 8: Verify Deployment

Visit your domain or IP address in a browser:
- HTTP: `http://your-domain.com` or `http://your-vps-ip`
- HTTPS: `https://your-domain.com` (if SSL configured)

---

#### Option B: Deployment with Coolify (Recommended)

Coolify is a self-hosted platform that makes deployment incredibly easy with built-in features like automatic SSL, GitHub integration, and zero-downtime deployments.

##### Prerequisites

- A Vultr VPS with at least 2GB RAM
- Ubuntu 20.04 or 22.04 LTS
- A domain name (optional but recommended)
- SSH access to your VPS

##### Step 1: Install Coolify on Your VPS

1. **SSH into your Vultr VPS:**
   ```bash
   ssh root@your-vps-ip-address
   ```

2. **Run the Coolify installation script:**
   ```bash
   curl -fsSL https://get.coolify.io | bash
   ```

3. **Wait for installation to complete** (takes 5-10 minutes)

4. **Once completed, you'll see a message with:**
   - Coolify dashboard URL: `http://your-vps-ip:8000`
   - Default credentials

##### Step 2: Initial Coolify Setup

1. **Access Coolify dashboard:**
   - Open your browser and go to `http://your-vps-ip:8000`

2. **Login with default credentials:**
   - Email: `admin@example.com`
   - Password: (shown in terminal after installation)

3. **Change your password immediately:**
   - Go to Settings → Change password

4. **Configure your email** (optional but recommended):
   - Settings → Email notifications

##### Step 3: Deploy Your Coming Soon Page

**Method 1: Deploy from Git Repository**

1. **In Coolify Dashboard, click "Create New Project"**

2. **Select "Git Repository"**

3. **Connect your Git provider:**
   - Click "Connect GitHub" (or GitLab/Bitbucket)
   - Authorize Coolify
   - Select your repository

4. **Configure deployment settings:**
   - **Name:** `coming-soon`
   - **Build Pack:** Select "Static Site"
   - **Branch:** `main` (or your default branch)
   - **Port:** Leave as default
   - **Base Directory:** `/` (root of your repo)
   - **Publish Directory:** `/` (since files are in root)

5. **Configure domain (optional):**
   - Click "Add Domain"
   - Enter your domain: `your-domain.com`
   - Coolify will automatically configure SSL via Let's Encrypt

6. **Click "Deploy"**
   - Coolify will clone your repo and deploy it
   - Watch the deployment logs in real-time

7. **Once deployed:**
   - Visit your site at the provided URL or your custom domain
   - SSL certificate will be automatically generated

**Method 2: Deploy from Docker (Alternative)**

If you want more control, you can create a simple Dockerfile:

1. **Create a `Dockerfile` in your project root:**
   ```dockerfile
   FROM nginx:alpine
   COPY . /usr/share/nginx/html
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. **Create a `.dockerignore` file:**
   ```
   README.md
   .git
   .gitignore
   ```

3. **In Coolify, select "Dockerfile" deployment method**

4. **Follow similar steps as Method 1**

##### Step 4: Set Up Automatic Deployments

1. **In your project settings, enable "Auto Deploy"**

2. **Configure webhook:**
   - Coolify provides a webhook URL
   - Add this webhook to your GitHub repository:
     - Go to: Repository Settings → Webhooks → Add webhook
     - Paste the Coolify webhook URL
     - Select "Just the push event"
     - Save

3. **Now every git push will trigger automatic deployment!**

##### Step 5: Configure Environment Variables (Optional)

If you need to add environment variables:

1. **Go to your project in Coolify**
2. **Click "Environment Variables"**
3. **Add any needed variables:**
   - Example: `API_URL=https://api.example.com`

##### Step 6: Monitor Your Deployment

Coolify provides:
- **Real-time logs** - View deployment and application logs
- **Resource monitoring** - CPU, RAM, disk usage
- **Automatic backups** - Configure backup schedules
- **Health checks** - Automatic monitoring and alerts

##### Coolify Features You'll Love

✅ **Automatic SSL/TLS** - Free Let's Encrypt certificates  
✅ **Zero-downtime deployments** - New version deployed without interruption  
✅ **Git integration** - Deploy from GitHub, GitLab, Bitbucket  
✅ **Custom domains** - Easy domain management  
✅ **Automatic backups** - Schedule and restore backups  
✅ **Environment management** - Staging, production environments  
✅ **Built-in monitoring** - Health checks and alerts  
✅ **Webhooks** - Automatic deployments on git push  
✅ **Docker support** - Deploy any Docker container  

##### Troubleshooting Coolify

**Can't access Coolify dashboard:**
```bash
# Check if Coolify is running
docker ps | grep coolify

# Restart Coolify
systemctl restart coolify

# Check Coolify logs
docker logs coolify
```

**Deployment failed:**
- Check deployment logs in Coolify dashboard
- Verify your repository URL is correct
- Ensure your VPS has enough resources
- Check firewall settings

**SSL certificate issues:**
- Ensure your domain DNS is pointing to your VPS IP
- Wait a few minutes for DNS propagation
- Try re-deploying the project

---

### Other Deployment Options

#### Deploy to Netlify (Easiest for Static Sites)

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   cd coming_soon
   netlify deploy
   ```

4. **For production:**
   ```bash
   netlify deploy --prod
   ```

#### Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd coming_soon
   vercel
   ```

#### Deploy to GitHub Pages

1. **Create a new repository on GitHub**

2. **Push your code:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Source: Select "main" branch
   - Click Save

4. **Access your site:**
   - `https://your-username.github.io/repository-name`

## 📊 Performance Optimization

### Optimization Tips Applied

- ✅ Minified particle count for better performance
- ✅ Efficient animation loops using requestAnimationFrame
- ✅ Optimized CSS with hardware acceleration
- ✅ Responsive images and assets
- ✅ Lazy loading where applicable

### Further Optimization (Optional)

1. **Minify CSS and JavaScript:**
   - Use online tools or build tools like Webpack/Gulp
   - Reduces file sizes by 30-40%

2. **Add a CDN:**
   - Serve static assets through Cloudflare or similar
   - Improves loading times globally

3. **Enable Gzip compression:**
   - Already configured in Nginx example above

## 🔧 Maintenance

### Updating Content

1. **Edit files locally**
2. **Test changes**
3. **Upload to server** using one of these methods:
   - Git pull (if using Git)
   - SCP/SFTP upload
   - Coolify auto-deployment (if webhook configured)

### Viewing Collected Emails

Open browser console on the page and run:
```javascript
JSON.parse(localStorage.getItem('notificationEmails'))
```

**Note:** In production, you should implement a backend to properly store emails in a database.

## 🐛 Troubleshooting

### Page doesn't load properly
- Clear browser cache
- Check browser console for errors
- Ensure all files (HTML, CSS, JS) are in the same directory

### Particles not animating
- Check if JavaScript is enabled in browser
- Verify canvas support in browser
- Check console for errors

### Countdown not working
- Verify date format in script.js
- Check browser console for errors
- Ensure target date is in the future

### Nginx 404 errors
- Check file paths in Nginx config
- Verify file permissions: `chmod 755`
- Check Nginx error logs: `tail -f /var/log/nginx/error.log`

### SSL certificate issues
- Ensure domain DNS points to VPS IP
- Wait for DNS propagation (up to 48 hours)
- Run: `certbot certificates` to check status

## 📝 License

MIT License - feel free to use this for personal or commercial projects!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support or questions about Serenity WebCrafts:
- Email: support@serenitywebcrafts.com
- Website: www.serenitywebcrafts.com

## 🎉 Credits

Built with Care by **Serenity WebCrafts**

