# Deploy DermoAssist to Vercel

## ✅ Project Ready for Deployment

I've created `vercel.json` configuration file for optimal Vercel deployment.

## 🚀 Deployment Methods

### Method 1: Deploy via Vercel Website (Easiest)

1. **Go to Vercel:**
   - Visit: https://vercel.com/
   - Sign in with GitHub (or create account)

2. **Import Project:**
   - Click **"Add New..."** → **"Project"**
   - If you have GitHub repo: Select it and click **"Import"**
   - If no GitHub repo: Click **"Deploy"** and drag your project folder

3. **Configure Project:**
   - **Framework Preset:** Vite (auto-detected)
   - **Root Directory:** `./` (default)
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** `dist` (auto-detected)
   - **Install Command:** `npm install` (auto-detected)

4. **Environment Variables (Optional):**
   - If you want to use env variables for Firebase config:
     - Add `VITE_FIREBASE_API_KEY`
     - Add `VITE_FIREBASE_AUTH_DOMAIN`
     - etc.

5. **Deploy:**
   - Click **"Deploy"**
   - Wait for build to complete (2-3 minutes)
   - Your app will be live!

### Method 2: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```
   - Follow the prompts:
     - Set up and deploy? **Yes**
     - Which scope? Select your account
     - Link to existing project? **No** (first time)
     - Project name? **dermoassist** (or press Enter)
     - Directory? **./** (press Enter)
     - Override settings? **No** (press Enter)

4. **Deploy to Production:**
   ```bash
   vercel --prod
   ```

## 📋 Pre-Deployment Checklist

- ✅ Build tested locally
- ✅ `vercel.json` configured
- ✅ All dependencies in `package.json`
- ✅ Firebase config in place
- ✅ Web3Forms key configured

## 🔧 Configuration Files

### vercel.json
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- SPA routing: Configured for React Router

## 🌐 After Deployment

Your app will be available at:
- **Preview URL:** `https://dermoassist-xxxxx.vercel.app`
- **Production URL:** `https://dermoassist.vercel.app` (after custom domain setup)

## ⚙️ Environment Variables (Optional)

If you want to keep Firebase config private:

1. In Vercel Dashboard → Project → Settings → Environment Variables
2. Add:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - etc.

3. Update `src/config/firebase.js`:
   ```javascript
   const firebaseConfig = {
     apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
     authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
     // ...
   };
   ```

## 🐛 Troubleshooting

### Build Fails?
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version (Vercel uses Node 18+ by default)

### Routing Issues?
- `vercel.json` includes SPA rewrite rules
- All routes should work correctly

### Firebase Errors?
- Check Firebase Console → Authentication → Authorized domains
- Add your Vercel domain to authorized domains
- Format: `dermoassist.vercel.app` (without https://)

## 📝 Custom Domain (Optional)

1. Go to Vercel Dashboard → Project → Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

## ✅ Deployment Status

Once deployed, you'll have:
- ✅ Live production URL
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Automatic deployments on git push (if connected to GitHub)
- ✅ Preview deployments for pull requests

---

**Ready to deploy! Choose your preferred method above.** 🚀

