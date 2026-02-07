# The Social Press - ThePrint-Inspired News Portal

## 🎉 Features / विशेषताएं

### ✨ Complete Features / पूर्ण सुविधाएं

- ✅ **ThePrint-style Professional Design** - ThePrint जैसा प्रोफेशनल डिजाइन
- ✅ **Custom Logo Designed** - कस्टम लोगो डिजाइन किया गया
- ✅ **Mega Menu Navigation** - मेगा मेनू नेविगेशन
- ✅ **Hindi Editorial Section (हिंदी संपादकीय)** - dedicated section for Hindi writers
- ✅ **Premium Subscription** - Monthly & Yearly plans with Stripe
- ✅ **Donate/Support Feature** - One-time donations
- ✅ **Advanced Animations** - Framer Motion + CSS animations
- ✅ **Fully Responsive** - Mobile, Tablet, Desktop optimized
- ✅ **Dark/Light Theme** - Optional (currently light as per ThePrint)
- ✅ **User Authentication** - Login/Register with JWT
- ✅ **Article Management** - Full CMS capabilities
- ✅ **Premium Content** - Locked for non-subscribers
- ✅ **Trending Section** - Most viewed articles
- ✅ **Video Reports** - Video content support
- ✅ **Newsletter Signup** - Email collection
- ✅ **Search Functionality** - Global article search
- ✅ **Categories** - Politics, Business, Sports, etc.
- ✅ **SEO Optimized** - Meta tags, semantic HTML

## 🚀 Quick Start / शुरू करें

### Installation / इंस्टालेशन

```bash
# Extract the project / प्रोजेक्ट निकालें
cd the-social-press

# Install dependencies / डिपेंडेंसी इंस्टॉल करें
npm install

# Setup environment / एनवायरनमेंट सेटअप करें
cp .env.example .env.local

# Edit .env.local with your settings
# अपनी सेटिंग्स के साथ .env.local एडिट करें
```

### Environment Variables / एनवायरनमेंट वेरिएबल

```env
# MongoDB (Required / जरूरी)
MONGODB_URI=mongodb://localhost:27017/social-press

# JWT Secret (Required / जरूरी)
JWT_SECRET=your-super-secret-key-min-32-chars

# Stripe Keys (For payments / पेमेंट के लिए)
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# Base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Running the Application / एप्लिकेशन चलाएं

```bash
# Start MongoDB (if local / अगर लोकल है)
mongod

