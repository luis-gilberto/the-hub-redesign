# Deploying The Hub to Vercel

## Quick Deploy (Recommended)

### Option 1: Using Vercel CLI (Fastest)

1. **Install Vercel CLI globally:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```
   Follow the prompts to authenticate (email or GitHub)

3. **Deploy from your project directory:**
   ```bash
   vercel
   ```
   
   When prompted:
   - Set up and deploy? **Y**
   - Which scope? Choose your account
   - Link to existing project? **N**
   - What's your project's name? **the-hub** (or your preferred name)
   - In which directory is your code located? **./** (press Enter)
   - Want to override settings? **N**

4. **Your site is now live!** 
   - You'll get a URL like: `https://the-hub-xxxxx.vercel.app`
   - Share this URL for feedback

5. **To deploy updates later:**
   ```bash
   vercel --prod
   ```

---

### Option 2: Using Vercel Dashboard (No CLI needed)

1. **Go to:** https://vercel.com/signup
2. **Sign up/Login** with GitHub, GitLab, or Bitbucket
3. **Click "Add New Project"**
4. **Import your Git repository** or upload your project folder
5. **Configure:**
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. **Click "Deploy"**
7. **Done!** Your site will be live in ~2 minutes

---

## Sharing Your Deployment

Once deployed, you'll get a URL like:
```
https://the-hub-xxxxx.vercel.app
```

**Share this URL with stakeholders for feedback!**

### Benefits:
✅ Live, interactive site (not just screenshots)  
✅ Works on all devices (desktop, tablet, mobile)  
✅ Automatic HTTPS  
✅ Fast global CDN  
✅ Easy to update (just run `vercel --prod` again)

---

## Custom Domain (Optional)

If you want a custom domain like `hub.yourdomain.com`:

1. Go to your project in Vercel Dashboard
2. Click **Settings** → **Domains**
3. Add your custom domain
4. Follow DNS instructions

---

## Troubleshooting

**Build fails?**
- Make sure all dependencies are in `package.json`
- Run `npm install` and `npm run build` locally first

**Routes not working?**
- The `vercel.json` file handles SPA routing automatically

**Need help?**
- Vercel docs: https://vercel.com/docs
- Or contact: support@vercel.com

---

## Alternative: Quick Share Without Deployment

If you need to share immediately without deployment:

1. **Record a video walkthrough** using Loom (https://loom.com)
2. **Take screenshots** of key sections
3. **Zip the project** and share via Google Drive/Dropbox

But deployment is **highly recommended** for best feedback experience!
