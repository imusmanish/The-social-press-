# Deployment Guide - The Social Press

## 🚀 Deploy to Production

### Option 1: Vercel (Recommended - Easiest)

Vercel is the creators of Next.js and offers the best integration.

#### Steps:
1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/the-social-press.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Add Environment Variables**
   In Vercel dashboard → Settings → Environment Variables, add:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your-production-secret-minimum-32-characters
   NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_live_...
   STRIPE_SECRET_KEY=sk_live_...
   NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site is live! 🎉

**Custom Domain:**
- Vercel dashboard → Settings → Domains
- Add your domain (e.g., thesocialpress.com)
- Update DNS records as instructed

---

### Option 2: Netlify

#### Steps:
1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy on Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop `.next` folder
   - OR connect GitHub repository

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`

4. **Add Environment Variables**
   In Site settings → Build & deploy → Environment:
   ```
   MONGODB_URI=your_connection_string
   JWT_SECRET=your_secret
   NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_live_...
   STRIPE_SECRET_KEY=sk_live_...
   ```

---

### Option 3: Heroku

#### Steps:
1. **Create Heroku app**
   ```bash
   heroku create your-app-name
   ```

2. **Add buildpack**
   ```bash
   heroku buildpacks:set heroku/nodejs
   ```

3. **Set environment variables**
   ```bash
   heroku config:set MONGODB_URI="your_connection_string"
   heroku config:set JWT_SECRET="your_secret"
   heroku config:set NEXT_PUBLIC_STRIPE_PUBLIC_KEY="pk_live_..."
   heroku config:set STRIPE_SECRET_KEY="sk_live_..."
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

5. **Open your app**
   ```bash
   heroku open
   ```

---

### Option 4: DigitalOcean App Platform

#### Steps:
1. Go to [digitalocean.com/products/app-platform](https://www.digitalocean.com/products/app-platform)
2. Create new app from GitHub
3. Select your repository
4. Configure:
   - Type: Web Service
   - Build command: `npm run build`
   - Run command: `npm start`
5. Add environment variables
6. Deploy

---

### Option 5: AWS (Advanced)

Use AWS Amplify for easy deployment or EC2 for full control.

#### AWS Amplify:
1. Go to AWS Amplify console
2. Connect GitHub repository
3. Configure build settings
4. Add environment variables
5. Deploy

---

## 📋 Pre-Deployment Checklist

### Required:
- [ ] MongoDB Atlas cluster created (free tier available)
- [ ] All environment variables set
- [ ] Production Stripe keys (if using donations)
- [ ] Strong JWT secret (32+ characters)
- [ ] Base URL updated to production domain

### Recommended:
- [ ] Custom domain purchased
- [ ] SSL certificate (auto with Vercel/Netlify)
- [ ] Google Analytics set up
- [ ] Error tracking (Sentry)
- [ ] Email service for newsletters
- [ ] CDN for images (Cloudinary)
- [ ] Backup strategy for database

### Security:
- [ ] Change all default passwords
- [ ] Use strong JWT secret
- [ ] Enable CORS if needed
- [ ] Set up rate limiting
- [ ] Enable HTTPS only
- [ ] Review API permissions

---

## 🔧 MongoDB Atlas Setup (Required for Production)

### Why Atlas?
- Free tier available
- Managed service (no maintenance)
- Automatic backups
- High availability
- Better than local MongoDB for production

### Setup Steps:

1. **Create Account**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free

2. **Create Cluster**
   - Click "Build a Database"
   - Choose FREE shared cluster
   - Select region closest to your users
   - Click "Create Cluster" (takes 3-5 mins)

3. **Configure Access**
   - Database Access → Add Database User
   - Username: admin (or your choice)
   - Password: Generate strong password
   - Save credentials securely!

4. **Whitelist IP Addresses**
   - Network Access → Add IP Address
   - For testing: Click "Allow Access from Anywhere" (0.0.0.0/0)
   - For production: Add specific IPs

5. **Get Connection String**
   - Clusters → Connect → Connect your application
   - Choose "Driver" and "Node.js"
   - Copy connection string
   - Replace `<password>` with your actual password
   - Replace `<dbname>` with `social-press`

6. **Example Connection String**
   ```
   mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/social-press?retryWrites=true&w=majority
   ```

---

## 🔐 Production Environment Variables

### Complete `.env` for production:

```env
# MongoDB Atlas (REQUIRED)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/social-press

# JWT Secret (REQUIRED - Use strong random string)
JWT_SECRET=use-a-very-long-random-string-minimum-32-characters-abc123xyz789

# Stripe LIVE Keys (for donations)
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_live_your_real_publishable_key
STRIPE_SECRET_KEY=sk_live_your_real_secret_key

# Google Analytics (Optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Base URL (Your production domain)
NEXT_PUBLIC_BASE_URL=https://thesocialpress.com

# Node Environment
NODE_ENV=production
```

**Important Notes:**
- Never commit `.env` files to Git
- Use different keys for staging/production
- Rotate secrets regularly
- Store backups securely

---

## ⚡ Performance Optimization

### Before deploying:

1. **Optimize Images**
   - Use Next.js Image component (already implemented)
   - Compress images before upload
   - Use WebP format

2. **Enable Caching**
   - Vercel/Netlify handle this automatically
   - For custom deployment, set up CDN

3. **Database Indexes**
   - Already set up in Article model
   - Monitor slow queries in production

4. **Code Splitting**
   - Next.js handles automatically
   - Use dynamic imports for large components

---

## 📊 Monitoring & Analytics

### Recommended Services:

**Analytics:**
- Google Analytics (free)
- Plausible (privacy-focused)

**Error Tracking:**
- Sentry (free tier available)
- LogRocket

**Performance:**
- Vercel Analytics (if using Vercel)
- Google PageSpeed Insights

---

## 🔄 Post-Deployment

### After deployment:

1. **Test Everything**
   - [ ] Homepage loads
   - [ ] Login/Register works
   - [ ] Articles display
   - [ ] Search functions
   - [ ] Hindi section works
   - [ ] Donations process (with test card)
   - [ ] Dark mode persists
   - [ ] Mobile responsive

2. **Set Up Monitoring**
   - Add Google Analytics
   - Set up error tracking
   - Configure uptime monitoring

3. **Content**
   - Create initial articles
   - Set up editorial workflow
   - Invite team members

4. **Marketing**
   - Submit to search engines
   - Share on social media
   - Create launch announcement

---

## 🆘 Troubleshooting Deployment

### Common Issues:

**Build fails:**
- Check Node version (use 18+)
- Clear cache: `rm -rf .next node_modules`
- Reinstall: `npm install`

**Database connection error:**
- Verify MongoDB Atlas IP whitelist
- Check connection string format
- Ensure password doesn't contain special characters

**Environment variables not working:**
- Restart deployment
- Check variable names (exact match)
- Verify no extra spaces

**Stripe not working:**
- Using live keys in production?
- Webhook URL updated?
- Check Stripe dashboard for errors

---

## 📱 Progressive Web App (PWA) - Optional

To make your site installable:

1. Create `public/manifest.json`
2. Add service worker
3. Update `app/layout.tsx` with manifest link

This is optional but enhances mobile experience.

---

## 🎉 You're Live!

Congratulations! Your news portal is now live.

**Next steps:**
- Monitor performance
- Gather user feedback
- Add new features
- Scale as needed

**Support:**
- Vercel: [vercel.com/support](https://vercel.com/support)
- MongoDB: [docs.mongodb.com](https://docs.mongodb.com)
- Stripe: [stripe.com/docs](https://stripe.com/docs)

---

**Need help?** Review README.md for detailed documentation.