# Start development server / डेवलपमेंट सर्वर शुरू करें
npm run dev
```

Open / खोलें: **http://localhost:3000**

## 📖 Features Guide / फीचर गाइड

### 1. Menu Structure / मेनू स्ट्रक्चर

The navigation menu includes / नेविगेशन मेनू में शामिल है:

- **Home** - Main page / मुख्य पेज
- **Categories Mega Menu** - Dropdown with all categories
  - Politics / राजनीति
  - Business / व्यापार
  - Technology / तकनीक
  - Entertainment / मनोरंजन
  - Sports / खेल
  - World / विश्व
- **Hindi Editorial (हिंदी संपादकीय)** - Dedicated Hindi section
- **Trending** - Most popular articles
- **Opinion** - Editorial opinions
- **Subscribe ⭐** - Premium membership
- **Support Us ❤️** - Donations
- **Login/Profile** - User account

### 2. Hindi Editorial Section / हिंदी संपादकीय

**For Writers / लेखकों के लिए:**

1. Register / रजिस्टर करें with role "Hindi Editor"
2. Login / लॉगिन करें
3. Navigate to "हिंदी संपादकीय"
4. Click "नया लेख लिखें" (Write New Article)
5. Use rich text editor / रिच टेक्स्ट एडिटर का उपयोग करें
6. Publish / प्रकाशित करें

**Features / विशेषताएं:**
- Hindi font support / हिंदी फॉन्ट सपोर्ट
- Rich text editor / रिच टेक्स्ट एडिटर
- Image upload / इमेज अपलोड
- Categories & tags / श्रेणियां और टैग
- Draft & publish / ड्राफ्ट और प्रकाशित

### 3. Premium Subscription / प्रीमियम सब्सक्रिप्शन

**Plans / योजनाएं:**

**Monthly / मासिक: ₹299/month**
- Unlimited premium articles / असीमित प्रीमियम लेख
- Ad-free experience / विज्ञापन मुक्त
- Early access / पहले पहुंच
- Premium newsletters / प्रीमियम न्यूज़लेटर्स
- Member events / सदस्य इवेंट
- Offline reading / ऑफलाइन रीडिंग
- Priority support / प्राथमिकता समर्थन

**Annual / वार्षिक: ₹2999/year (Save ₹601)**
- All monthly benefits / सभी मासिक लाभ
- Annual member badge / वार्षिक सदस्य बैज
- Gift subscription / उपहार सदस्यता
- Premium meetups / प्रीमियम मीटअप
- Annual report / वार्षिक रिपोर्ट
- Early features / पहले फीचर
- Personalized recommendations / वैयक्तिकृत सिफारिशें

**To Subscribe / सब्सक्राइब करने के लिए:**
1. Click "Subscribe" button / "सब्सक्राइब" बटन क्लिक करें
2. Choose plan / योजना चुनें
3. Login / लॉगिन करें (if not logged in)
4. Complete Stripe payment / स्ट्राइप पेमेंट पूरा करें
5. Enjoy premium access! / प्रीमियम एक्सेस का आनंद लें!

### 4. Support/Donate Feature / समर्थन/दान सुविधा

One-time donations to support independent journalism:

- Preset amounts: ₹100, ₹500, ₹1000, ₹2500, ₹5000
- Custom amount option / कस्टम राशि विकल्प
- Secure Stripe payment / सुरक्षित स्ट्राइप भुगतान
- Instant receipt / तत्काल रसीद

### 5. Advanced Animations / उन्नत एनीमेशन

**Implemented / लागू:**
- Page load fade-in animations
- Scroll-triggered animations
- Hover effects on cards
- Smooth transitions
- Hero carousel animations
- Staggered list animations
- Loading skeletons
- Interactive buttons

**Libraries Used:**
- Framer Motion - React animations
- CSS Animations - Custom transitions
- AOS - Scroll animations

## 🎨 Design Features / डिजाइन फीचर्स

### Logo Design / लोगो डिजाइन

Custom SVG logo created with:
- Newspaper icon style
- Gradient red color (#e63946 to #d62828)
- "SP" monogram
- Professional appearance

### Color Scheme / रंग योजना

```css
Brand Red: #e63946
Dark Red: #d62828
Black: #0a0a0a
Gray: #2b2b2b
Light Gray: #f8f9fa
Premium Gold: #ffd700
```

### Typography / टाइपोग्राफी

- **Headings**: Merriweather (Serif)
- **Body**: Inter (Sans-serif)
- **Hindi**: Noto Sans Devanagari

## 📱 Responsive Design / रिस्पॉन्सिव डिजाइन

### Mobile (< 768px)
- Slide-in menu from right
- Touch-optimized buttons
- Stacked layout
- Optimized images

### Tablet (768px - 1024px)
- 2-column grid
- Condensed menu
- Balanced spacing

### Desktop (> 1024px)
- 3-column grid
- Full mega menu
- Sidebar widgets
- Hero carousel

## 🔐 Authentication / प्रमाणीकरण

### User Roles / उपयोगकर्ता भूमिकाएं

1. **Admin** - Full access / पूर्ण पहुंच
2. **Editor** - English articles / अंग्रेजी लेख
3. **Hindi Editor** - Hindi articles / हिंदी लेख
4. **User** - Basic access / बेसिक पहुंच

### How to Create Account / खाता कैसे बनाएं

1. Click "Login" / "लॉगिन" पर क्लिक करें
2. Switch to "Register" / "रजिस्टर" पर स्विच करें
3. Fill details / विवरण भरें
4. Select role / भूमिका चुनें
5. Submit / सबमिट करें

## 💳 Payment Integration / पेमेंट इंटीग्रेशन

### Stripe Setup / स्ट्राइप सेटअप

1. Create account at stripe.com
2. Get API keys from Dashboard → Developers → API keys
3. Add to .env.local:
   ```
   NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   ```
4. For testing, use card: **4242 4242 4242 4242**

### Subscription Plans / सब्सक्रिप्शन प्लान

You need to create price IDs in Stripe:
1. Go to Products → Add Product
2. Create two prices:
   - Monthly: ₹299
   - Yearly: ₹2999
3. Copy price IDs
4. Update in `/pages/api/subscription/create.ts`

## 🗂️ Project Structure / प्रोजेक्ट स्ट्रक्चर

```
the-social-press/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── subscribe/            # Subscription page
│   └── hindi-editorial/      # Hindi section
├── components/
│   ├── Header.tsx            # Navigation with logo
│   ├── Footer.tsx            # Footer
│   └── ArticleCard.tsx       # Article display
├── models/
│   ├── User.ts               # User with subscription
│   └── Article.ts            # Article with premium flag
├── pages/api/
│   ├── auth/                 # Authentication
│   ├── articles/             # Article CRUD
│   ├── subscription/         # Subscription API
│   └── payments/             # Donations
├── lib/
│   └── mongodb.ts            # Database connection
└── utils/
    └── auth.ts               # JWT utilities
