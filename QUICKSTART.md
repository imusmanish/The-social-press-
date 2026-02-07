# Quick Start Guide - The Social Press

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies (1 min)
```bash
cd the-social-press
npm install
```

### Step 2: Set Up Environment (1 min)
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

**Minimum required configuration:**
```env
MONGODB_URI=mongodb://localhost:27017/social-press
JWT_SECRET=your-secret-key-minimum-32-characters-long
```

### Step 3: Start MongoDB (1 min)

**Option A: Local MongoDB**
```bash
mongod
```

**Option B: MongoDB Atlas (Free Cloud)**
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster (takes 3-5 mins)
3. Get connection string
4. Update `MONGODB_URI` in `.env.local`

### Step 4: Run Development Server (1 min)
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Step 5: Create Your First Account (1 min)
1. Click "Login" in header
2. Switch to "Register" tab
3. Fill in details:
   - Name: Your Name
   - Email: admin@example.com
   - Password: password123
   - Role: **Admin** (important!)
4. Click "Create Account"

## ✅ You're Ready!

Your news portal is now running! Here's what you can do:

### For Testing (No Stripe Required)
- ✅ Browse homepage
- ✅ Create articles
- ✅ Use Hindi section
- ✅ Test dark mode
- ✅ Try search
- ❌ Donations (requires Stripe)

### To Enable Donations
1. Create Stripe account: [stripe.com](https://stripe.com)
2. Get test API keys from Dashboard
3. Add to `.env.local`:
```env
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```
4. Restart dev server: `npm run dev`

## 📝 Quick Tips

### Creating Your First Article
1. Login as admin
2. Go to `/hindi/write` or create editor dashboard
3. Use the rich text editor
4. Add title, content, category
5. Publish!

### Customizing Design
- **Colors**: Edit `tailwind.config.js`
- **Logo**: Replace gradient in `components/Header.tsx`
- **Content**: Update text in pages

### Common Issues

**Port 3000 already in use?**
```bash
# Use different port
PORT=3001 npm run dev
```

**MongoDB connection error?**
- Check MongoDB is running: `mongod`
- Verify connection string in `.env.local`

**Build errors?**
```bash
rm -rf .next node_modules
npm install
```

## 🎯 Next Steps

1. **Customize branding** (logo, colors, content)
2. **Add sample articles** (test the CMS)
3. **Set up Stripe** (enable donations)
4. **Deploy to production** (see README.md)

## 📚 Full Documentation

For complete details, see [README.md](README.md)

---

**Need Help?**
- Check troubleshooting section in README.md
- Review code comments
- Verify environment variables

**Ready to Deploy?**
See "Deployment" section in README.md for Vercel, Netlify, or Heroku instructions.