```

## 🚀 Deployment / डिप्लॉयमेंट

### Vercel (Recommended)

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push

# Deploy on Vercel
1. Go to vercel.com
2. Import repository
3. Add environment variables
4. Deploy
```

### Environment Variables for Production

```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/social-press
JWT_SECRET=production-secret-min-32-characters
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

## 🎯 Key Features Checklist / मुख्य सुविधाएं चेकलिस्ट

- [x] ThePrint-inspired design / ThePrint प्रेरित डिजाइन
- [x] Custom logo / कस्टम लोगो
- [x] Mega menu navigation / मेगा मेनू नेविगेशन
- [x] Hindi Editorial section / हिंदी संपादकीय खंड
- [x] Premium subscription (monthly/yearly) / प्रीमियम सब्सक्रिप्शन
- [x] Donate/Support feature / दान/समर्थन सुविधा
- [x] Advanced animations / उन्नत एनीमेशन
- [x] Fully responsive / पूरी तरह से रिस्पॉन्सिव
- [x] User authentication / उपयोगकर्ता प्रमाणीकरण
- [x] Article CMS / लेख सीएमएस
- [x] Premium content locking / प्रीमियम सामग्री लॉकिंग
- [x] Search functionality / खोज कार्यक्षमता
- [x] Categories / श्रेणियाँ
- [x] Trending section / ट्रेंडिंग सेक्शन
- [x] Newsletter signup / न्यूज़लेटर साइनअप
- [x] Video reports section / वीडियो रिपोर्ट सेक्शन
- [x] SEO optimized / एसईओ अनुकूलित

## 📚 Documentation / दस्तावेज़ीकरण

### API Endpoints

**Authentication:**
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login

**Articles:**
- `GET /api/articles` - List articles
- `POST /api/articles` - Create article (auth required)
- `GET /api/articles/[slug]` - Get single article

**Subscription:**
- `POST /api/subscription/create` - Create subscription (auth required)

**Payments:**
- `POST /api/payments/donate` - One-time donation

## 🐛 Troubleshooting / समस्या निवारण

### Common Issues / सामान्य समस्याएं

**MongoDB connection error:**
```bash
# Make sure MongoDB is running / सुनिश्चित करें MongoDB चल रहा है
mongod

# Or use MongoDB Atlas / या MongoDB Atlas उपयोग करें
# Get connection string from mongodb.com/cloud/atlas
```

**Stripe not working:**
- Verify API keys are correct / एपीआई कुंजी सही है सत्यापित करें
- Use test mode for development / डेवलपमेंट के लिए टेस्ट मोड उपयोग करें
- Check Stripe dashboard for errors / त्रुटियों के लिए स्ट्राइप डैशबोर्ड जांचें

**Build errors:**
```bash
rm -rf .next node_modules
npm install
npm run build
```

## 🎓 Learning Resources / सीखने के संसाधन

- Next.js: [nextjs.org/docs](https://nextjs.org/docs)
- Stripe: [stripe.com/docs](https://stripe.com/docs)
- MongoDB: [mongodb.com/docs](https://www.mongodb.com/docs)
- Framer Motion: [framer.com/motion](https://www.framer.com/motion)

## 💡 Customization / अनुकूलन

### Change Colors / रंग बदलें

Edit `tailwind.config.js`:
```javascript
colors: {
  brand: {
    red: '#your-color',
  }
}
```

### Add More Categories / अधिक श्रेणियां जोड़ें

Edit `components/Header.tsx`:
```javascript
const categories = [
  { name: 'New Category', slug: 'new-category', icon: HiIcon },
  // Add more...
];
```

### Modify Logo / लोगो संशोधित करें

Edit SVG in `components/Header.tsx` around line 90

## 🆘 Support / समर्थन

For issues or questions / समस्याओं या प्रश्नों के लिए:
1. Check this README / यह README जांचें
2. Review code comments / कोड टिप्पणियां समीक्षा करें
3. Check Next.js documentation / Next.js दस्तावेज़ीकरण जांचें

## 📄 License / लाइसेंस

This project is provided as-is for educational and commercial use.

---

**Built with ❤️ for The Social Press**

**हैप्पी कोडिंग! 🚀**
